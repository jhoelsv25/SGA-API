-- RF-021 V2: «Mi seguimiento» es la vista personal del docente; el Subdirector usa «Consolidados docentes»
DELETE FROM "rol_menus"
WHERE rol_id IN (SELECT id FROM "roles" WHERE nombre = 'Subdirector')
  AND menu_id IN (SELECT id FROM "menus" WHERE ruta = '/admin/mi-seguimiento');
