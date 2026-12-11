-- Histórico de notas, observaciones y acuerdos sobre el horario escolar de una sección
-- (opcionalmente vinculadas a un bloque horario específico con snapshot de día, hora y curso).
CREATE TABLE IF NOT EXISTS "horarios_observaciones" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "seccion_id" uuid NOT NULL REFERENCES "secciones"("id") ON DELETE CASCADE,
  "horario_id" uuid REFERENCES "horarios"("id") ON DELETE SET NULL,
  "dia_semana" smallint,
  "hora_inicio" varchar(5),
  "hora_fin" varchar(5),
  "curso_nombre" varchar(150),
  "usuario_id" uuid NOT NULL REFERENCES "usuarios"("id"),
  "rol_autor" varchar(60),
  "tipo" varchar(30) NOT NULL DEFAULT 'observacion',
  "contenido" text NOT NULL,
  "documento_url" varchar(500),
  "creado_en" timestamp(0) DEFAULT CURRENT_TIMESTAMP NOT NULL,
  CONSTRAINT "ck_horarios_observaciones_tipo" CHECK ("tipo" IN ('nota', 'observacion', 'cambio')),
  CONSTRAINT "ck_horarios_observaciones_contenido" CHECK (length(trim("contenido")) > 0)
);

CREATE INDEX IF NOT EXISTS "ix_horarios_observaciones_seccion_creado"
  ON "horarios_observaciones" ("seccion_id", "creado_en" DESC);

CREATE INDEX IF NOT EXISTS "ix_horarios_observaciones_horario"
  ON "horarios_observaciones" ("horario_id");
