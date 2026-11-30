-- RF-004: queda registrado en qué computadora kiosko se hizo cada marcación y firma.
ALTER TABLE "marcaciones" ADD COLUMN IF NOT EXISTS "equipo_codigo" varchar(20);
--> statement-breakpoint
ALTER TABLE "sesiones_clase" ADD COLUMN IF NOT EXISTS "equipo_ingreso_codigo" varchar(20);
--> statement-breakpoint
ALTER TABLE "sesiones_clase" ADD COLUMN IF NOT EXISTS "equipo_salida_codigo" varchar(20);
