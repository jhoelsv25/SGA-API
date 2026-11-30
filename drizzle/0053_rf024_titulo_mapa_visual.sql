-- RF-024: título editable del mapa visual y autoguardado por sesión. Idempotente.
ALTER TABLE "planificaciones_sesion" ADD COLUMN IF NOT EXISTS "mapa_visual_titulo" varchar(150);
--> statement-breakpoint
ALTER TABLE "planificaciones_sesion" ADD COLUMN IF NOT EXISTS "autoguardado" boolean DEFAULT true NOT NULL;
