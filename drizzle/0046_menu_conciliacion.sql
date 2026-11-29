-- RF-022 V6: menú de conciliación de las tres formas de marcar.
INSERT INTO "menus" (modulo_id, menu_padre_id, nombre, ruta, icono, orden, es_contenedor)
SELECT c.modulo_id, c.id, 'Conciliación de marcas', '/admin/conciliacion-marcaciones', 'FingerPrintIcon', 7, false
FROM "menus" c JOIN "modulos" m ON m.id = c.modulo_id
WHERE m.codigo = 'asistencia' AND c.es_contenedor AND c.nombre = 'Asistencia'
  AND NOT EXISTS (SELECT 1 FROM "menus" x WHERE x.ruta = '/admin/conciliacion-marcaciones');
--> statement-breakpoint
INSERT INTO "rol_menus" (rol_id, menu_id)
SELECT r.id, m.id FROM "roles" r, "menus" m
WHERE r.nombre IN ('Administrador', 'Director', 'Subdirector', 'Secretaria', 'Soporte TI')
  AND m.ruta = '/admin/conciliacion-marcaciones'
ON CONFLICT DO NOTHING;
