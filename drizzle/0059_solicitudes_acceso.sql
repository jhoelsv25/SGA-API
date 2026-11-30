-- Módulo escalable de solicitudes de acceso y credenciales (restablecimiento de clave, PIN, carné, etc.).
CREATE TABLE IF NOT EXISTS "solicitudes_acceso" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "tipo" varchar(40) NOT NULL,
  "persona_id" uuid NOT NULL,
  "usuario_id" uuid,
  "estado" varchar(20) DEFAULT 'pendiente' NOT NULL,
  "detalle" jsonb,
  "observacion" varchar(300),
  "atendido_por_id" uuid,
  "atendido_en" timestamp(0),
  "creado_en" timestamp(0) DEFAULT CURRENT_TIMESTAMP NOT NULL,
  "actualizado_en" timestamp(0) DEFAULT CURRENT_TIMESTAMP NOT NULL,
  CONSTRAINT "fk_solicitudes_acceso_persona" FOREIGN KEY ("persona_id") REFERENCES "public"."personas"("id") ON DELETE cascade ON UPDATE no action,
  CONSTRAINT "fk_solicitudes_acceso_usuario" FOREIGN KEY ("usuario_id") REFERENCES "public"."usuarios"("id") ON DELETE set null ON UPDATE no action,
  CONSTRAINT "fk_solicitudes_acceso_atendido_por" FOREIGN KEY ("atendido_por_id") REFERENCES "public"."usuarios"("id") ON DELETE set null ON UPDATE no action
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "ix_solicitudes_acceso_estado_fecha" ON "solicitudes_acceso" USING btree ("estado", "creado_en" DESC);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "ix_solicitudes_acceso_persona" ON "solicitudes_acceso" USING btree ("persona_id");
