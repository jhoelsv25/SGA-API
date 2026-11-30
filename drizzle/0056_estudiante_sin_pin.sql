-- RF-010 V10: el estudiante marca en el kiosko con su DNI o código, sin PIN.
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'marcacion.estudiante_requiere_pin', 'Activado: el estudiante necesita su PIN para marcar en el kiosko. Desactivado: basta su DNI, su código de estudiante o su carné', 'asistencia', 'booleano', 'false'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'marcacion.estudiante_requiere_pin');
