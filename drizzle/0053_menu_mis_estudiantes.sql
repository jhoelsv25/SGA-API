-- Menú "Mis estudiantes" para que el docente consulte los estudiantes matriculados en sus secciones.
INSERT INTO "menus" (modulo_id, menu_padre_id, nombre, ruta, icono, orden, es_contenedor)
SELECT c.modulo_id, c.id, 'Mis estudiantes', '/admin/mis-estudiantes', 'UserGroupIcon', 4, false
FROM "menus" c JOIN "modulos" m ON m.id = c.modulo_id
WHERE m.codigo = 'aula-virtual' AND c.es_contenedor AND c.nombre = 'Aula virtual'
  AND NOT EXISTS (SELECT 1 FROM "menus" x WHERE x.ruta = '/admin/mis-estudiantes');
--> statement-breakpoint
INSERT INTO "rol_menus" (rol_id, menu_id)
SELECT r.id, m.id FROM "roles" r, "menus" m
WHERE r.nombre = 'Docente' AND m.ruta = '/admin/mis-estudiantes'
ON CONFLICT DO NOTHING;
