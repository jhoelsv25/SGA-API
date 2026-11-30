-- Soporte de encuestas interactivas en publicaciones del muro del Aula Virtual.
ALTER TABLE "publicaciones_aula"
  ADD COLUMN IF NOT EXISTS "encuesta" jsonb;
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "votos_encuesta_muro" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "publicacion_id" uuid NOT NULL,
  "usuario_id" uuid NOT NULL,
  "opcion_id" varchar(64) NOT NULL,
  "creado_en" timestamp(0) DEFAULT CURRENT_TIMESTAMP NOT NULL,
  CONSTRAINT "uq_votos_encuesta_muro_usuario" UNIQUE("publicacion_id", "usuario_id"),
  CONSTRAINT "fk_votos_encuesta_muro_publicacion" FOREIGN KEY ("publicacion_id") REFERENCES "public"."publicaciones_aula"("id") ON DELETE cascade ON UPDATE no action,
  CONSTRAINT "fk_votos_encuesta_muro_usuario" FOREIGN KEY ("usuario_id") REFERENCES "public"."usuarios"("id") ON DELETE cascade ON UPDATE no action
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "ix_votos_encuesta_muro_pub" ON "votos_encuesta_muro" USING btree ("publicacion_id");
