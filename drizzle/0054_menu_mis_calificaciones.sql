-- Menú "Mis calificaciones" para que el estudiante y el apoderado consulten sus notas del Aula Virtual directamente desde el menú lateral.
INSERT INTO "menus" (modulo_id, menu_padre_id, nombre, ruta, icono, orden, es_contenedor)
SELECT c.modulo_id, c.id, 'Mis calificaciones', '/admin/mis-calificaciones', 'Award01Icon', 5, false
FROM "menus" c JOIN "modulos" m ON m.id = c.modulo_id
WHERE m.codigo = 'aula-virtual' AND c.es_contenedor AND c.nombre = 'Aula virtual'
  AND NOT EXISTS (SELECT 1 FROM "menus" x WHERE x.ruta = '/admin/mis-calificaciones');
--> statement-breakpoint
INSERT INTO "rol_menus" (rol_id, menu_id)
SELECT r.id, m.id FROM "roles" r, "menus" m
WHERE r.nombre IN ('Estudiante', 'Apoderado') AND m.ruta = '/admin/mis-calificaciones'
ON CONFLICT DO NOTHING;
