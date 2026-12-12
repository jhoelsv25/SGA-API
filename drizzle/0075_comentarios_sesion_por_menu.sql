-- Comentar el seguimiento de una sesión lo decide el acceso al menú «Seguimiento de sesiones» (Roles-Menú), ya no una variable
DELETE FROM "variables_sistema" WHERE codigo = 'sesion.roles_comentar_seguimiento';
