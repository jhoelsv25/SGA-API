-- RF-002 V6: sección «Kiosko y sesiones»; pasan a ella «Accesos y credenciales» y la conciliación. Idempotente.
-- En una base nueva no hay módulos todavía y la crea la carga inicial (seed).
INSERT INTO "menus" (modulo_id, nombre, orden, es_contenedor)
SELECT m.id, 'Kiosko y sesiones', 2, true FROM "modulos" m
WHERE m.codigo = 'configuracion'
  AND NOT EXISTS (SELECT 1 FROM "menus" x WHERE x.modulo_id = m.id AND x.es_contenedor AND x.nombre = 'Kiosko y sesiones');
--> statement-breakpoint
UPDATE "menus" AS m SET menu_padre_id = c.id, modulo_id = c.modulo_id
FROM "menus" c JOIN "modulos" mo ON mo.id = c.modulo_id
WHERE mo.codigo = 'configuracion' AND c.es_contenedor AND c.nombre = 'Kiosko y sesiones'
  AND m.ruta IN ('/admin/accesos-credenciales', '/admin/conciliacion-marcaciones') AND m.menu_padre_id IS DISTINCT FROM c.id;
