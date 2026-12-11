-- RF-022 V8: las marcas rechazadas del reloj se pueden descartar (sin borrarlas) y tienen su propio permiso
ALTER TABLE "marcaciones_biometricas" DROP CONSTRAINT IF EXISTS "ck_marcaciones_biometricas_estado";
--> statement-breakpoint
ALTER TABLE "marcaciones_biometricas" ADD CONSTRAINT "ck_marcaciones_biometricas_estado" CHECK ((estado)::text = ANY ((ARRAY['pendiente'::character varying, 'procesada'::character varying, 'rechazada'::character varying, 'descartada'::character varying])::text[]));
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.biometrico.marcas', 'Ver, reprocesar y descartar las marcas rechazadas del reloj (roles separados por comas)', 'permisos', 'lista', 'Administrador,Soporte TI,Secretaria'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.biometrico.marcas');
