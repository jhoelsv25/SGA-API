-- RF-004: nombre propio de cada computadora kiosko y estado «revocada» (4).
ALTER TABLE "solicitudes_kiosko" ADD COLUMN IF NOT EXISTS "nombre" varchar(100);
--> statement-breakpoint
ALTER TABLE "solicitudes_kiosko" DROP CONSTRAINT IF EXISTS "ck_solicitudes_kiosko_estado";
--> statement-breakpoint
ALTER TABLE "solicitudes_kiosko" ADD CONSTRAINT "ck_solicitudes_kiosko_estado" CHECK (estado IN (1, 2, 3, 4));
