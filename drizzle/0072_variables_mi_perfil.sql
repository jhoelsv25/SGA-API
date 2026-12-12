-- Campos que cada persona puede actualizar desde «Mi perfil», por tipo de ficha (variables, sin roles en el código)
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT v.codigo, v.descripcion, 'perfil', 'lista', v.valor
FROM (VALUES
  ('perfil.campos_editables_persona', 'Datos de persona que cada usuario puede actualizar en Mi perfil (direccion, distrito, telefono, celular, correo)', 'direccion,distrito,telefono,celular,correo'),
  ('perfil.campos_editables_docente', 'Datos de la ficha de docente que el docente puede actualizar en Mi perfil (especialidad, tituloProfesional)', 'especialidad,tituloProfesional'),
  ('perfil.campos_editables_estudiante', 'Datos de la ficha de estudiante que puede actualizar en Mi perfil (lenguaMaterna, religion, grupoSanguineo, alergias, condicionesMedicas, seguroSalud)', 'lenguaMaterna,religion,grupoSanguineo,alergias,condicionesMedicas,seguroSalud'),
  ('perfil.campos_editables_apoderado', 'Datos de la ficha de apoderado que puede actualizar en Mi perfil (ocupacion, centroLaboral, telefonoLaboral, gradoInstruccion)', '')
) AS v(codigo, descripcion, valor)
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" s WHERE s.codigo = v.codigo);
