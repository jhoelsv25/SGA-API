-- «Mi perfil» (pedido del 2026-12-12): los datos críticos propios (documento, nombres, apellidos, sexo,
-- fecha de nacimiento) solo los corrigen los roles de esta variable, con motivo y en la bitácora.
INSERT INTO "variables_sistema" ("codigo", "descripcion", "modulo", "tipo", "valor")
SELECT 'permiso.perfil.datos_criticos', 'Corregir en Mi perfil los propios datos críticos (roles separados por comas)',
       'permisos', 'lista', 'Administrador,Director'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.perfil.datos_criticos');
