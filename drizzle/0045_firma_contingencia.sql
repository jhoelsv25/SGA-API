-- RF-011 V6: roles que firman por el docente cuando el kiosko no funciona.
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor, unidad, valor_minimo, valor_maximo)
SELECT 'sesion.roles_firma_contingencia', 'Roles que firman por el docente cuando el kiosko no funciona (separados por comas). Vacío lo desactiva', 'sesiones', 'lista', 'Director,Subdirector', NULL, NULL, NULL
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'sesion.roles_firma_contingencia');
