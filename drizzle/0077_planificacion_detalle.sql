-- Detalle corto debajo del tema de la sesión, para planificar rápido (pedido del 2026-12-12)
ALTER TABLE "planificaciones_sesion" ADD COLUMN IF NOT EXISTS "detalle" varchar(1000);
