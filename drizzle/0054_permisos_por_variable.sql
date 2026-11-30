-- Permisos por rol configurables como variables del sistema; los valores son los que regían en el código
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.anio_escolar.administrar', 'Administrar años académicos y bimestres (roles separados por comas)', 'permisos', 'lista', 'Administrador'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.anio_escolar.administrar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.apoderados.consultar', 'Consultar el padrón de apoderados (roles separados por comas)', 'permisos', 'lista', 'Administrador,Director,Subdirector,Secretaria'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.apoderados.consultar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.apoderados.mis_estudiantes', 'Ver los estudiantes propios (apoderado) (roles separados por comas)', 'permisos', 'lista', 'Apoderado'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.apoderados.mis_estudiantes');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.apoderados.de_estudiante', 'Ver los apoderados de un estudiante (roles separados por comas)', 'permisos', 'lista', 'Administrador,Director,Subdirector,Secretaria,Docente'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.apoderados.de_estudiante');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.apoderados.editar', 'Registrar, editar y vincular apoderados (roles separados por comas)', 'permisos', 'lista', 'Administrador,Secretaria'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.apoderados.editar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.apoderados.eliminar', 'Eliminar fichas de apoderado (roles separados por comas)', 'permisos', 'lista', 'Administrador'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.apoderados.eliminar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.auditoria.consultar', 'Consultar la bitácora de auditoría (roles separados por comas)', 'permisos', 'lista', 'Administrador'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.auditoria.consultar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.usuarios.simular', 'Entrar al sistema como otro usuario (roles separados por comas)', 'permisos', 'lista', 'Administrador,Soporte TI'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.usuarios.simular');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.biometrico.codigos', 'Asignar o quitar el código biométrico (roles separados por comas)', 'permisos', 'lista', 'Administrador,Soporte TI,Secretaria'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.biometrico.codigos');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.biometrico.consultar', 'Ver programación y sincronizaciones del reloj (roles separados por comas)', 'permisos', 'lista', 'Administrador,Soporte TI'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.biometrico.consultar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.biometrico.programar', 'Programar la sincronización del reloj (roles separados por comas)', 'permisos', 'lista', 'Administrador'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.biometrico.programar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.cargos.administrar', 'Administrar cargos (roles separados por comas)', 'permisos', 'lista', 'Administrador'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.cargos.administrar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.bimestre.autorizar', 'Autorizar cambios en un bimestre cerrado (roles separados por comas)', 'permisos', 'lista', 'Director'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.bimestre.autorizar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.accesos.consultar', 'Ver los accesos de una persona (roles separados por comas)', 'permisos', 'lista', 'Administrador,Soporte TI'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.accesos.consultar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.codigos_personal.administrar', 'Generar y cambiar códigos del personal (roles separados por comas)', 'permisos', 'lista', 'Soporte TI'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.codigos_personal.administrar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.carnes.reemitir', 'Reemitir carnés (roles separados por comas)', 'permisos', 'lista', 'Administrador,Secretaria,Soporte TI'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.carnes.reemitir');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.pin.cambiar', 'Restablecer y desbloquear el PIN de marcación (roles separados por comas)', 'permisos', 'lista', 'Soporte TI'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.pin.cambiar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.carnes.imprimir', 'Imprimir carnés por sección y de docentes (roles separados por comas)', 'permisos', 'lista', 'Administrador,Secretaria,Director,Subdirector'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.carnes.imprimir');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.cursos.consultar', 'Consultar cursos (roles separados por comas)', 'permisos', 'lista', 'Administrador,Director,Coordinador,Subdirector,Secretaria,Docente'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.cursos.consultar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.cursos.administrar', 'Administrar cursos (roles separados por comas)', 'permisos', 'lista', 'Administrador'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.cursos.administrar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.docentes.consultar', 'Consultar la plana docente (roles separados por comas)', 'permisos', 'lista', 'Administrador,Director,Subdirector,Secretaria'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.docentes.consultar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.docentes.administrar', 'Registrar, editar y cesar docentes (roles separados por comas)', 'permisos', 'lista', 'Administrador'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.docentes.administrar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.equipos_acceso.administrar', 'Autorizar equipos de acceso (roles separados por comas)', 'permisos', 'lista', 'Administrador,Soporte TI'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.equipos_acceso.administrar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.kioskos.administrar', 'Administrar kioskos autorizados (roles separados por comas)', 'permisos', 'lista', 'Administrador,Soporte TI'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.kioskos.administrar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.kioskos.aprobar', 'Aprobar solicitudes de kiosko (roles separados por comas)', 'permisos', 'lista', 'Administrador,Soporte TI'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.kioskos.aprobar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.estudiantes.consultar', 'Consultar el padrón de estudiantes (roles separados por comas)', 'permisos', 'lista', 'Administrador,Director,Subdirector,Secretaria'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.estudiantes.consultar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.estudiantes.editar', 'Registrar, editar y dar de baja estudiantes (roles separados por comas)', 'permisos', 'lista', 'Administrador,Secretaria'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.estudiantes.editar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.estudiantes.eliminar', 'Eliminar fichas de estudiante (roles separados por comas)', 'permisos', 'lista', 'Administrador'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.estudiantes.eliminar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.exportar.trabajos', 'Gestionar exportaciones y asistencia por sección (roles separados por comas)', 'permisos', 'lista', 'Administrador,Secretaria,Director,Subdirector,Auxiliar,Docente'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.exportar.trabajos');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.exportar.padrones', 'Exportar padrones de personas (roles separados por comas)', 'permisos', 'lista', 'Administrador,Secretaria'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.exportar.padrones');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.exportar.usuarios', 'Exportar usuarios (roles separados por comas)', 'permisos', 'lista', 'Administrador'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.exportar.usuarios');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.exportar.matriculas', 'Exportar matrículas y horarios (roles separados por comas)', 'permisos', 'lista', 'Administrador,Secretaria,Director,Subdirector'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.exportar.matriculas');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.exportar.asistencia', 'Exportar marcaciones y asistencia del personal (roles separados por comas)', 'permisos', 'lista', 'Administrador,Secretaria,Director,Subdirector,Auxiliar'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.exportar.asistencia');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.exportar.libretas', 'Exportar libretas (roles separados por comas)', 'permisos', 'lista', 'Administrador,Secretaria,Director,Subdirector,Docente'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.exportar.libretas');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.grados.consultar', 'Consultar grados (roles separados por comas)', 'permisos', 'lista', 'Administrador,Director,Coordinador,Subdirector,Secretaria,Docente'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.grados.consultar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.grados.administrar', 'Editar grados (roles separados por comas)', 'permisos', 'lista', 'Administrador'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.grados.administrar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.importar.datos', 'Importar datos y fotos (roles separados por comas)', 'permisos', 'lista', 'Administrador,Secretaria'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.importar.datos');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.institucion.consultar', 'Ver los datos institucionales (roles separados por comas)', 'permisos', 'lista', 'Administrador,Soporte TI,Director'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.institucion.consultar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.institucion.editar', 'Editar los datos institucionales (roles separados por comas)', 'permisos', 'lista', 'Administrador'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.institucion.editar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.matriculas.listar', 'Listar matrículas (roles separados por comas)', 'permisos', 'lista', 'Administrador,Secretaria,Director,Subdirector,Docente'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.matriculas.listar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.matriculas.administrar', 'Matricular, trasladar, retirar y promover (roles separados por comas)', 'permisos', 'lista', 'Administrador,Secretaria'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.matriculas.administrar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.matriculas.constancia', 'Ver el detalle y la constancia de matrícula (roles separados por comas)', 'permisos', 'lista', 'Administrador,Secretaria,Director,Subdirector'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.matriculas.constancia');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.menus.administrar', 'Administrar módulos y menús (roles separados por comas)', 'permisos', 'lista', 'Administrador'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.menus.administrar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.observaciones.instrumentos', 'Administrar instrumentos de observación (roles separados por comas)', 'permisos', 'lista', 'Administrador'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.observaciones.instrumentos');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.personas.administrar', 'Administrar el padrón de personas (roles separados por comas)', 'permisos', 'lista', 'Administrador,Secretaria'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.personas.administrar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.plan_estudios.consultar', 'Consultar el plan de estudios (roles separados por comas)', 'permisos', 'lista', 'Administrador,Director,Coordinador,Subdirector,Secretaria,Docente'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.plan_estudios.consultar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.plan_estudios.administrar', 'Editar el plan de estudios (roles separados por comas)', 'permisos', 'lista', 'Administrador'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.plan_estudios.administrar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.roles.administrar', 'Administrar roles y sus menús (roles separados por comas)', 'permisos', 'lista', 'Administrador'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.roles.administrar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.sesiones.salida_real', 'Registrar la salida real de una sesión (roles separados por comas)', 'permisos', 'lista', 'Director,Subdirector'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.sesiones.salida_real');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.sesiones.resolver_justificacion', 'Aprobar o rechazar justificaciones de sesión (roles separados por comas)', 'permisos', 'lista', 'Subdirector,Administrador'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.sesiones.resolver_justificacion');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.sesiones.firmar', 'Firmar las sesiones propias (docente) (roles separados por comas)', 'permisos', 'lista', 'Docente'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.sesiones.firmar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.turnos.consultar', 'Consultar turnos (roles separados por comas)', 'permisos', 'lista', 'Administrador,Director'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.turnos.consultar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.turnos.administrar', 'Administrar turnos (roles separados por comas)', 'permisos', 'lista', 'Administrador'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.turnos.administrar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.usuarios.administrar', 'Administrar cuentas de usuario (roles separados por comas)', 'permisos', 'lista', 'Administrador'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.usuarios.administrar');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.usuarios.restablecer_clave', 'Restablecer contraseñas (roles separados por comas)', 'permisos', 'lista', 'Administrador,Soporte TI'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.usuarios.restablecer_clave');
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.variables.consultar', 'Consultar las variables del sistema (roles separados por comas)', 'permisos', 'lista', 'Administrador,Director,Soporte TI'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.variables.consultar');
