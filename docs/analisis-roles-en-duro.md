# Perfiles escritos en el código (inventario del 2026-11-29)

Generado leyendo el código local, incluidos cambios sin commit. La búsqueda es por texto: puede faltar alguna comprobación escrita de otra forma.

- Endpoints de la API con roles fijos: **196** en 30 controladores; de ellos 65 admiten además la opción de menú.
- Líneas con roles fuera de esos decoradores en la API: **188**.
- Líneas con roles en la web: **118**.

## 1. API: endpoints (`@Roles`)

«Menú» = además deja pasar a quien tenga la opción en Roles-Menú.


### features/anio-escolar/anios.controller.ts

| Línea | Endpoint | Roles | Menú |
|---|---|---|---|
| 21 | `GET /anios-academicos` | Administrador | no |
| 36 | `GET /anios-academicos/:id` | Administrador | no |
| 44 | `POST /anios-academicos` | Administrador | no |
| 56 | `PATCH /anios-academicos/:id` | Administrador | no |
| 69 | `PUT /anios-academicos/:id/bimestres` | Administrador | no |
| 82 | `POST /anios-academicos/:id/iniciar` | Administrador | no |
| 94 | `POST /anios-academicos/:id/cerrar` | Administrador | no |
| 106 | `POST /anios-academicos/:id/reabrir` | Administrador | no |
| 119 | `POST /anios-academicos/:id/bimestres/:bimestreId/iniciar` | Administrador | no |
| 132 | `POST /anios-academicos/:id/bimestres/:bimestreId/cerrar` | Administrador | no |

### features/apoderados/apoderados.controller.ts

| Línea | Endpoint | Roles | Menú |
|---|---|---|---|
| 39 | `GET /apoderados` | Administrador, Director, Subdirector, Secretaria | sí |
| 49 | `GET /apoderados/resumen` | Administrador, Director, Subdirector, Secretaria | sí |
| 58 | `GET /apoderados/mis-estudiantes` | Apoderado | sí |
| 70 | `GET /apoderados/estudiante/:estudianteId` | Administrador, Director, Subdirector, Secretaria, Docente | sí |
| 80 | `GET /apoderados/:id` | Administrador, Director, Subdirector, Secretaria | sí |
| 89 | `POST /apoderados` | Administrador, Secretaria | sí |
| 106 | `PATCH /apoderados/:id` | Administrador, Secretaria | sí |
| 120 | `DELETE /apoderados/:id` | Administrador | sí |
| 133 | `POST /apoderados/vincular` | Administrador, Secretaria | sí |
| 146 | `DELETE /apoderados/desvincular/:estudianteId/:apoderadoId` | Administrador, Secretaria | sí |

### features/audit/audit.controller.ts

| Línea | Endpoint | Roles | Menú |
|---|---|---|---|
| 25 | `GET /audit` | Administrador | no |
| 34 | `GET /audit/:id` | Administrador | no |
| 44 | `PUT /audit/:id` | Administrador | no |
| 52 | `PATCH /audit/:id` | Administrador | no |
| 60 | `DELETE /audit/:id` | Administrador | no |

### features/auth/auth.controller.ts

| Línea | Endpoint | Roles | Menú |
|---|---|---|---|
| 128 | `POST /auth/impersonate` | Administrador, Soporte TI | no |

### features/biometrico/biometrico.controller.ts

| Línea | Endpoint | Roles | Menú |
|---|---|---|---|
| 21 | `GET /biometrico/personas/:personaId/codigo` | Administrador, Soporte TI, Secretaria | no |
| 32 | `PUT /biometrico/personas/:personaId/codigo` | Administrador, Soporte TI, Secretaria | no |
| 46 | `DELETE /biometrico/personas/:personaId/codigo` | Administrador, Soporte TI, Secretaria | no |
| 59 | `GET /biometrico/programacion` | Administrador, Soporte TI | no |
| 68 | `PUT /biometrico/programacion` | Administrador | no |
| 81 | `GET /biometrico/sincronizaciones` | Administrador, Soporte TI | no |

### features/cargos/cargos.controller.ts

| Línea | Endpoint | Roles | Menú |
|---|---|---|---|
| 26 | `GET /cargos` | Administrador | no |
| 35 | `GET /cargos/:id` | Administrador | no |
| 42 | `POST /cargos` | Administrador | no |
| 54 | `PUT /cargos/:id` | Administrador | no |
| 66 | `PATCH /cargos/:id/deactivate` | Administrador | no |
| 78 | `PATCH /cargos/:id/reactivate` | Administrador | no |

### features/cierre-bimestre/autorizaciones.controller.ts

| Línea | Endpoint | Roles | Menú |
|---|---|---|---|
| 28 | `POST /autorizaciones-bimestre` | Director | no |
| 39 | `PATCH /autorizaciones-bimestre/:id/revocar` | Director | no |

### features/credenciales/accesos.controller.ts

| Línea | Endpoint | Roles | Menú |
|---|---|---|---|
| 15 | `GET /accesos/personas` | Administrador, Soporte TI | no |
| 21 | `GET /accesos/personas/:personaId` | Administrador, Soporte TI | no |

### features/credenciales/claves-marcado.controller.ts

| Línea | Endpoint | Roles | Menú |
|---|---|---|---|
| 25 | `POST /credenciales/claves-marcado/generar` | Soporte TI | no |
| 39 | `PUT /credenciales/personas/:personaId/clave-marcado` | Soporte TI | no |

### features/credenciales/credenciales.controller.ts

| Línea | Endpoint | Roles | Menú |
|---|---|---|---|
| 28 | `POST /credenciales/reemitir` | Administrador, Secretaria, Soporte TI | no |
| 45 | `PATCH /credenciales/personas/:personaId/pin` | Soporte TI | no |
| 60 | `POST /credenciales/personas/:personaId/pin/desbloquear` | Soporte TI | no |
| 103 | `GET /credenciales/secciones/:seccionId/carnes/pdf` | Administrador, Secretaria, Director, Subdirector | no |
| 125 | `GET /credenciales/docentes/carnes/pdf` | Administrador, Secretaria, Director, Subdirector | no |

### features/cursos/cursos.controller.ts

| Línea | Endpoint | Roles | Menú |
|---|---|---|---|
| 17 | `GET /cursos` | Administrador, Director, Coordinador, Subdirector, Secretaria, Docente | sí |
| 29 | `GET /cursos/:id` | Administrador, Director, Coordinador, Subdirector, Secretaria, Docente | sí |
| 42 | `POST /cursos` | Administrador | sí |
| 58 | `PATCH /cursos/:id` | Administrador | sí |
| 76 | `PATCH /cursos/:id/desactivar` | Administrador | sí |
| 95 | `PATCH /cursos/:id/reactivar` | Administrador | sí |

### features/docentes/docentes.controller.ts

| Línea | Endpoint | Roles | Menú |
|---|---|---|---|
| 36 | `GET /docentes` | Administrador, Director, Subdirector, Secretaria | sí |
| 46 | `GET /docentes/resumen` | Administrador, Director, Subdirector, Secretaria | sí |
| 55 | `GET /docentes/:id` | Administrador, Director, Subdirector, Secretaria | sí |
| 64 | `POST /docentes` | Administrador | sí |
| 81 | `PATCH /docentes/:id` | Administrador | sí |
| 96 | `POST /docentes/:id/cesar` | Administrador | sí |
| 113 | `POST /docentes/:id/reactivar` | Administrador | sí |

### features/equipos-acceso/equipos-acceso.controller.ts

| Línea | Endpoint | Roles | Menú |
|---|---|---|---|
| 24 | `GET /equipos-acceso` | Administrador, Soporte TI | no |
| 37 | `POST /equipos-acceso/:id/autorizar` | Administrador, Soporte TI | no |
| 50 | `POST /equipos-acceso/:id/rechazar` | Administrador, Soporte TI | no |
| 63 | `POST /equipos-acceso/:id/revocar` | Administrador, Soporte TI | no |

### features/equipos/equipos.controller.ts

| Línea | Endpoint | Roles | Menú |
|---|---|---|---|
| 27 | `GET /equipos` | Administrador, Soporte TI | no |
| 45 | `GET /equipos/:id` | Administrador, Soporte TI | no |
| 54 | `POST /equipos` | Administrador, Soporte TI | no |
| 67 | `PUT /equipos/:id` | Administrador, Soporte TI | no |
| 81 | `PATCH /equipos/:id/toggle-activo` | Administrador, Soporte TI | no |
| 95 | `POST /equipos/:id/autorizar` | Administrador, Soporte TI | no |

### features/equipos/solicitudes-kiosko.controller.ts

| Línea | Endpoint | Roles | Menú |
|---|---|---|---|
| 36 | `GET /solicitudes-kiosko` | Administrador, Soporte TI | no |
| 45 | `POST /solicitudes-kiosko/:id/aprobar` | Administrador, Soporte TI | no |
| 59 | `POST /solicitudes-kiosko/:id/rechazar` | Administrador, Soporte TI | no |

### features/estudiantes/estudiantes.controller.ts

| Línea | Endpoint | Roles | Menú |
|---|---|---|---|
| 42 | `GET /estudiantes` | Administrador, Director, Subdirector, Secretaria | sí |
| 52 | `GET /estudiantes/resumen` | Administrador, Director, Subdirector, Secretaria | sí |
| 61 | `GET /estudiantes/:id` | Administrador, Director, Subdirector, Secretaria | sí |
| 70 | `POST /estudiantes/ocr-documento` | Administrador, Secretaria | sí |
| 88 | `POST /estudiantes` | Administrador, Secretaria | sí |
| 106 | `PATCH /estudiantes/:id` | Administrador, Secretaria | sí |
| 121 | `DELETE /estudiantes/:id` | Administrador | sí |
| 134 | `POST /estudiantes/:id/baja` | Administrador, Secretaria | sí |
| 152 | `POST /estudiantes/:id/reactivar` | Administrador, Secretaria | sí |

### features/exportacion/exportacion.controller.ts

| Línea | Endpoint | Roles | Menú |
|---|---|---|---|
| 64 | `POST /exportacion/trabajos` | Administrador, Secretaria, Director, Subdirector, Auxiliar, Docente | no |
| 79 | `GET /exportacion/trabajos` | Administrador, Secretaria, Director, Subdirector, Auxiliar, Docente | no |
| 89 | `GET /exportacion/trabajos/:jobId` | Administrador, Secretaria, Director, Subdirector, Auxiliar, Docente | no |
| 100 | `GET /exportacion/trabajos/:jobId/descargar` | Administrador, Secretaria, Director, Subdirector, Auxiliar, Docente | no |
| 122 | `DELETE /exportacion/trabajos/:jobId` | Administrador, Secretaria, Director, Subdirector, Auxiliar, Docente | no |
| 133 | `DELETE /exportacion/trabajos` | Administrador, Secretaria, Director, Subdirector, Auxiliar, Docente | no |
| 140 | `GET /exportacion/personas` | Administrador, Secretaria | no |
| 151 | `GET /exportacion/estudiantes` | Administrador, Secretaria | no |
| 162 | `GET /exportacion/docentes` | Administrador, Secretaria | no |
| 173 | `GET /exportacion/apoderados` | Administrador, Secretaria | no |
| 184 | `GET /exportacion/usuarios` | Administrador | no |
| 195 | `GET /exportacion/matriculas` | Administrador, Secretaria, Director, Subdirector | no |
| 206 | `GET /exportacion/marcaciones` | Administrador, Secretaria, Director, Subdirector, Auxiliar | no |
| 219 | `GET /exportacion/libretas` | Administrador, Secretaria, Director, Subdirector, Docente | no |
| 232 | `GET /exportacion/asistencia-seccion` | Administrador, Secretaria, Director, Subdirector, Auxiliar, Docente | no |
| 246 | `GET /exportacion/asistencia-personal` | Administrador, Secretaria, Director, Subdirector, Auxiliar | no |
| 260 | `GET /exportacion/horarios` | Administrador, Secretaria, Director, Subdirector | no |

### features/grados/grados.controller.ts

| Línea | Endpoint | Roles | Menú |
|---|---|---|---|
| 17 | `GET /grados` | Administrador, Director, Coordinador, Subdirector, Secretaria, Docente | sí |
| 29 | `GET /grados/:id` | Administrador, Director, Coordinador, Subdirector, Secretaria, Docente | sí |
| 42 | `PATCH /grados/:id` | Administrador | sí |

### features/importacion/importacion.controller.ts

| Línea | Endpoint | Roles | Menú |
|---|---|---|---|
| 57 | `GET /importacion/plantilla/:tipo` | Administrador, Secretaria | no |
| 85 | `POST /importacion/previsualizar` | Administrador, Secretaria | no |
| 112 | `POST /importacion/ejecutar` | Administrador, Secretaria | no |
| 129 | `GET /importacion/jobs/:id` | Administrador, Secretaria | no |
| 154 | `GET /importacion/jobs/:id/credenciales-excel` | Administrador, Secretaria | no |
| 183 | `POST /importacion/fotos-masivas` | Administrador, Secretaria | no |
| 228 | `GET /importacion/fotos-masivas/jobs/:id` | Administrador, Secretaria | no |

### features/institucion/institucion.controller.ts

| Línea | Endpoint | Roles | Menú |
|---|---|---|---|
| 31 | `GET /institucion` | Administrador, Soporte TI, Director | no |
| 43 | `PUT /institucion` | Administrador | no |
| 59 | `PATCH /institucion` | Administrador | no |
| 75 | `POST /institucion/logo` | Administrador | no |

### features/matriculas/matriculas.controller.ts

| Línea | Endpoint | Roles | Menú |
|---|---|---|---|
| 54 | `GET /matriculas` | Administrador, Secretaria, Director, Subdirector, Docente | sí |
| 62 | `GET /matriculas/resumen` | Administrador, Secretaria, Director, Subdirector, Docente | sí |
| 71 | `GET /matriculas/promocion/resumen` | Administrador, Secretaria | sí |
| 83 | `GET /matriculas/promocion/preview` | Administrador, Secretaria | sí |
| 95 | `GET /matriculas/promocion/egreso-preview` | Administrador, Secretaria | sí |
| 105 | `POST /matriculas/promocion/egresar-seccion` | Administrador, Secretaria | sí |
| 119 | `GET /matriculas/:id` | Administrador, Secretaria, Director, Subdirector | sí |
| 127 | `GET /matriculas/:id/constancia` | Administrador, Secretaria, Director, Subdirector | sí |
| 143 | `POST /matriculas` | Administrador, Secretaria | sí |
| 155 | `POST /matriculas/masiva` | Administrador, Secretaria | sí |
| 167 | `POST /matriculas/lote` | Administrador, Secretaria | sí |
| 179 | `POST /matriculas/:id/retirar` | Administrador, Secretaria | sí |
| 194 | `POST /matriculas/:id/trasladar` | Administrador, Secretaria | sí |
| 209 | `PUT /matriculas/:id/cambiar-seccion` | Administrador, Secretaria | sí |
| 222 | `DELETE /matriculas/:id` | Administrador, Secretaria | sí |

### features/menus/menus.controller.ts

| Línea | Endpoint | Roles | Menú |
|---|---|---|---|
| 44 | `GET /menus/modules` | Administrador | no |
| 54 | `GET /menus/modules/:id` | Administrador | no |
| 62 | `POST /menus/modules` | Administrador | no |
| 74 | `PUT /menus/modules/:id` | Administrador | no |
| 87 | `GET /menus/items` | Administrador | no |
| 95 | `POST /menus/containers` | Administrador | no |
| 107 | `POST /menus/options` | Administrador | no |
| 121 | `PUT /menus/items/:id` | Administrador | no |
| 134 | `DELETE /menus/items/:id` | Administrador | no |

### features/observaciones-aula/controllers/instrumentos-observacion.controller.ts

| Línea | Endpoint | Roles | Menú |
|---|---|---|---|
| 32 | `POST /instrumentos-observacion` | Administrador | no |
| 39 | `PATCH /instrumentos-observacion/:id/vigente` | Administrador | no |

### features/personas/personas.controller.ts

| Línea | Endpoint | Roles | Menú |
|---|---|---|---|
| 45 | `GET /personas` | Administrador, Secretaria | sí |
| 56 | `GET /personas/resumen` | Administrador, Secretaria | sí |
| 64 | `GET /personas/buscar` | Administrador, Secretaria | sí |
| 73 | `GET /personas/:id` | Administrador, Secretaria | sí |
| 81 | `GET /personas/:id/historial-critico` | Administrador, Secretaria | sí |
| 94 | `POST /personas/ocr-documento` | Administrador, Secretaria | sí |
| 111 | `POST /personas` | Administrador, Secretaria | sí |
| 127 | `PATCH /personas/:id` | Administrador, Secretaria | sí |
| 146 | `PATCH /personas/:id/cargo` | Administrador, Secretaria | sí |
| 163 | `DELETE /personas/:id` | Administrador, Secretaria | sí |

### features/plan-estudios/plan-estudios.controller.ts

| Línea | Endpoint | Roles | Menú |
|---|---|---|---|
| 22 | `GET /plan-estudios/:gradoId` | Administrador, Director, Coordinador, Subdirector, Secretaria, Docente | sí |
| 37 | `POST /plan-estudios/:gradoId` | Administrador | sí |
| 55 | `PATCH /plan-estudios/:id/horas` | Administrador | sí |
| 73 | `DELETE /plan-estudios/:id` | Administrador | sí |
| 92 | `POST /plan-estudios/:destinoGradoId/copiar-de/:origenGradoId` | Administrador | sí |

### features/roles/roles.controller.ts

| Línea | Endpoint | Roles | Menú |
|---|---|---|---|
| 29 | `GET /roles` | Administrador | no |
| 38 | `GET /roles/:id` | Administrador | no |
| 45 | `POST /roles` | Administrador | no |
| 56 | `PUT /roles/:id` | Administrador | no |
| 68 | `DELETE /roles/:id` | Administrador | no |
| 79 | `PUT /roles/:id/menus` | Administrador | no |

### features/sesiones-clase/sesiones-clase.controller.ts

| Línea | Endpoint | Roles | Menú |
|---|---|---|---|
| 159 | `GET /sesiones-clase/sin-salida` | Director, Subdirector | no |
| 169 | `PATCH /sesiones-clase/:id/salida-real` | Director, Subdirector | no |
| 242 | `PATCH /sesiones-clase/:id/justificacion/aprobar` | Subdirector, Administrador | no |
| 257 | `PATCH /sesiones-clase/:id/justificacion/rechazar` | Subdirector, Administrador | no |
| 274 | `GET /sesiones-clase/mi-jornada-hoy` | Docente | no |
| 283 | `POST /sesiones-clase/:id/ingreso` | Docente | no |
| 298 | `POST /sesiones-clase/:id/sugerir-tema` | Docente | no |
| 313 | `POST /sesiones-clase/:id/salida` | Docente | no |

### features/turnos/turnos.controller.ts

| Línea | Endpoint | Roles | Menú |
|---|---|---|---|
| 14 | `GET /turnos` | Administrador, Director | no |
| 22 | `GET /turnos/:id` | Administrador, Director | no |
| 30 | `POST /turnos` | Administrador | no |
| 42 | `PUT /turnos/:id` | Administrador | no |
| 55 | `PATCH /turnos/:id` | Administrador | no |
| 68 | `PATCH /turnos/:id/toggle-activo` | Administrador | no |

### features/users/users.controller.ts

| Línea | Endpoint | Roles | Menú |
|---|---|---|---|
| 41 | `GET /users` | Administrador | no |
| 51 | `GET /users/eligible-personas` | Administrador | no |
| 60 | `GET /users/:id` | Administrador | no |
| 67 | `POST /users` | Administrador | no |
| 81 | `PUT /users/:id/role` | Administrador | no |
| 93 | `GET /users/:id/roles` | Administrador | no |
| 105 | `POST /users/:id/roles` | Administrador | no |
| 118 | `PATCH /users/:id/roles/:rolId/principal` | Administrador | no |
| 131 | `DELETE /users/:id/roles/:rolId` | Administrador | no |
| 149 | `PUT /users/:id/username` | Administrador | no |
| 161 | `PATCH /users/:id/unlock` | Administrador | no |
| 172 | `PATCH /users/:id/deactivate` | Administrador | no |
| 183 | `PATCH /users/:id/reactivate` | Administrador | no |
| 194 | `POST /users/:id/reset-password` | Administrador, Soporte TI | no |

### features/variables-sistema/variables-sistema.controller.ts

| Línea | Endpoint | Roles | Menú |
|---|---|---|---|
| 21 | `GET /variables-sistema` | Administrador, Director, Soporte TI | no |
| 34 | `GET /variables-sistema/:codigo` | Administrador, Director, Soporte TI | no |
| 47 | `GET /variables-sistema/:codigo/historial` | Administrador, Director, Soporte TI | no |
| 61 | `PUT /variables-sistema/pesos-nota` | Administrador | no |
| 72 | `PUT /variables-sistema/:codigo` | Administrador | no |
| 90 | `PATCH /variables-sistema/:codigo` | Administrador | no |

## 2. API: comprobaciones dentro del código

**common/decorators/roles.decorator.ts**
- 3: `export const ROLES_KEY = "roles";`
- 4: `export const Roles = (...roles: string[]) => SetMetadata(ROLES_KEY, roles);`

**common/guards/menu-access.guard.ts**
- 33: `if (user.role === "Administrador") {`

**common/guards/roles.guard.ts**
- 21: `const requiredRoles = this.reflector.getAllAndOverride<string[]>(ROLES_KEY, [`

**features/anio-escolar/repositories/anios.repository.ts**
- 306: `inArray(roles.nombre, ["Director", "Subdirector", "Administrador"]),`

**features/apoderados/apoderados.service.ts**
- 122: `const rolApoderado = await this.rolesRepository.findByName(ROL_APODERADO_DEFAULT);`
- 124: `throw new NotFoundException(APODERADO_MESSAGES.ROL_NOT_FOUND);`

**features/apoderados/constants/apoderados.constants.ts**
- 14: `ROL_NOT_FOUND: "No se encontró el rol Apoderado en el catálogo.",`
- 21: `export const ROL_APODERADO_DEFAULT = "Apoderado";`

**features/asistencia-clase/asistencia-clase.service.ts**
- 18: `ROLES_CONSULTA_ASISTENCIA,`
- 19: `ROLES_JUSTIFICAN_FALTA,`
- 145: `const esSecretaria = (ROLES_JUSTIFICAN_FALTA as readonly string[]).includes(usuario.role);`
- 367: `return (ROLES_CONSULTA_ASISTENCIA as readonly string[]).includes(usuario.role);`

**features/asistencia-clase/constants/asistencia-clase.constants.ts**
- 9: `export const ROLES_CONSULTA_ASISTENCIA = [`
- 15: `export const ROLES_JUSTIFICAN_FALTA = ["Administrador", "Secretaria"] as const;`

**features/aula-virtual/constants/aula-virtual.constants.ts**
- 36: `export const ROLES_SEGUIMIENTO_MATERIALES = ["Administrador", "Director", "Subdirector"] as const;`
- 37: `export const ROLES_NOTIFICADOS_SOLICITUD = ["Subdirector"] as const;`
- 40: `export const VARIABLE_ROLES_APRUEBAN_FECHA = "materiales.aprobar_cambio_fecha";`
- 41: `export const ROLES_APRUEBAN_FECHA_DEFECTO = ["Subdirector"] as const;`
- 42: `export const ROL_ADMINISTRADOR = "Administrador";`

**features/aula-virtual/dto/aula-virtual-response.dto.ts**
- 72: `rolEnAula?: "docente" | "estudiante" | "directivo" | "apoderado";`

**features/aula-virtual/gateways/chat-aula.gateway.ts**
- 186: `return (ROLES_SEGUIMIENTO_MATERIALES as readonly string[]).includes(rol);`

**features/aula-virtual/repositories/aula-interaccion.repository.ts**
- 42: `autorRol: ROL_AUTOR_SQL,`
- 142: `autorRol: ROL_AUTOR_SQL,`
- 221: `emisorRol: ROL_AUTOR_SQL,`

**features/aula-virtual/repositories/aula-shared.helper.ts**
- 48: `export const ROL_AUTOR_SQL = sql<string>'CASE WHEN EXISTS (`

**features/aula-virtual/services/aula-calificaciones.service.ts**
- 165: `if (usuario.role === "Estudiante" && estudianteId !== usuario.personaId) {`
- 168: `if (usuario.role === "Apoderado") {`
- 178: `!["Estudiante", "Apoderado"].includes(usuario.role) && !this.ctx.esRolDeSeguimiento(usuario);`

**features/aula-virtual/services/aula-contexto.helper.ts**
- 18: `ROLES_SEGUIMIENTO_MATERIALES,`
- 76: `return (ROLES_SEGUIMIENTO_MATERIALES as readonly string[]).includes(usuario.role);`

**features/aula-virtual/services/aula-solicitudes.service.ts**
- 16: `ROL_ADMINISTRADOR,`
- 17: `ROLES_APRUEBAN_FECHA_DEFECTO,`
- 18: `ROLES_NOTIFICADOS_SOLICITUD,`
- 19: `VARIABLE_ROLES_APRUEBAN_FECHA,`
- 104: `const destinatarios = await this.repository.usuariosConRol(ROLES_NOTIFICADOS_SOLICITUD);`
- 228: `if (usuario.role === ROL_ADMINISTRADOR) return true;`
- 229: `const configurado = await this.repository.valorDeVariable(VARIABLE_ROLES_APRUEBAN_FECHA);`
- 232: `: [...ROLES_APRUEBAN_FECHA_DEFECTO];`

**features/aula-virtual/services/aula-tareas.service.ts**
- 319: `if (usuario.role === "Estudiante") {`
- 326: `} else if (usuario.role === "Apoderado") {`
- 389: `if (usuario.role === "Apoderado") {`
- 393: `usuario.role === "Estudiante"`
- 434: `if (preguntas && (usuario?.role === "Estudiante" || usuario?.role === "Apoderado")) {`

**features/aula-virtual/services/aula-unidades.service.ts**
- 44: `if (usuario.role === "Apoderado") {`
- 62: `const esApoderado = usuario.role === "Apoderado";`

**features/auth/services/auth/impersonate.ts**
- 33: `if (!["Administrador", "Soporte TI"].includes(adminUser.role)) {`
- 57: `const esAdministrador = (rol: string) => rol.toLowerCase() === "administrador";`

**features/cargos/cargos.service.ts**
- 136: `throw new BadRequestException(CARGO_MESSAGES.ROL_INVALIDO);`

**features/cargos/constants/cargos.constants.ts**
- 6: `ROL_INVALIDO: "Uno de los roles sugeridos no existe o no está activo.",`

**features/catalogos/constants/catalogos.constants.ts**
- 3: `export const VARIABLE_ROLES_TABLAS = "tablas.roles_administran";`

**features/catalogos/tablas-sistema.service.ts**
- 17: `VARIABLE_ROLES_TABLAS,`
- 143: `usuario.role === "Administrador" ||`
- 158: `const roles = await this.repository.rolesQueAdministran(VARIABLE_ROLES_TABLAS);`

**features/cierre-bimestre/constants/index.ts**
- 4: `export const ROL_AUTORIZA_BIMESTRE = "Director";`

**features/comunicados/services/comunicados.service.ts**
- 19: `const ROLES_PUBLICAN_A_TODO_EL_COLEGIO = [`
- 268: `if (ROLES_PUBLICAN_A_TODO_EL_COLEGIO.includes(rol)) return;`
- 271: `if (rol === "docente" || rol.includes("tutor")) {`

**features/conducta/repositories/conducta.repository.ts**
- 77: `rol: "estudiante" | "apoderado",`

**features/conducta/repositories/conducta/obtener-info-matricula.ts**
- 217: `rol: "estudiante" | "apoderado",`
- 219: `if (rol === "estudiante") {`

**features/conducta/services/conducta.service.ts**
- 29: `const ROLES_ALCANCE_COLEGIO = ["admin", "administrador", "director", "subdirector"];`
- 73: `const esAdminODirectivo = ["admin", "administrador", "director", "subdirector"].includes(rol);`
- 75: `if (rol === "estudiante" || rol === "apoderado") {`
- 165: `if (incidencia.registradoPorId !== user.id && !["admin", "administrador"].includes(rol)) {`
- 212: `!["admin", "administrador", "director", "subdirector"].includes(rol)`
- 259: `const esAdminODirectivo = ["admin", "administrador", "director", "subdirector"].includes(rol);`
- 261: `if (rol === "estudiante" || rol === "apoderado") {`
- 319: `if (ROLES_ALCANCE_COLEGIO.includes(rol)) {`
- 340: `if (rol === "estudiante") {`
- 346: `if (rol === "apoderado") {`
- 375: `if (rol === "apoderado") {`
- 394: `if (rol === "estudiante") {`
- 425: `if (rol === "apoderado") {`
- 443: `if (rol === "estudiante") {`
- 488: `if (rol === "apoderado") {`
- 495: `if (rol === "estudiante") {`
- 514: `return ["estudiante", "apoderado", ...ROLES_ALCANCE_COLEGIO].includes(rol);`

**features/consolidado-docente/constants/consolidado-docente.constants.ts**
- 93: `export const ROL_DIRECTOR = "Director";`

**features/consolidado-docente/services/compromisos-consolidado.service.ts**
- 22: `ROL_DIRECTOR,`
- 69: `if (actor.role !== "Director" && actor.role !== "Administrador") {`
- 83: `if (actor.role !== "Docente") return;`
- 165: `actor.role === "Docente"`
- 258: `if (actor.role !== "Docente") {`
- 292: `: await this.repository.usuariosConRol([ROL_DIRECTOR]);`

**features/consolidado-docente/services/consolidado/exigir-acceso.ts**
- 20: `if (actor.role !== "Director" && actor.role !== "Administrador") {`
- 26: `return ["Director", "Subdirector", "Administrador"].includes(actor.role);`

**features/consolidado-docente/services/consolidado/obtener-detalle.ts**
- 248: `if (actor.role !== "Docente") {`

**features/consolidado-docente/services/seguimiento-reportes.service.ts**
- 55: `if (!["Director", "Subdirector", "Administrador"].includes(actor.role)) {`

**features/credenciales/accesos.service.ts**
- 51: `esAdministrador: cuenta.roles.includes("Administrador"),`

**features/credenciales/constants/credenciales.constants.ts**
- 23: `export const ROLES_EMISION_CARNES = [`
- 31: `export const ROLES_ACCESOS = ["Administrador", "Soporte TI"] as const;`
- 33: `export const ROLES_REEMISION = ["Administrador", "Secretaria", "Soporte TI"] as const;`
- 36: `export const ROLES_CAMBIO_PIN = ["Soporte TI"] as const;`

**features/credenciales/repositories/credenciales.repository.ts**
- 122: `const tipoRol = estRows.length > 0 ? "Estudiante" : docRows.length > 0 ? "Docente" : "Personal";`
- 321: `tipoRol: "Estudiante",`
- 383: `tipoRol: "Docente",`

**features/credenciales/utils/acceso-credencial.util.ts**
- 14: `if (!esPropia && ![...ROLES_EMISION_CARNES, ...ROLES_REEMISION].includes(usuario.role as never)) {`

**features/credenciales/utils/carnet-pdf.util.ts**
- 141: `const isEstudiante = datos.tipoRol.toLowerCase() === "estudiante";`

**features/dashboard/dashboard.service.ts**
- 65: `if (rolCategoria === "admin") {`
- 75: `if (rolCategoria === "secretaria") {`
- 101: `if (rolCategoria === "docente") {`
- 118: `rolCategoria === "apoderado",`

**features/docentes/constants/docentes.constants.ts**
- 28: `ROL_NOT_FOUND: "No se encontró el rol Docente en el catálogo.",`
- 34: `export const ROL_DOCENTE_DEFAULT = "Docente";`

**features/docentes/docentes.service.ts**
- 196: `const rolDocente = await this.rolesRepository.findByName(ROL_DOCENTE_DEFAULT);`
- 198: `throw new NotFoundException(DOCENTE_MESSAGES.ROL_NOT_FOUND);`

**features/docentes/repositories/docentes/cesar.ts**
- 15: `const ROL_DOCENTE = "Docente";`
- 57: `WHERE crs.cargo_id = pc.cargo_id AND r.nombre = ${ROL_DOCENTE}`
- 78: `(!usuarioRow || (await retirarRolConservandoCuenta(tx, usuarioRow.id, ROL_DOCENTE, actorId)));`
- 172: `.where(eq(roles.nombre, ROL_DOCENTE))`

**features/estudiantes/constants/estudiantes.constants.ts**
- 14: `ROL_NOT_FOUND: "No se encontró el rol Estudiante en el catálogo.",`
- 20: `export const ROL_ESTUDIANTE_DEFAULT = "Estudiante";`

**features/estudiantes/estudiantes.service.ts**
- 242: `const rolEstudiante = await this.rolesRepository.findByName(ROL_ESTUDIANTE_DEFAULT);`
- 244: `throw new NotFoundException(ESTUDIANTE_MESSAGES.ROL_NOT_FOUND);`

**features/exportacion/constants/reportes-cola.constants.ts**
- 18: `export const ROLES_POR_TIPO_REPORTE: Record<TipoReporteCola, readonly string[]> = {`

**features/exportacion/services/reportes-cola.service.ts**
- 22: `ROLES_POR_TIPO_REPORTE,`
- 201: `if (job.data?.usuario?.id !== user.id && user.role !== "Administrador") {`
- 216: `if (job.data?.usuario?.id !== user.id && user.role !== "Administrador") {`
- 255: `if (job.data?.usuario?.id !== user.id && user.role !== "Administrador") {`
- 292: `const permitidos = ROLES_POR_TIPO_REPORTE[tipo] ?? [];`

**features/horarios/services/horarios-consulta.service.ts**
- 118: `if (rol === "estudiante") {`
- 126: `} else if (rol === "apoderado") {`

**features/importacion/services/apoderados-import.service.ts**
- 127: `tipoRol: "Apoderado",`

**features/importacion/services/docentes-import.service.ts**
- 134: `tipoRol: "Docente",`

**features/importacion/services/estudiantes-import.service.ts**
- 132: `tipoRol: "Estudiante",`

**features/importacion/utils/excel-lector.util.ts**
- 39: `if (limpio.includes("siagie") && limpio.includes("estudiante")) return "codigoSiagieEstudiante";`
- 41: `if (limpio.includes("docente") && (limpio.includes("codigo") || limpio.includes("cod"))) {`
- 44: `if (limpio.includes("estudiante") && (limpio.includes("codigo") || limpio.includes("cod"))) {`

**features/importacion/utils/fila-parser.util.ts**
- 112: `tipoRol: "Estudiante" | "Docente" | "Apoderado";`

**features/indicadores/constants/indicadores.constants.ts**
- 94: `ROL_NO_AUTORIZADO:`

**features/indicadores/services/medicion.service.ts**
- 68: `if (!["director", "admin", "administrador"].includes(rolNormalizado)) {`
- 69: `throw new ForbiddenException(MENSAJES_INDICADORES.ROL_NO_AUTORIZADO);`
- 168: `if (!["director", "admin", "administrador"].includes(rolNormalizado)) {`
- 169: `throw new ForbiddenException(MENSAJES_INDICADORES.ROL_NO_AUTORIZADO);`

**features/indicadores/services/pretest.service.ts**
- 32: `rolNormalizado !== "director" &&`
- 33: `rolNormalizado !== "admin" &&`
- 34: `rolNormalizado !== "administrador"`
- 36: `throw new ForbiddenException(MENSAJES_INDICADORES.ROL_NO_AUTORIZADO);`

**features/libretas/constants/index.ts**
- 10: `ROLES_HISTORIAL,`
- 11: `ROLES_PROGRAMAN,`

**features/libretas/constants/libretas.constants.ts**
- 15: `export const ROLES_PROGRAMAN = ["director", "subdirector", "administrador"] as const;`
- 16: `export const ROLES_HISTORIAL = ["director", "subdirector", "administrador"] as const;`

**features/libretas/repositories/libretas/anio-de-trabajo.ts**
- 309: `} else if (["secretaria", "director", "subdirector"].includes(nombreNorm)) {`

**features/libretas/repositories/libretas/publicar.ts**
- 160: `const esApoderado = rol.toLowerCase() === "apoderado";`

**features/libretas/services/libretas/periodo-del-anio.ts**
- 54: `if (rol === "docente") return "mis_secciones";`
- 55: `if (["director", "subdirector", "secretaria", "administrador"].includes(rol)) return "colegio";`
- 60: `return ROLES_PROGRAMAN.includes(actor.role.toLowerCase() as (typeof ROLES_PROGRAMAN)[number]);`

**features/libretas/services/libretas/vista-previa.ts**
- 5: `ROLES_HISTORIAL,`
- 162: `if (actor.role.toLowerCase() !== "administrador") {`
- 179: `if (actor.role.toLowerCase() !== "administrador") {`
- 288: `if (!ROLES_HISTORIAL.includes(actor.role.toLowerCase() as (typeof ROLES_HISTORIAL)[number])) {`
- 321: `esAdministrador: actor.role.toLowerCase() === "administrador",`

**features/matriculas/repositories/matriculas/obtener-resumen-promocion-por-anio.ts**
- 117: `(await retirarRolConservandoCuenta(tx, cuenta.id, "Estudiante", actorId));`

**features/menus/menus.service.ts**
- 250: `const esAdmin = roleName === "Administrador";`

**features/observaciones-aula/constants/observaciones-aula.constants.ts**
- 44: `export const ROL_DIRECTOR = "Director";`
- 45: `export const ROL_ADMINISTRADOR = "Administrador";`
- 47: `export const ROLES_CORRIGEN = [ROL_DIRECTOR, ROL_ADMINISTRADOR] as const;`

**features/observaciones-aula/repositories/observaciones-base.repository.ts**
- 235: `sql'(${roles.nombre} = 'Administrador' OR ${menus.ruta} = ${ruta})',`

**features/observaciones-aula/services/observaciones-comun.service.ts**
- 13: `ROL_ADMINISTRADOR,`
- 50: `if (actor.role === ROL_ADMINISTRADOR) return;`

**features/observaciones-aula/services/observaciones-ejecucion.helper.ts**
- 5: `ROLES_CORRIGEN,`
- 25: `if (!(ROLES_CORRIGEN as readonly string[]).includes(actor.role)) {`

**features/observaciones-aula/services/observaciones-reporte.service.ts**
- 225: `if (actor.role === "Docente") {`

**features/personas/utils/persona-validator.util.ts**
- 40: `if (actorRole !== "Administrador") {`

**features/planificacion-sesiones/constants/planificacion-sesiones.constants.ts**
- 21: `export const ROL_ADMINISTRADOR = "Administrador";`

**features/roles/constants/roles.constants.ts**
- 1: `export const ROLES_DEL_SISTEMA = [`
- 12: `export type RolDelSistema = (typeof ROLES_DEL_SISTEMA)[number];`
- 15: `return (ROLES_DEL_SISTEMA as readonly string[]).includes(nombre);`

**features/roles/roles.service.ts**
- 162: `if (role.nombre === "Administrador") {`

**features/sesiones-clase/constants/sesiones-clase.constants.ts**
- 39: `export const VARIABLE_ROLES_CONTINGENCIA = "sesion.roles_firma_contingencia";`
- 47: `export const ROLES_REGISTRAN_SALIDA_REAL = ["Director", "Subdirector"] as const;`
- 78: `export const ROLES_ALERTA_SESION = ["Subdirector", "Director"] as const;`
- 92: `export const ROLES_APROBADOR_JUSTIFICACION = ["Subdirector"] as const;`

**features/sesiones-clase/services/sesiones-contexto.helper.ts**
- 81: `const valores = await this.repository.valoresVariables([VARIABLE_ROLES_CONTINGENCIA]);`
- 82: `return (valores.get(VARIABLE_ROLES_CONTINGENCIA) ?? "")`

**features/sesiones-clase/services/sesiones-justificaciones.service.ts**
- 21: `ROLES_APROBADOR_JUSTIFICACION,`
- 69: `...new Set(await this.repository.usuariosConRol(ROLES_APROBADOR_JUSTIFICACION)),`

**features/sesiones-clase/services/sesiones-panel.service.ts**
- 8: `ROLES_ALERTA_SESION,`
- 177: `const destinatarios = [...new Set(await this.repository.usuariosConRol(ROLES_ALERTA_SESION))];`

**features/users/constants/users.constants.ts**
- 11: `export type TipoFichaDeRol = "docente" | "estudiante" | "apoderado";`
- 14: `export const ROLES_CON_FICHA: ReadonlyMap<string, { tipo: TipoFichaDeRol; opcion: string }> =`
- 35: `ROL_REQUIERE_FICHA: (rol: string, opcion: string) =>`

**features/users/repositories/users.repository.ts**
- 146: `.where(and(eq(usuarios.id, userId), eq(roles.nombre, "Administrador")))`

**features/users/services/user-roles.service.ts**
- 36: `const ficha = rol ? ROLES_CON_FICHA.get(rol.nombre) : undefined;`
- 45: `USER_ROLE_MESSAGES.ROL_REQUIERE_FICHA(faltante.nombre, faltante.opcion),`
- 52: `const ficha = ROLES_CON_FICHA.get(rolNombre);`
- 190: `if (actorUser.id === id && target.rolNombre === "Administrador") {`

## 3. Web

**app/admin/dashboard/page.tsx**
- 151: `esAdministrador: rolActivo === "Administrador",`
- 237: `esApoderado={dashboardData.rolCategoria === "apoderado"}`

**components/common/section-route-tabs.tsx**
- 64: `const esAdmin = rolActivo === "Administrador";`

**components/layouts/sidebar/use-menu-secciones.ts**
- 14: `() => menuDelUsuario({ esAdministrador: rolActivo === "Administrador", menuRoutes }),`
- 25: `esAdministrador: rolActivo === "Administrador",`

**features/accesos/accesos-page.tsx**
- 19: `const esSoporte = sesion?.user.activeRoleName === "Soporte TI";`

**features/accesos/ficha-accesos.tsx**
- 79: `const puedePin = rol === "Soporte TI";`
- 80: `const puedeClave = rol === "Administrador" || !p.cuenta?.esAdministrador;`

**features/anio-escolar/hooks/use-anios-query.ts**
- 40: `return rol === "Administrador";`

**features/aula-virtual/aula-virtual-page.tsx**
- 114: `const esApoderado = aula?.rolEnAula === "apoderado";`

**features/aula-virtual/components/catalogo/cursos-filtros-bar.tsx**
- 72: `const esDirectivoOAdmin = ["Administrador", "Director", "Subdirector"].includes(rolNombre);`
- 73: `const esDocente = rolNombre === "Docente";`
- 74: `const esEstudiante = rolNombre === "Estudiante";`
- 75: `const esApoderado = rolNombre === "Apoderado";`

**features/aula-virtual/types/index.ts**
- 82: `rolEnAula?: "docente" | "estudiante" | "directivo" | "apoderado";`

**features/ausencias-docente/hooks/use-ausencias-permisos.ts**
- 12: `if (data?.user.activeRoleName === "Administrador") {`

**features/autorizaciones-bimestre/autorizaciones-bimestre-page.tsx**
- 66: `const esDirector = sesion?.user.activeRoleName === "Director";`

**features/biometrico/views/horas-sincronizacion-view.tsx**
- 27: `sesion?.user?.activeRoleName === "Administrador" || roles.includes("Administrador");`

**features/calendario/hooks/use-calendario-query.ts**
- 49: `if (rol === "Administrador") return true;`
- 56: `return rol.includes("admin");`

**features/carga-academica/consts/carga-academica.consts.ts**
- 2: `export const ROL_ADMINISTRADOR = "Administrador";`

**features/carga-academica/hooks/use-carga-academica.ts**
- 33: `if (rol === ROL_ADMINISTRADOR || rol.toLowerCase().includes("admin")) return true;`

**features/comunicados/comunicados-page.tsx**
- 37: `activeRole !== "estudiante" && activeRole !== "apoderado" && Boolean(activeRole);`

**features/conducta/conducta-page.tsx**
- 39: `activeRole !== "estudiante" && activeRole !== "apoderado" && Boolean(activeRole);`

**features/consolidado-docente/components/consolidados-vista.tsx**
- 42: `rolesUsuario.includes("Director") ||`
- 43: `rolesUsuario.includes("Administrador") ||`
- 44: `activeRole === "Director" ||`
- 45: `activeRole === "Administrador";`

**features/credenciales/components/modals/carnet-modal.tsx**
- 163: `carne.tipoRol.toLowerCase() === "estudiante"`
- 207: `{carne.tipoRol.toLowerCase() === "estudiante" ? "SIAGIE" : "Código"}:{" "}`

**features/horarios/hooks/use-horarios-permiso.ts**
- 14: `if (rol.includes("admin")) return true;`

**features/importacion/utils/excel-parser.ts**
- 35: `if (clean.includes("siagie") && clean.includes("estudiante")) return "codigoSiagieEstudiante";`
- 37: `if (clean.includes("docente") && (clean.includes("codigo") || clean.includes("cod")))`
- 39: `if (clean.includes("estudiante") && (clean.includes("codigo") || clean.includes("cod")))`

**features/indicadores/components/medicion/gestion-medicion-panel.tsx**
- 145: `{MENSAJES_INDICADORES.ROL_NO_AUTORIZADO} Dispone de acceso de consulta y exportación`

**features/indicadores/components/medicion/panel-medicion-periodo.tsx**
- 151: `<span>{MENSAJES_INDICADORES.ROL_NO_AUTORIZADO}</span>`

**features/indicadores/components/tablero/tablero-indicadores-vista.tsx**
- 130: `{MENSAJES_INDICADORES.ROL_NO_AUTORIZADO} Este panel es exclusivo para los roles de`

**features/indicadores/consts/mensajes.ts**
- 28: `ROL_NO_AUTORIZADO:`

**features/indicadores/hooks/use-indicadores-permisos.ts**
- 15: `if (activeRole === "Administrador" || roles.includes("Administrador")) {`
- 33: `activeRole === "Administrador" ||`
- 34: `activeRole === "Director" ||`
- 35: `roles.includes("Administrador") ||`
- 36: `roles.includes("Director")`
- 49: `if (activeRole === "Administrador" || roles.includes("Administrador")) {`

**features/kiosko/types/index.ts**
- 13: `export type RolPersona = "estudiante" | "docente" | "administrativo" | "personal";`

**features/marcaciones/hooks/index.ts**
- 85: `rol === "Administrador" || rol === "Director" || rol === "Subdirector" || rol === "Secretaria"`

**features/matriculas/matriculas-page.tsx**
- 20: `rol === "Administrador" ||`
- 21: `rol === "Secretaria" ||`
- 22: `rol.toLowerCase().includes("admin") ||`
- 23: `rol.toLowerCase().includes("secretaria");`

**features/mi-horario/consts/mi-horario.constants.ts**
- 18: `ROL_SIN_HORARIO_TITULO: "Este rol no tiene un horario propio",`
- 19: `ROL_SIN_HORARIO_DESCRIPCION:`

**features/mi-horario/hooks/use-mi-horario-query.ts**
- 82: `if (activeRoleName.includes("docente")) return "docente";`
- 83: `if (activeRoleName.includes("estudiante")) return "estudiante";`
- 84: `if (activeRoleName.includes("apoderado")) return "apoderado";`
- 89: `if (rol !== "estudiante" || !user) return undefined;`
- 93: `const queryMisEstudiantes = useMisEstudiantes(rol === "apoderado" && !isLoadingSession);`
- 104: `if (rol !== "apoderado") return undefined;`
- 110: `const queryDocente = useMiHorarioDocente(anioId, rol === "docente" && !isLoadingSession);`
- 114: `rol === "estudiante" && Boolean(estudianteId) && !isLoadingSession,`
- 119: `rol === "apoderado" && Boolean(estudianteIdApoderado) && !isLoadingSession,`
- 123: `if (rol === "docente" && queryDocente.data?.bloques) {`
- 128: `if (rol === "estudiante" && queryEstudiante.data?.bloques) {`
- 133: `if (rol === "apoderado" && queryHorarioApoderado.data?.bloques) {`
- 144: `(rol === "docente" && queryDocente.isLoading) ||`
- 145: `(rol === "estudiante" && queryEstudiante.isLoading) ||`
- 146: `(rol === "apoderado" &&`
- 151: `(rol === "docente" && queryDocente.isError) ||`
- 152: `(rol === "estudiante" && queryEstudiante.isError) ||`
- 153: `(rol === "apoderado" && (queryMisEstudiantes.isError || queryHorarioApoderado.isError));`
- 156: `rol === "docente"`
- 158: `: rol === "estudiante"`
- 160: `: rol === "apoderado"`
- 165: `(rol === "docente" && queryDocente.isFetching) ||`
- 166: `(rol === "estudiante" && queryEstudiante.isFetching) ||`
- 167: `(rol === "apoderado" && queryHorarioApoderado.isFetching);`
- 170: `if (rol === "docente") void queryDocente.refetch();`
- 171: `if (rol === "estudiante") void queryEstudiante.refetch();`
- 172: `if (rol === "apoderado") void queryHorarioApoderado.refetch();`
- 187: `estudianteObjetivoId: rol === "estudiante" ? estudianteId : estudianteIdApoderado,`

**features/mi-horario/mi-horario-page.tsx**
- 57: `rol === "docente"`
- 63: `enlace.download = rol === "docente" ? "mi-horario-docente.pdf" : "mi-horario.pdf";`
- 84: `if (rol === "docente") return TEXTOS_MI_HORARIO.DESCRIPCION_DOCENTE;`
- 85: `if (rol === "estudiante") return TEXTOS_MI_HORARIO.DESCRIPCION_ESTUDIANTE;`
- 86: `if (rol === "apoderado") return TEXTOS_MI_HORARIO.DESCRIPCION_APODERADO;`
- 102: `rol === "docente" || rol === "estudiante" || rol === "apoderado" ? (`
- 113: `(rol !== "docente" && !estudianteObjetivoId)`
- 150: `description={TEXTOS_MI_HORARIO.ROL_SIN_HORARIO_DESCRIPCION}`
- 155: `{rol === "apoderado" && !isLoading && misEstudiantes.length === 0 && (`
- 164: `{(rol === "docente" ||`
- 165: `rol === "estudiante" ||`
- 166: `(rol === "apoderado" && misEstudiantes.length > 0)) && (`
- 180: `{rol === "apoderado" && misEstudiantes.length > 1 && (`

**features/mi-horario/types/mi-horario.types.ts**
- 76: `export type RolHorarioActivo = "docente" | "estudiante" | "apoderado" | "otro";`

**features/observaciones-aula/consts/index.ts**
- 6: `export const ROL_ADMINISTRADOR = "Administrador";`
- 7: `export const ROL_DIRECTOR = "Director";`

**features/observaciones-aula/hooks/index.ts**
- 73: `esAdministrador: rol === ROL_ADMINISTRADOR,`
- 75: `puedeCorregir: rol === ROL_ADMINISTRADOR || rol === ROL_DIRECTOR,`

**features/personas/components/modals/edit-persona-modal.tsx**
- 24: `const isAdmin = userRole === "Administrador";`

**features/planificacion-sesiones/hooks/index.ts**
- 287: `return rol === "Docente";`

**features/reportes/hooks/use-reportes.ts**
- 36: `const esAdmin = rol.includes("admin");`
- 37: `const esDirectivo = esAdmin || rol.includes("director");`
- 38: `const esSecretaria = esAdmin || rol.includes("secretaria");`
- 39: `const esAuxiliar = rol.includes("auxiliar");`

**features/roles/components/permisos/permisos-por-rol.tsx**
- 123: `const esAdministrador = rol.nombre === "Administrador";`

**features/roles/pages/role-permissions-page.tsx**
- 104: `const isAdminRole = roleDetail.nombre === "Administrador";`

**features/secciones/hooks/use-secciones-query.ts**
- 41: `if (rol === "Administrador" || rol.toLowerCase().includes("admin")) return true;`

**features/sesiones/components/header-sesion-docente.tsx**
- 28: `const esDocente = session?.user.activeRoleName === "Docente";`

**features/sesiones/consts/index.ts**
- 20: `export const ROLES_REGISTRAN_SALIDA_REAL: readonly string[] = ["Director", "Subdirector"];`

**features/sesiones/hooks/index.ts**
- 30: `ROLES_REGISTRAN_SALIDA_REAL,`
- 73: `const habilitada = ROLES_REGISTRAN_SALIDA_REAL.includes(data?.user.activeRoleName ?? "");`
- 264: `if (data?.user.activeRoleName === "Administrador") return true;`

**features/sesiones/justificaciones-sesion-page.tsx**
- 33: `const ROLES_RESUELVEN = ["Subdirector", "Administrador"];`
- 38: `const puedeResolver = ROLES_RESUELVEN.includes(rolActivo);`

**features/sesiones/mis-sesiones-page.tsx**
- 75: `error && (esSinPermiso(error) || error.message?.toLowerCase().includes("docente"));`

**features/users/components/forms/create-user-form.tsx**
- 302: `{ROLES_CON_FICHA.includes(rol.nombre) && (`

**features/users/consts/users.consts.ts**
- 25: `export const ROLES_CON_FICHA: readonly string[] = ["Docente", "Estudiante", "Apoderado"];`

**features/users/views/table/columns/user-actions.tsx**
- 49: `["Administrador", "Soporte TI"].includes(rolActivo) &&`

---

## Avance (2026-11-29)

- Hecho: 157 endpoints pasan a 56 permisos configurables (`permiso.*`, migración 0054); PIN, códigos, carnés y accesos también en servicio y pantalla. Quedan fijos, solo Administrador, los 3 endpoints que editan variables.
- Pendiente: las comprobaciones dentro de los servicios de los demás módulos y los botones de la web que comparan nombres de rol. En esos casos cambiar la variable puede no bastar.
- Pendiente: nueva versión de los RF afectados (RF-007: PIN solo Soporte TI; RF-005: selector de año).
