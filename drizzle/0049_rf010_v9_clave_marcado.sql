-- RF-007 V9 / RF-010 V9: código y verificación de marcado del personal. Idempotente.
CREATE TABLE IF NOT EXISTS "claves_marcado" (
  "id" uuid DEFAULT gen_random_uuid() PRIMARY KEY NOT NULL,
  "persona_id" uuid NOT NULL,
  "codigo" varchar(4) NOT NULL,
  "verificacion_hash" varchar(64) NOT NULL,
  "longitud_verificacion" smallint NOT NULL,
  "asignada_por_id" uuid,
  "asignada_en" timestamp(0) DEFAULT CURRENT_TIMESTAMP NOT NULL,
  CONSTRAINT "fk_claves_marcado_persona" FOREIGN KEY ("persona_id") REFERENCES "personas"("id") ON DELETE cascade,
  CONSTRAINT "fk_claves_marcado_asignada_por" FOREIGN KEY ("asignada_por_id") REFERENCES "usuarios"("id")
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "uq_claves_marcado_persona" ON "claves_marcado" ("persona_id");
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "uq_claves_marcado_codigo" ON "claves_marcado" ("codigo");
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor, unidad, valor_minimo, valor_maximo)
SELECT 'marcacion.longitud_codigo', 'Cifras del código con que marca el personal en los kioskos', 'asistencia', 'entero', '4', 'cifras', 3, 4
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'marcacion.longitud_codigo');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor, unidad, valor_minimo, valor_maximo)
SELECT 'marcacion.longitud_verificacion', 'Caracteres de la verificación con que marca el personal', 'asistencia', 'entero', '1', 'caracteres', 1, 2
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'marcacion.longitud_verificacion');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor, unidad, valor_minimo, valor_maximo)
SELECT 'marcacion.pin_personal_habilitado', 'Permitir que el personal siga marcando con carné o DNI y PIN. Apagar cuando todos tengan código y verificación', 'asistencia', 'booleano', 'true', NULL, NULL, NULL
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'marcacion.pin_personal_habilitado');
