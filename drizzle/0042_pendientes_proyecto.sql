-- Temporal: menú y tabla para anotar lo que falta decidir o probar y de quién depende.
CREATE TABLE IF NOT EXISTS "pendientes_proyecto" (
  "id" uuid DEFAULT gen_random_uuid() PRIMARY KEY NOT NULL,
  "codigo" varchar(20),
  "titulo" varchar(200) NOT NULL,
  "detalle" text,
  "responsable" varchar(100) NOT NULL,
  "estado" varchar(12) DEFAULT 'pendiente' NOT NULL,
  "respuesta" text,
  "actualizado_por_id" uuid,
  "creado_en" timestamp(0) DEFAULT CURRENT_TIMESTAMP NOT NULL,
  "actualizado_en" timestamp(0) DEFAULT CURRENT_TIMESTAMP NOT NULL,
  CONSTRAINT "ck_pendientes_proyecto_estado" CHECK (estado IN ('pendiente', 'en_curso', 'resuelto', 'descartado')),
  CONSTRAINT "fk_pendientes_proyecto_actualizado_por" FOREIGN KEY ("actualizado_por_id") REFERENCES "usuarios"("id")
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "ux_pendientes_proyecto_codigo" ON "pendientes_proyecto" (lower(codigo));
--> statement-breakpoint
INSERT INTO "pendientes_proyecto" (codigo, titulo, detalle, responsable) VALUES
  ('P-99', 'Confirmar con la UGEL Angaraes el reporte de asistencia', 'Texto vigente de la RSG 326-2017 con la RSG 121-2018, formatos, si se aplica 3T, registro de sábado y domingo, plazo y medio de envío.', 'Dirección / UGEL Angaraes'),
  ('REG-01', 'Horario y tolerancia del Reglamento Interno', 'Falta cargar el horario real de docentes y su tolerancia en Turnos.', 'Dirección'),
  ('REG-02', 'Calendario: feriados y semanas de gestión', 'Registrar feriados y marcar «El personal trabaja» en las semanas de gestión.', 'Dirección'),
  ('DAT-01', 'Datos para el reporte a la UGEL', 'Completar DRE, UGEL, director y distrito en Institución, y cargo y condición en las fichas del personal.', 'Secretaría'),
  ('RSG-01', 'Inasistencia por no desempeñar funciones', 'RSG 326-2017, numeral 5.3.2 b: el sistema no lo evalúa. Falta definir cómo se determina.', 'Dirección / UGEL Angaraes'),
  ('RSG-02', 'Sábado y domingo tras 5 días de inasistencia', 'RSG 326-2017, numeral 6.3.1.2: hoy solo se avisa.', 'Dirección / UGEL Angaraes'),
  ('RSG-03', 'Plan de recuperación de horas', 'RSG 326-2017, numeral 6.2.3: el sistema no lo registra.', 'Dirección'),
  ('P-97', 'Detalles del horario según clases', 'Márgenes, días sin clases, reemplazos y permanencia fuera de clase (la opción está apagada).', 'Dirección / Subdirección'),
  ('BIO-01', 'Probar con el reloj biométrico real', 'Reloj, programa «SGA Biométrico» en la PC del colegio, hora del reloj y red.', 'Soporte TI'),
  ('BIO-02', 'Asignar los códigos biométricos', 'Asignar a cada persona el número que le dio el reloj, o confirmar que son los DNI.', 'Soporte TI / Secretaría'),
  ('BIO-03', 'Consentimiento para datos biométricos', 'Definir el consentimiento del personal antes de usar el reloj (P-42 y datos personales).', 'Dirección'),
  ('EQU-01', 'Pruebas en equipos del colegio', 'Kiosko, carné, voz de los kioskos, impresión y firma del reporte.', 'Soporte TI'),
  ('DEC-01', 'Alcance de «marcar una sola vez por turno»', 'Hoy la última marca es la salida. Confirmar si pasa a una entrada y una salida por turno, y las demás se avisan como ya marcadas.', 'Responsable del proyecto'),
  ('DEC-02', 'Autorización del Director con el bimestre cerrado', 'Definir qué se puede autorizar, a quién y por cuánto tiempo.', 'Dirección')
ON CONFLICT DO NOTHING;
--> statement-breakpoint
INSERT INTO "menus" (modulo_id, menu_padre_id, nombre, ruta, icono, orden, es_contenedor)
SELECT c.modulo_id, c.id, 'Pendientes del proyecto', '/admin/pendientes-proyecto', 'Task01Icon', 20, false
FROM "menus" c JOIN "modulos" m ON m.id = c.modulo_id
WHERE m.codigo = 'configuracion' AND c.es_contenedor AND c.nombre = 'Configuración del sistema'
  AND NOT EXISTS (SELECT 1 FROM "menus" x WHERE x.ruta = '/admin/pendientes-proyecto');
--> statement-breakpoint
INSERT INTO "rol_menus" (rol_id, menu_id)
SELECT r.id, m.id FROM "roles" r, "menus" m
WHERE r.nombre IN ('Administrador', 'Director') AND m.ruta = '/admin/pendientes-proyecto'
ON CONFLICT DO NOTHING;
