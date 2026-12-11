-- Histórico de notas, observaciones y acuerdos sobre el horario escolar de una sección.
CREATE TABLE IF NOT EXISTS "horarios_observaciones" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "seccion_id" uuid NOT NULL REFERENCES "secciones"("id") ON DELETE CASCADE,
  "usuario_id" uuid NOT NULL REFERENCES "usuarios"("id"),
  "rol_autor" varchar(60),
  "tipo" varchar(30) NOT NULL DEFAULT 'observacion',
  "contenido" text NOT NULL,
  "creado_en" timestamp(0) DEFAULT CURRENT_TIMESTAMP NOT NULL,
  CONSTRAINT "ck_horarios_observaciones_tipo" CHECK ("tipo" IN ('nota', 'observacion', 'cambio')),
  CONSTRAINT "ck_horarios_observaciones_contenido" CHECK (length(trim("contenido")) > 0)
);

CREATE INDEX IF NOT EXISTS "ix_horarios_observaciones_seccion_creado"
  ON "horarios_observaciones" ("seccion_id", "creado_en" DESC);
