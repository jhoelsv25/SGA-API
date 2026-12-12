"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: Object.getOwnPropertyDescriptor(all, name).get
    });
}
_export(exports, {
    get anioVigente () {
        return anioVigente;
    },
    get assertBimestres () {
        return assertBimestres;
    },
    get assertPlanificado () {
        return assertPlanificado;
    },
    get assertRangoAnio () {
        return assertRangoAnio;
    },
    get auditarEstado () {
        return auditarEstado;
    },
    get requireAnio () {
        return requireAnio;
    },
    get resumen () {
        return resumen;
    },
    get verificarYNotificarFinBimestre () {
        return verificarYNotificarFinBimestre;
    }
});
const _common = require("@nestjs/common");
const _dayjs = /*#__PURE__*/ _interop_require_default(require("dayjs"));
const _constants = require("../../constants");
const _utils = require("../../utils");
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
async function verificarYNotificarFinBimestre(deps, calls, hoy) {
    if (!deps.notificacionesService) {
        return {
            docentesNotificados: 0,
            directivosNotificados: 0
        };
    }
    const anio = await calls.anioVigente();
    if (!anio || anio.estado !== "en_curso") {
        return {
            docentesNotificados: 0,
            directivosNotificados: 0
        };
    }
    // Fin del año: el día de la fecha fin y cada 7 días mientras el año siga sin cerrarse
    const finAnioStr = anio.fechaFin.slice(0, 10);
    const diasDeAtraso = (0, _dayjs.default)(hoy).diff((0, _dayjs.default)(finAnioStr), "day");
    const diasParaFinAnio = -diasDeAtraso;
    const siguienteAnio = anio.anio + 1;
    const tocaAvisoFinAnio = diasDeAtraso >= 0 && diasDeAtraso % 7 === 0;
    const tocaAvisoSiguienteAnio = _constants.DIAS_AVISO_ANIO_SIGUIENTE.includes(diasParaFinAnio);
    let directivosAnio = 0;
    if (tocaAvisoFinAnio || tocaAvisoSiguienteAnio) {
        const faltaSiguienteAnio = !await deps.aniosRepository.findByAnio(siguienteAnio);
        const avisos = [];
        if (tocaAvisoFinAnio) {
            const bimestresAbiertos = anio.bimestres.filter((b)=>b.estado !== "cerrado").length;
            avisos.push({
                titulo: `Año escolar ${anio.anio} cumplió su fecha de término`,
                mensaje: bimestresAbiertos === 0 ? `El año escolar ${anio.anio} terminó el ${finAnioStr} y sus 4 bimestres están cerrados. Ya puede cerrar el año desde el módulo de Año Escolar.` : `El año escolar ${anio.anio} terminó el ${finAnioStr} y aún tiene ${bimestresAbiertos} bimestre(s) sin cerrar. Ciérrelos para poder cerrar el año.`
            });
        }
        if (faltaSiguienteAnio) {
            avisos.push({
                titulo: `Falta crear el año escolar ${siguienteAnio}`,
                mensaje: diasParaFinAnio >= 0 ? `El año escolar ${anio.anio} termina el ${finAnioStr} y todavía no existe el año ${siguienteAnio}. Créelo con sus 4 bimestres para poder matricular a los estudiantes.` : `El año escolar ${anio.anio} ya terminó y todavía no existe el año ${siguienteAnio}. Créelo con sus 4 bimestres para poder matricular a los estudiantes.`
            });
        }
        if (avisos.length > 0) {
            const directivosUsuarios = await deps.aniosRepository.findDirectivosUsuarios();
            for (const aviso of avisos){
                for (const usuarioId of directivosUsuarios){
                    await deps.notificacionesService.enviar({
                        usuarioId,
                        titulo: aviso.titulo,
                        mensaje: aviso.mensaje,
                        tipo: "alerta",
                        enlaceUrl: "/admin/anio-escolar",
                        canales: [
                            "in_app",
                            "push"
                        ]
                    });
                    directivosAnio++;
                }
            }
        }
    }
    const bimestreEnCurso = anio.bimestres.find((b)=>b.estado === "en_curso");
    if (!bimestreEnCurso) {
        return {
            docentesNotificados: 0,
            directivosNotificados: directivosAnio
        };
    }
    const fechaFinStr = bimestreEnCurso.fechaFin.slice(0, 10);
    const diasRestantes = (0, _dayjs.default)(fechaFinStr).diff((0, _dayjs.default)(hoy), "day");
    let docentesNotificados = 0;
    let directivosNotificados = directivosAnio;
    // Caso 1: Faltan 5 días o 2 días -> Notificación preventiva a docentes
    if (diasRestantes === 5 || diasRestantes === 2) {
        const docentesUsuarios = await deps.aniosRepository.findDocentesUsuariosConCarga(anio.id);
        const esUrgente = diasRestantes === 2;
        const titulo = esUrgente ? `¡Atención! Faltan 48 horas para el cierre del Bimestre ${bimestreEnCurso.nombre}` : `Aviso preventivo: Cierre del Bimestre ${bimestreEnCurso.nombre} en ${diasRestantes} días`;
        const mensaje = `El Bimestre ${bimestreEnCurso.nombre} finaliza el ${fechaFinStr}. Recuerde registrar la asistencia de sus sesiones de clase, calificar las tareas y verificar sus materiales antes del cierre formal del periodo.`;
        for (const usuarioId of docentesUsuarios){
            await deps.notificacionesService.enviar({
                usuarioId,
                titulo,
                mensaje,
                tipo: esUrgente ? "alerta" : "recordatorio",
                enlaceUrl: "/admin/aula-virtual",
                canales: [
                    "in_app",
                    "push"
                ]
            });
            docentesNotificados++;
        }
    }
    // Caso 2: El día de la fecha de término -> Alerta a Directivos
    if (diasRestantes === 0) {
        const directivosUsuarios = await deps.aniosRepository.findDirectivosUsuarios();
        const titulo = `Bimestre ${bimestreEnCurso.nombre} culminado según calendario`;
        const mensaje = `El Bimestre ${bimestreEnCurso.nombre} ha cumplido su fecha programada (${fechaFinStr}). Puede revisar el consolidado docente y proceder con el cierre del periodo escolar desde el módulo de Año Escolar.`;
        for (const usuarioId of directivosUsuarios){
            await deps.notificacionesService.enviar({
                usuarioId,
                titulo,
                mensaje,
                tipo: "alerta",
                enlaceUrl: "/admin/anio-escolar",
                canales: [
                    "in_app",
                    "push"
                ]
            });
            directivosNotificados++;
        }
    }
    return {
        docentesNotificados,
        directivosNotificados
    };
}
async function anioVigente(deps) {
    return await deps.aniosRepository.findEnCurso() ?? await deps.aniosRepository.findReabierto();
}
async function requireAnio(deps, id) {
    const anio = await deps.aniosRepository.findById(id);
    if (!anio) throw new _common.NotFoundException("Año escolar no encontrado.");
    return anio;
}
function assertPlanificado(anio) {
    if (anio.estado !== "planificado") {
        throw new _common.BadRequestException("Solo se pueden modificar las fechas de un año planificado.");
    }
}
function assertRangoAnio(inicio, fin) {
    if (!(0, _utils.esFechaIso)(inicio) || !(0, _utils.esFechaIso)(fin)) {
        throw new _common.BadRequestException("Indique una fecha válida (AAAA-MM-DD).");
    }
    const mensaje = (0, _utils.mensajeSiRangoInvalido)(inicio, fin, false);
    if (mensaje) throw new _common.BadRequestException(mensaje);
}
function assertBimestres(anio, bimestres) {
    for (const bimestre of bimestres){
        if (!(0, _utils.esFechaIso)(bimestre.fechaInicio) || !(0, _utils.esFechaIso)(bimestre.fechaFin)) {
            throw new _common.BadRequestException("Indique una fecha válida (AAAA-MM-DD).");
        }
    }
    const mensaje = (0, _utils.validarBimestres)(anio, bimestres);
    if (mensaje) throw new _common.BadRequestException(mensaje);
}
function resumen(anio) {
    return {
        anio: anio.anio,
        nombre: anio.nombre,
        fechaInicio: anio.fechaInicio,
        fechaFin: anio.fechaFin,
        estado: anio.estado,
        bimestres: anio.bimestres.map((bimestre)=>({
                numero: bimestre.numero,
                fechaInicio: bimestre.fechaInicio,
                fechaFin: bimestre.fechaFin,
                estado: bimestre.estado
            }))
    };
}
async function auditarEstado(deps, tabla, registroId, anterior, nuevo, actorId, ip) {
    await deps.auditService.log({
        usuarioId: actorId,
        accion: "actualizar",
        tabla,
        registroId,
        valorAnterior: {
            estado: anterior
        },
        valorNuevo: {
            estado: nuevo
        },
        direccionIp: ip
    });
}

//# sourceMappingURL=verificar-fin-bimestre.js.map