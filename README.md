# SGA-API — Backend del Sistema de Gestión Académica

API REST y WebSockets del **Sistema de Gestión Académica (SGA)**, construida con **NestJS 11**, **TypeScript estricto**, **PostgreSQL 16 (Drizzle ORM)** y **Redis + BullMQ**.

## Stack principal

- **Framework**: NestJS 11 (compilación con SWC)
- **Base de datos**: PostgreSQL 16 + Drizzle ORM + funciones/procedimientos SQL (`src/core/database/procedures/`)
- **Colas y caché**: Redis 7 + BullMQ (`@nestjs/bullmq`)
- **Tiempo real**: Socket.io (`@nestjs/platform-socket.io`)
- **Reportes y documentos**: ExcelJS, PDFKit, `docx`, QRCode
- **Seguridad**: JWT en cookies HttpOnly, CSRF (`csrf-csrf`), Helmet, CORS, Rate Limiting (`@nestjs/throttler`), protección JWT sobre `/uploads/`
- **Logs y salud**: Winston con rotación diaria (`logs/`) y `@nestjs/terminus` (`/api/health`)

## Requisitos previos

- Node.js 22+
- **pnpm** (gestor obligatorio del proyecto; no usar `npm`, `yarn` ni `bun`)
- PostgreSQL 16
- Redis 7

## Instalación y configuración local

```bash
pnpm install
cp .env.example .env
```

Configura en `.env` al menos `DATABASE_URL`, `REDIS_URL`, `JWT_SECRET` y `FRONTEND_URL`.

## Base de datos

```bash
# Aplicar migraciones Drizzle
pnpm db:migrate

# Aplicar procedimientos y funciones SQL de PostgreSQL
pnpm db:procedures

# Cargar datos iniciales (seed)
pnpm db:seed
```

> El esquema vive exclusivamente en `src/core/database/schema/` y las migraciones en `drizzle/`.

## Comandos principales

```bash
# Desarrollo (watch mode)
pnpm start:dev

# Compilación de producción (SWC)
pnpm build

# Producción
pnpm start:prod

# Verificación de tipos, linter y formato
pnpm typecheck
pnpm lint
pnpm lint:fix
pnpm format

# Pruebas unitarias y E2E
pnpm test
pnpm test:cov
pnpm test:e2e
```

## Estructura del proyecto

```text
sga-api/
├── src/
│   ├── main.ts            # Arranque HTTP (/api, Swagger, Helmet, CORS, CSRF, shutdown hooks)
│   ├── app.module.ts      # Módulo raíz
│   ├── config/            # Configuración (envs, CORS, CSRF, Swagger, logger, uploads)
│   ├── core/              # Infraestructura (database, redis, cache, queues, health, throttler, ia, ocr)
│   ├── common/            # Guards, decoradores, filtros, interceptores, AuditService, AnioLectivoCls
│   └── features/          # Módulos de negocio (constants, dto, interfaces, repositories, services, utils)
├── test/                  # Pruebas unitarias y E2E (espejo de src/)
├── drizzle/               # Migraciones SQL generadas por Drizzle
└── docs/                  # Requerimientos funcionales (RF) y backlog
```

## Convenciones clave

- **Año lectivo de trabajo**: llega en el header `x-anio-academico-id` y se consulta mediante `AnioLectivoCls`.
- **Auditoría**: toda mutación de negocio registra eventos de forma asíncrona vía `AuditService` (`audit-queue`).
- **Mantenimiento automático**: un cron diario a las `03:00 a. m.` (hora Lima) en `mantenimiento-queue` limpia jobs antiguos en Redis, archivos temporales en `uploads/reportes-temp` y `uploads/temp-fotos` (`>24 h`), y sesiones expiradas/cerradas en PostgreSQL (`>30 días`).
- **Documentación API (Swagger)**: disponible en `/api/docs` en desarrollo (desactivada por defecto en producción salvo `SWAGGER_ENABLED=true`).

## Despliegue en producción

El despliegue con Docker se gestiona desde la raíz del monorepo (`../docker-compose.yml` y `../deploy.sh`):

```bash
./deploy.sh api   # Reconstruir y desplegar solo el backend
./deploy.sh all   # Desplegar todo el stack
```
