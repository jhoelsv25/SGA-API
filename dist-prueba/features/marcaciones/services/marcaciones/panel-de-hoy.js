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
    get auditarReemplazo () {
        return auditarReemplazo;
    },
    get auditarReetiquetado () {
        return auditarReetiquetado;
    },
    get dejarRastroDeIgnorada () {
        return dejarRastroDeIgnorada;
    },
    get despacharAlertaTardanza () {
        return despacharAlertaTardanza;
    },
    get esDiaConClases () {
        return esDiaConClases;
    },
    get esDiaDeAsistencia () {
        return esDiaDeAsistencia;
    },
    get exigirMatriculaSiEstudiante () {
        return exigirMatriculaSiEstudiante;
    },
    get exigirOrdenDelDia () {
        return exigirOrdenDelDia;
    },
    get exigirTurno () {
        return exigirTurno;
    },
    get guardarMarca () {
        return guardarMarca;
    },
    get mensajeDeResultado () {
        return mensajeDeResultado;
    },
    get minutosEntreVias () {
        return minutosEntreVias;
    },
    get panelDeHoy () {
        return panelDeHoy;
    },
    get reetiquetarEntradaComoSalida () {
        return reetiquetarEntradaComoSalida;
    },
    get reporte () {
        return reporte;
    },
    get respuestaIgnorada () {
        return respuestaIgnorada;
    },
    get respuestaYaMarco () {
        return respuestaYaMarco;
    },
    get segundosDobleLectura () {
        return segundosDobleLectura;
    },
    get turnoDePersona () {
        return turnoDePersona;
    }
});
const _common = require("@nestjs/common");
const _constants = require("../../constants");
const _utils = require("../../utils");
async function panelDeHoy(deps, calls) {
    const { fecha } = (0, _utils.ahoraEnColegio)();
    const anio = await deps.aniosService.anioVigente();
    const turnoEstudiantes = await deps.turnosRepository.findByAplicaA("estudiantes");
    const diaConClases = turnoEstudiantes ? await calls.esDiaConClases(fecha, turnoEstudiantes) : false;
    const grupos = await deps.repository.panelDelDia(fecha, anio?.id ?? null);
    return {
        fecha,
        diaConClases,
        ...grupos
    };
}
async function reporte(deps, query) {
    if (query.hasta < query.desde) {
        throw new _common.BadRequestException("La fecha de fin debe ser posterior al inicio.");
    }
    const limite = Math.min(query.limit ?? _constants.LIMITE_REPORTE_POR_DEFECTO, _constants.LIMITE_REPORTE_MAXIMO);
    return deps.repository.reporte(query, limite);
}
async function exigirMatriculaSiEstudiante(deps, persona) {
    if (persona.tipoPersona !== "estudiantes" || !persona.estudianteId) return;
    const anio = await deps.aniosService.anioVigente();
    const matriculado = anio ? await deps.repository.tieneMatriculaVigente(persona.estudianteId, anio.id) : false;
    if (!matriculado) {
        throw new _common.ForbiddenException(_constants.MENSAJES_MARCACION.SIN_MATRICULA);
    }
}
function exigirOrdenDelDia(tipo, fechaHora, previas) {
    const otra = previas.find((m)=>m.tipo !== tipo);
    if (!otra) return;
    if (tipo === "salida" && fechaHora <= otra.fechaHora) {
        throw new _common.BadRequestException(_constants.MENSAJES_MARCACION.SALIDA_ANTES_DE_ENTRADA);
    }
    if (tipo === "entrada" && fechaHora >= otra.fechaHora) {
        throw new _common.BadRequestException(_constants.MENSAJES_MARCACION.ENTRADA_DESPUES_DE_SALIDA);
    }
}
async function guardarMarca(repositorio, nueva, reemplazada) {
    if (!reemplazada) return {
        marcacion: await repositorio.insertar(nueva)
    };
    const anterior = await repositorio.findById(reemplazada.id);
    const marcacion = await repositorio.reemplazar(reemplazada.id, nueva);
    return {
        marcacion,
        reemplazo: {
            marcacionId: reemplazada.id,
            valorAnterior: {
                fechaHora: reemplazada.fechaHora,
                origen: reemplazada.origen,
                resultado: anterior?.resultado,
                minutosTardanza: anterior?.minutosTardanza,
                justificada: anterior?.justificada,
                motivoJustificacion: anterior?.motivoJustificacion
            },
            valorNuevo: {
                fechaHora: nueva.fechaHora,
                origen: nueva.origen,
                resultado: nueva.resultado,
                minutosTardanza: nueva.minutosTardanza,
                motivo: nueva.tipo === "salida" ? "Marca más tarde: es la nueva salida." : "Marca más temprana: es la nueva entrada."
            }
        }
    };
}
async function auditarReemplazo(deps, cambio, autor) {
    await deps.auditService.log({
        usuarioId: autor?.actorId ?? null,
        accion: "actualizar",
        tabla: "marcaciones",
        registroId: cambio.marcacionId,
        valorAnterior: cambio.valorAnterior,
        valorNuevo: autor ? {
            ...cambio.valorNuevo,
            sustento: autor.sustento
        } : cambio.valorNuevo,
        direccionIp: autor?.ip
    });
}
async function turnoDePersona(deps, personaId, tipoPersona, fecha) {
    const general = await deps.turnosRepository.findByAplicaA(tipoPersona);
    if (!general || tipoPersona !== "docentes") return general;
    if (!await deps.variablesService.isActiva(_constants.VARIABLE_HORARIO_POR_CLASES.codigo, false)) {
        return general;
    }
    const clases = await deps.repository.clasesDeDocenteEnFecha(personaId, fecha);
    return (0, _utils.turnoSegunClases)(general, clases, fecha);
}
function exigirTurno(turno) {
    if (!turno) {
        throw new _common.BadRequestException(_constants.MENSAJES_MARCACION.SIN_TURNO);
    }
    return turno;
}
async function esDiaDeAsistencia(deps, calls, fecha, turno, tipoPersona) {
    if (tipoPersona === "estudiantes") return calls.esDiaConClases(fecha, turno);
    if (!(0, _utils.esDiaLaborable)(fecha, turno.diasLaborables)) return false;
    return !(await deps.calendarioService.fechasSinTrabajoPersonal([
        fecha
    ])).has(fecha);
}
async function esDiaConClases(deps, fecha, turno) {
    if (!(0, _utils.esDiaLaborable)(fecha, turno.diasLaborables)) return false;
    return !await deps.calendarioService.suspendeClasesEn(fecha);
}
async function segundosDobleLectura(deps) {
    const { codigo, porDefecto } = _constants.VARIABLE_SEGUNDOS_DOBLE_LECTURA;
    const valor = Number(await deps.variablesService.getValor(codigo, String(porDefecto)));
    return Number.isInteger(valor) && valor >= 0 ? valor : porDefecto;
}
async function minutosEntreVias(deps) {
    const valor = Number(await deps.variablesService.getValor(_constants.VARIABLE_MINUTOS_ENTRE_VIAS.codigo, String(_constants.VARIABLE_MINUTOS_ENTRE_VIAS.porDefecto)));
    return Number.isFinite(valor) && valor >= 0 ? valor : _constants.VARIABLE_MINUTOS_ENTRE_VIAS.porDefecto;
}
async function reetiquetarEntradaComoSalida(repositorio, entrada, turno, diaConClases) {
    const anterior = await repositorio.findById(entrada.id);
    const evaluacion = (0, _utils.evaluarMarcacion)("salida", turno, entrada.fechaHora.slice(11, 19), diaConClases);
    const nuevo = {
        tipo: "salida",
        resultado: evaluacion.resultado,
        minutosTardanza: evaluacion.minutosTardanza
    };
    await repositorio.reetiquetar(entrada.id, nuevo);
    return {
        marcacionId: entrada.id,
        valorAnterior: {
            tipo: "entrada",
            resultado: anterior?.resultado,
            minutosTardanza: anterior?.minutosTardanza,
            justificada: anterior?.justificada,
            motivoJustificacion: anterior?.motivoJustificacion
        },
        valorNuevo: {
            ...nuevo,
            justificada: false
        }
    };
}
async function auditarReetiquetado(deps, cambio, autor) {
    await deps.auditService.log({
        usuarioId: autor?.actorId ?? null,
        accion: "actualizar",
        tabla: "marcaciones",
        registroId: cambio.marcacionId,
        valorAnterior: cambio.valorAnterior,
        valorNuevo: {
            ...cambio.valorNuevo,
            motivo: "Llegó una marcación anterior: la entrada pasa a ser la salida.",
            ...autor ? {
                sustento: autor.sustento
            } : {}
        },
        direccionIp: autor?.ip
    });
}
async function dejarRastroDeIgnorada(deps, personaId, fechaHora, origen, decision) {
    // Las marcas que no cuentan también quedan guardadas, para poder revisarlas.
    if (decision.razon === "intermedia" || decision.razon === "salida_fija") {
        await deps.auditService.log({
            usuarioId: null,
            accion: "crear",
            tabla: decision.razon === "intermedia" ? "marcaciones_intermedias" : "marcaciones_posteriores_a_salida",
            valorNuevo: {
                personaId,
                fechaHora,
                origen
            }
        });
    }
    if (decision.razon !== "duplicada_entre_vias") return;
    await deps.auditService.log({
        usuarioId: null,
        accion: "crear",
        tabla: "marcaciones_duplicadas_entre_vias",
        valorNuevo: {
            personaId,
            fechaHora,
            origen,
            coincideCon: {
                marcacionId: decision.con.id,
                origen: decision.con.origen,
                tipo: decision.con.tipo,
                fechaHora: decision.con.fechaHora
            }
        }
    });
}
function respuestaIgnorada(calls, persona, previas, decision) {
    if (decision.razon === "duplicada_entre_vias") {
        return {
            registrada: false,
            mensaje: (0, _constants.mensajeYaMarcoReciente)((0, _utils.horaDeFechaHora)(decision.con.fechaHora)),
            nombreCompleto: persona.nombreCompleto,
            fotoUrl: persona.fotoUrl
        };
    }
    if (decision.razon === "intermedia") {
        return {
            registrada: false,
            mensaje: _constants.MENSAJES_MARCACION.MARCA_INTERMEDIA,
            nombreCompleto: persona.nombreCompleto,
            fotoUrl: persona.fotoUrl
        };
    }
    return calls.respuestaYaMarco(persona, previas);
}
function respuestaYaMarco(persona, previas) {
    const entrada = previas.find((m)=>m.tipo === "entrada");
    let mensaje = _constants.MENSAJES_MARCACION.YA_MARCO_ENTRADA_Y_SALIDA;
    if (!entrada) {
        mensaje = _constants.MENSAJES_MARCACION.YA_MARCO_SALIDA;
    } else if (persona.tipoPersona === "estudiantes") {
        mensaje = (0, _constants.mensajeYaMarcoEntrada)((0, _utils.horaDeFechaHora)(entrada.fechaHora));
    }
    return {
        registrada: false,
        mensaje,
        nombreCompleto: persona.nombreCompleto,
        fotoUrl: persona.fotoUrl
    };
}
function mensajeDeResultado(nombre, tipo, hora, resultado, minutos) {
    if (resultado === "fuera_de_turno") return _constants.MENSAJES_MARCACION.FUERA_DE_HORARIO;
    if (tipo === "salida") return (0, _constants.mensajeSalida)(nombre, hora);
    return resultado === "tardanza" ? (0, _constants.mensajeTardanza)(nombre, hora, minutos) : (0, _constants.mensajeEntrada)(nombre, hora);
}
async function despacharAlertaTardanza(deps, persona, minutosTardanza, horaMarcada) {
    if (!deps.notificacionesService) return;
    try {
        const apoderados = await deps.repository.findApoderadosDePersonaEstudiante(persona.personaId);
        for (const apo of apoderados){
            await deps.notificacionesService.enviar({
                usuarioId: apo.usuarioId,
                titulo: "Aviso de tardanza en ingreso",
                mensaje: `El estudiante ${persona.nombreCompleto} ingresó al colegio con ${minutosTardanza} minutos de tardanza a las ${horaMarcada}.`,
                tipo: "alerta",
                enlaceUrl: "/admin/mi-asistencia",
                canales: [
                    "in_app",
                    "push",
                    "email",
                    "webhook"
                ]
            });
        }
    } catch  {
    // Silenciar para no afectar la marcación en el kiosko
    }
}

//# sourceMappingURL=panel-de-hoy.js.map