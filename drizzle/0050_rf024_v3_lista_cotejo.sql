-- RF-024 V3: finalidad de la lista de cotejo y descripción de cada indicador.
ALTER TABLE planificaciones_sesion ADD COLUMN IF NOT EXISTS criterios_descripcion jsonb NOT NULL DEFAULT '[]'::jsonb;
--> statement-breakpoint
ALTER TABLE planificaciones_sesion ADD COLUMN IF NOT EXISTS finalidad text;
