-- RF-010 V8: bloqueo temporal de la clave tras varios intentos de PIN errado.
ALTER TABLE "credenciales" ADD COLUMN IF NOT EXISTS "intentos_fallidos" smallint DEFAULT 0 NOT NULL;
--> statement-breakpoint
ALTER TABLE "credenciales" ADD COLUMN IF NOT EXISTS "bloqueada_hasta" timestamp(0) with time zone;
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor, unidad, valor_minimo, valor_maximo)
SELECT 'marcacion.intentos_pin_max', 'Intentos de PIN errado en los kioskos antes de bloquear la clave. 0 desactiva el bloqueo', 'asistencia', 'entero', '5', 'intentos', 0, 20
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'marcacion.intentos_pin_max');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor, unidad, valor_minimo, valor_maximo)
SELECT 'marcacion.minutos_bloqueo_pin', 'Minutos que dura el bloqueo por PIN errado', 'asistencia', 'entero', '5', 'minutos', 1, 120
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'marcacion.minutos_bloqueo_pin');
