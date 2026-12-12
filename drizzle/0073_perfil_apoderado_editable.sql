-- El apoderado también actualiza los datos no críticos de su ficha desde «Mi perfil»
UPDATE "variables_sistema"
SET valor = 'ocupacion,centroLaboral,telefonoLaboral,gradoInstruccion'
WHERE codigo = 'perfil.campos_editables_apoderado' AND valor = '';
