-- RF-022 V7: los equipos del programa del reloj se registran con plataforma 4 (agente biométrico).
ALTER TABLE "equipos_acceso" DROP CONSTRAINT IF EXISTS "ck_equipos_acceso_plataforma";
--> statement-breakpoint
ALTER TABLE "equipos_acceso" ADD CONSTRAINT "ck_equipos_acceso_plataforma" CHECK (plataforma IN (0, 1, 2, 3, 4));
