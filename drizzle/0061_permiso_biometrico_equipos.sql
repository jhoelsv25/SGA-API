-- RF-022 V7: permiso para aprobar los equipos del programa del reloj (roles separados por comas)
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.biometrico.equipos', 'Aprobar, rechazar y revocar los equipos del programa del reloj (roles separados por comas)', 'permisos', 'lista', 'Administrador,Soporte TI'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.biometrico.equipos');
