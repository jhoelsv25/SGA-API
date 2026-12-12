-- «Mi perfil» (pedido del 2026-12-12): el docente puede indicar, si quiere, los colegios donde enseñó
-- antes (columna de la 0079). Se agrega a la lista de campos que el docente edita de sí mismo.
UPDATE "variables_sistema"
SET "valor" = "valor" || ',colegiosAnteriores'
WHERE "codigo" = 'perfil.campos_editables_docente'
  AND ',' || "valor" || ',' NOT LIKE '%,colegiosAnteriores,%';
