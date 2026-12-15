#!/bin/sh
set -e

echo "=== [SGA-API] Verificando conexión a PostgreSQL... ==="

# Extraer host y puerto de DATABASE_URL o usar valores por defecto
DB_HOST=${DB_HOST:-postgres}
DB_PORT=${DB_PORT:-5432}

# Esperar a que PostgreSQL acepte conexiones
until nc -z -v -w30 "$DB_HOST" "$DB_PORT" 2>/dev/null; do
  echo "Esperando a PostgreSQL en $DB_HOST:$DB_PORT..."
  sleep 2
done

echo "✅ [SGA-API] PostgreSQL está listo."

# Asegurar permisos de volúmenes persistentes antes de bajar privilegios a usuario no-root (node)
if [ "$(id -u)" = "0" ]; then
  mkdir -p /app/uploads /app/logs
  chown -R node:node /app/uploads /app/logs
fi

echo "=== [SGA-API] Ejecutando migraciones Drizzle... ==="
su-exec node pnpm db:migrate || {
  echo "⚠️ Error al ejecutar migraciones (o ya estaban al día). Continuando..."
}

echo "=== [SGA-API] Aplicando procedimientos almacenados y funciones SQL... ==="
su-exec node pnpm db:procedures || {
  echo "⚠️ Advertencia al aplicar procedimientos. Continuando..."
}

echo "=== [SGA-API] Verificando si requiere seed inicial... ==="
NECESITA_SEED=$(su-exec node node -e '
  const { Pool } = require("pg");
  const cs = process.env.DATABASE_URL_DIRECT || process.env.DATABASE_URL;
  const pool = new Pool({
    connectionString: cs,
    ssl: cs && (cs.includes("supabase") || cs.includes("sslmode=require"))
      ? { rejectUnauthorized: false }
      : undefined,
  });
  pool.query("SELECT COUNT(*)::int AS total FROM usuarios")
    .then((r) => {
      console.log(r.rows[0].total === 0 ? "si" : "no");
      return pool.end();
    })
    .catch((err) => {
      console.error(err.message);
      process.exit(1);
    });
' 2>/dev/null || echo "error")

if [ "$NECESITA_SEED" = "si" ]; then
  echo "=== [SGA-API] Base de datos vacía: ejecutando seed inicial... ==="
  su-exec node node dist/core/database/seed.js || {
    echo "⚠️ Advertencia al ejecutar seed. Continuando..."
  }
elif [ "$NECESITA_SEED" = "no" ]; then
  echo "ℹ️ [SGA-API] Base de datos ya inicializada, omitiendo seed."
else
  echo "⚠️ [SGA-API] No se pudo verificar estado de seed, omitiendo por seguridad."
fi

echo "=== [SGA-API] Iniciando NestJS en producción (usuario node)... ==="
exec su-exec node "$@"

