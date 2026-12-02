-- Carné virtual para que el estudiante y el docente muestren su QR y marquen en el kiosko.
INSERT INTO "menus" (modulo_id, menu_padre_id, nombre, ruta, icono, orden, es_contenedor)
SELECT c.modulo_id, c.id, 'Mi carnet', '/admin/mi-carne', 'IdCardIcon', 8, false
FROM "menus" c JOIN "modulos" m ON m.id = c.modulo_id
WHERE m.codigo = 'asistencia' AND c.es_contenedor AND c.nombre = 'Asistencia'
  AND NOT EXISTS (SELECT 1 FROM "menus" x WHERE x.ruta = '/admin/mi-carne');
--> statement-breakpoint
INSERT INTO "rol_menus" (rol_id, menu_id)
SELECT r.id, m.id FROM "roles" r, "menus" m
WHERE r.nombre IN ('Estudiante', 'Docente') AND m.ruta = '/admin/mi-carne'
ON CONFLICT DO NOTHING;
