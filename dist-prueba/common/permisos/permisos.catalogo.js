// Quién puede cada acción. El valor vigente sale de la variable del sistema con el mismo código;
// aquí queda el valor inicial. Cambiar un permiso no requiere tocar el código.
"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CATALOGO_PERMISOS", {
    enumerable: true,
    get: function() {
        return CATALOGO_PERMISOS;
    }
});
const CATALOGO_PERMISOS = {
    "permiso.anio_escolar.administrar": {
        descripcion: "Administrar años académicos y bimestres",
        roles: [
            "Administrador"
        ]
    },
    "permiso.apoderados.consultar": {
        descripcion: "Consultar el padrón de apoderados",
        roles: [
            "Administrador",
            "Director",
            "Subdirector",
            "Secretaria"
        ]
    },
    "permiso.apoderados.mis_estudiantes": {
        descripcion: "Ver los estudiantes propios (apoderado)",
        roles: [
            "Apoderado"
        ]
    },
    "permiso.apoderados.de_estudiante": {
        descripcion: "Ver los apoderados de un estudiante",
        roles: [
            "Administrador",
            "Director",
            "Subdirector",
            "Secretaria",
            "Docente"
        ]
    },
    "permiso.apoderados.editar": {
        descripcion: "Registrar, editar y vincular apoderados",
        roles: [
            "Administrador",
            "Secretaria"
        ]
    },
    "permiso.apoderados.eliminar": {
        descripcion: "Eliminar fichas de apoderado",
        roles: [
            "Administrador"
        ]
    },
    "permiso.auditoria.consultar": {
        descripcion: "Consultar la bitácora de auditoría",
        roles: [
            "Administrador"
        ]
    },
    "permiso.usuarios.simular": {
        descripcion: "Entrar al sistema como otro usuario",
        roles: [
            "Administrador",
            "Soporte TI"
        ]
    },
    "permiso.biometrico.codigos": {
        descripcion: "Asignar o quitar el código biométrico",
        roles: [
            "Administrador",
            "Soporte TI",
            "Secretaria"
        ]
    },
    "permiso.biometrico.consultar": {
        descripcion: "Ver programación y sincronizaciones del reloj",
        roles: [
            "Administrador",
            "Soporte TI"
        ]
    },
    "permiso.biometrico.equipos": {
        descripcion: "Aprobar, rechazar y revocar los equipos del programa del reloj",
        roles: [
            "Administrador",
            "Soporte TI"
        ]
    },
    "permiso.biometrico.marcas": {
        descripcion: "Ver, reprocesar y descartar las marcas rechazadas del reloj",
        roles: [
            "Administrador",
            "Soporte TI",
            "Secretaria"
        ]
    },
    "permiso.biometrico.usuarios": {
        descripcion: "Ver los usuarios del reloj y cruzarlos con las personas",
        roles: [
            "Administrador",
            "Soporte TI",
            "Secretaria"
        ]
    },
    "permiso.biometrico.programar": {
        descripcion: "Programar la sincronización del reloj",
        roles: [
            "Administrador"
        ]
    },
    "permiso.cargos.administrar": {
        descripcion: "Administrar cargos",
        roles: [
            "Administrador"
        ]
    },
    "permiso.bimestre.autorizar": {
        descripcion: "Autorizar cambios en un bimestre cerrado",
        roles: [
            "Director"
        ]
    },
    "permiso.accesos.consultar": {
        descripcion: "Ver los accesos de una persona",
        roles: [
            "Administrador",
            "Soporte TI"
        ]
    },
    "permiso.codigos_personal.administrar": {
        descripcion: "Generar y cambiar códigos del personal",
        roles: [
            "Soporte TI"
        ]
    },
    "permiso.carnes.reemitir": {
        descripcion: "Reemitir carnés",
        roles: [
            "Administrador",
            "Secretaria",
            "Soporte TI"
        ]
    },
    "permiso.pin.cambiar": {
        descripcion: "Restablecer y desbloquear el PIN de marcación",
        roles: [
            "Soporte TI"
        ]
    },
    "permiso.carnes.imprimir": {
        descripcion: "Imprimir carnés por sección y de docentes",
        roles: [
            "Administrador",
            "Secretaria",
            "Director",
            "Subdirector"
        ]
    },
    "permiso.cursos.consultar": {
        descripcion: "Consultar cursos",
        roles: [
            "Administrador",
            "Director",
            "Coordinador",
            "Subdirector",
            "Secretaria",
            "Docente"
        ]
    },
    "permiso.cursos.administrar": {
        descripcion: "Administrar cursos",
        roles: [
            "Administrador"
        ]
    },
    "permiso.docentes.consultar": {
        descripcion: "Consultar la plana docente",
        roles: [
            "Administrador",
            "Director",
            "Subdirector",
            "Secretaria"
        ]
    },
    "permiso.docentes.administrar": {
        descripcion: "Registrar, editar y cesar docentes",
        roles: [
            "Administrador"
        ]
    },
    "permiso.equipos_acceso.administrar": {
        descripcion: "Autorizar equipos de acceso",
        roles: [
            "Administrador",
            "Soporte TI"
        ]
    },
    "permiso.kioskos.administrar": {
        descripcion: "Administrar kioskos autorizados",
        roles: [
            "Administrador",
            "Soporte TI"
        ]
    },
    "permiso.kioskos.aprobar": {
        descripcion: "Aprobar solicitudes de kiosko",
        roles: [
            "Administrador",
            "Soporte TI"
        ]
    },
    "permiso.estudiantes.consultar": {
        descripcion: "Consultar el padrón de estudiantes",
        roles: [
            "Administrador",
            "Director",
            "Subdirector",
            "Secretaria"
        ]
    },
    "permiso.estudiantes.editar": {
        descripcion: "Registrar, editar y dar de baja estudiantes",
        roles: [
            "Administrador",
            "Secretaria"
        ]
    },
    "permiso.estudiantes.eliminar": {
        descripcion: "Eliminar fichas de estudiante",
        roles: [
            "Administrador"
        ]
    },
    "permiso.exportar.trabajos": {
        descripcion: "Gestionar exportaciones y asistencia por sección",
        roles: [
            "Administrador",
            "Secretaria",
            "Director",
            "Subdirector",
            "Auxiliar",
            "Docente"
        ]
    },
    "permiso.exportar.padrones": {
        descripcion: "Exportar padrones de personas",
        roles: [
            "Administrador",
            "Secretaria"
        ]
    },
    "permiso.exportar.usuarios": {
        descripcion: "Exportar usuarios",
        roles: [
            "Administrador"
        ]
    },
    "permiso.exportar.matriculas": {
        descripcion: "Exportar matrículas y horarios",
        roles: [
            "Administrador",
            "Secretaria",
            "Director",
            "Subdirector"
        ]
    },
    "permiso.exportar.asistencia": {
        descripcion: "Exportar marcaciones y asistencia del personal",
        roles: [
            "Administrador",
            "Secretaria",
            "Director",
            "Subdirector",
            "Auxiliar"
        ]
    },
    "permiso.exportar.libretas": {
        descripcion: "Exportar libretas",
        roles: [
            "Administrador",
            "Secretaria",
            "Director",
            "Subdirector",
            "Docente"
        ]
    },
    "permiso.grados.consultar": {
        descripcion: "Consultar grados",
        roles: [
            "Administrador",
            "Director",
            "Coordinador",
            "Subdirector",
            "Secretaria",
            "Docente"
        ]
    },
    "permiso.grados.administrar": {
        descripcion: "Editar grados",
        roles: [
            "Administrador"
        ]
    },
    "permiso.importar.datos": {
        descripcion: "Importar datos y fotos",
        roles: [
            "Administrador",
            "Secretaria"
        ]
    },
    "permiso.institucion.consultar": {
        descripcion: "Ver los datos institucionales",
        roles: [
            "Administrador",
            "Soporte TI",
            "Director"
        ]
    },
    "permiso.institucion.editar": {
        descripcion: "Editar los datos institucionales",
        roles: [
            "Administrador"
        ]
    },
    "permiso.matriculas.listar": {
        descripcion: "Listar matrículas",
        roles: [
            "Administrador",
            "Secretaria",
            "Director",
            "Subdirector",
            "Docente"
        ]
    },
    "permiso.matriculas.administrar": {
        descripcion: "Matricular, trasladar, retirar y promover",
        roles: [
            "Administrador",
            "Secretaria"
        ]
    },
    "permiso.matriculas.constancia": {
        descripcion: "Ver el detalle y la constancia de matrícula",
        roles: [
            "Administrador",
            "Secretaria",
            "Director",
            "Subdirector"
        ]
    },
    "permiso.menus.administrar": {
        descripcion: "Administrar módulos y menús",
        roles: [
            "Administrador"
        ]
    },
    "permiso.observaciones.instrumentos": {
        descripcion: "Administrar instrumentos de observación",
        roles: [
            "Administrador"
        ]
    },
    "permiso.personas.administrar": {
        descripcion: "Administrar el padrón de personas",
        roles: [
            "Administrador",
            "Secretaria"
        ]
    },
    "permiso.plan_estudios.consultar": {
        descripcion: "Consultar el plan de estudios",
        roles: [
            "Administrador",
            "Director",
            "Coordinador",
            "Subdirector",
            "Secretaria",
            "Docente"
        ]
    },
    "permiso.plan_estudios.administrar": {
        descripcion: "Editar el plan de estudios",
        roles: [
            "Administrador"
        ]
    },
    "permiso.roles.administrar": {
        descripcion: "Administrar roles y sus menús",
        roles: [
            "Administrador"
        ]
    },
    "permiso.sesiones.salida_real": {
        descripcion: "Registrar la salida real de una sesión",
        roles: [
            "Director",
            "Subdirector"
        ]
    },
    "permiso.sesiones.resolver_justificacion": {
        descripcion: "Aprobar o rechazar justificaciones de sesión",
        roles: [
            "Subdirector",
            "Administrador"
        ]
    },
    "permiso.sesiones.firmar": {
        descripcion: "Firmar las sesiones propias (docente)",
        roles: [
            "Docente"
        ]
    },
    "permiso.turnos.consultar": {
        descripcion: "Consultar turnos",
        roles: [
            "Administrador",
            "Director"
        ]
    },
    "permiso.turnos.administrar": {
        descripcion: "Administrar turnos",
        roles: [
            "Administrador"
        ]
    },
    "permiso.usuarios.administrar": {
        descripcion: "Administrar cuentas de usuario",
        roles: [
            "Administrador"
        ]
    },
    "permiso.usuarios.restablecer_clave": {
        descripcion: "Restablecer contraseñas",
        roles: [
            "Administrador",
            "Soporte TI"
        ]
    },
    "permiso.variables.consultar": {
        descripcion: "Consultar las variables del sistema",
        roles: [
            "Administrador",
            "Director",
            "Soporte TI"
        ]
    }
};

//# sourceMappingURL=permisos.catalogo.js.map