-- RF-015 (P-14): quién aprueba los cambios de fecha de materiales es configurable
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor, unidad, valor_minimo, valor_maximo)
SELECT 'materiales.aprobar_cambio_fecha', 'Roles que aprueban los cambios de fecha de materiales (separados por comas)', 'aula_virtual', 'lista', 'Subdirector', NULL, NULL, NULL
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'materiales.aprobar_cambio_fecha');
