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
    get cerrar () {
        return cerrar;
    },
    get cerrarBimestre () {
        return cerrarBimestre;
    },
    get cerrarReaperturasVencidas () {
        return cerrarReaperturasVencidas;
    },
    get create () {
        return create;
    },
    get findAll () {
        return findAll;
    },
    get findById () {
        return findById;
    },
    get findEnCurso () {
        return findEnCurso;
    },
    get guardarBimestres () {
        return guardarBimestres;
    },
    get iniciar () {
        return iniciar;
    },
    get iniciarBimestre () {
        return iniciarBimestre;
    },
    get onModuleInit () {
        return onModuleInit;
    },
    get reabrir () {
        return reabrir;
    },
    get sesionesBloqueadasEn () {
        return sesionesBloqueadasEn;
    },
    get update () {
        return update;
    }
});
const _common = require("@nestjs/common");
const _constants = require("../../constants");
const _utils = require("../../utils");
const JOB_CERRAR_REAPERTURAS = "cerrar-reaperturas";
async function onModuleInit(deps) {
    if (!deps.cola) return;
    try {
        await deps.cola.upsertJobScheduler("cerrar-reaperturas-anio", {
            pattern: "5 0 * * *",
            tz: _constants.ZONA_HORARIA_COLEGIO
        }, {
            name: JOB_CERRAR_REAPERTURAS,
            data: {}
        });
        await deps.cola.upsertJobScheduler(_constants.JOB_AVISO_FIN_BIMESTRE, {
            pattern: _constants.CRON_AVISO_FIN_BIMESTRE,
            tz: _constants.ZONA_HORARIA_COLEGIO
        }, {
            name: _constants.JOB_AVISO_FIN_BIMESTRE,
            data: {}
        });
    } catch (error) {
        deps.logger.warn(`No se pudo programar las tareas del año escolar: ${error.message}`);
    }
}
async function findAll(deps, calls) {
    await calls.cerrarReaperturasVencidas();
    return deps.aniosRepository.findAll();
}
async function findEnCurso(calls) {
    await calls.cerrarReaperturasVencidas();
    const vigente = await calls.anioVigente();
    if (!vigente) {
        throw new _common.NotFoundException("No hay un año escolar en curso.");
    }
    return vigente;
}
async function findById(deps, id) {
    const anio = await deps.aniosRepository.findById(id);
    if (!anio) throw new _common.NotFoundException("Año escolar no encontrado.");
    return anio;
}
async function create(deps, calls, dto, actorId, ip) {
    calls.assertRangoAnio(dto.fechaInicio, dto.fechaFin);
    const existente = await deps.aniosRepository.findByAnio(dto.anio);
    if (existente) {
        throw new _common.ConflictException(_constants.MENSAJES.anioRepetido(dto.anio));
    }
    const bimestres = dto.bimestres ?? [];
    if (bimestres.length > 0) {
        calls.assertBimestres({
            fechaInicio: dto.fechaInicio,
            fechaFin: dto.fechaFin
        }, bimestres);
    }
    const creado = await deps.aniosRepository.create({
        anio: dto.anio,
        nombre: dto.nombre?.trim() || null,
        fechaInicio: dto.fechaInicio,
        fechaFin: dto.fechaFin,
        bimestres: bimestres.map((bimestre)=>({
                numero: bimestre.numero,
                nombre: (0, _utils.nombreBimestre)(bimestre.numero),
                fechaInicio: bimestre.fechaInicio,
                fechaFin: bimestre.fechaFin
            }))
    });
    await deps.auditService.log({
        usuarioId: actorId,
        accion: "crear",
        tabla: "anios_academicos",
        registroId: creado.id,
        valorNuevo: calls.resumen(creado),
        direccionIp: ip
    });
    return creado;
}
async function update(deps, calls, id, dto, actorId, ip) {
    const actual = await calls.requireAnio(id);
    calls.assertPlanificado(actual);
    const fechaInicio = dto.fechaInicio ?? actual.fechaInicio;
    const fechaFin = dto.fechaFin ?? actual.fechaFin;
    calls.assertRangoAnio(fechaInicio, fechaFin);
    if (actual.bimestres.length > 0) {
        calls.assertBimestres({
            fechaInicio,
            fechaFin
        }, actual.bimestres);
    }
    const actualizado = await deps.aniosRepository.update(id, {
        ...dto.nombre !== undefined ? {
            nombre: dto.nombre.trim() || null
        } : {},
        fechaInicio,
        fechaFin
    });
    await deps.auditService.log({
        usuarioId: actorId,
        accion: "actualizar",
        tabla: "anios_academicos",
        registroId: id,
        valorAnterior: calls.resumen(actual),
        valorNuevo: calls.resumen(actualizado),
        direccionIp: ip
    });
    return actualizado;
}
async function guardarBimestres(deps, calls, id, bimestres, actorId, ip) {
    const actual = await calls.requireAnio(id);
    calls.assertPlanificado(actual);
    calls.assertBimestres(actual, bimestres);
    const guardado = await deps.aniosRepository.guardarBimestres(id, bimestres.map((bimestre)=>({
            numero: bimestre.numero,
            nombre: (0, _utils.nombreBimestre)(bimestre.numero),
            fechaInicio: bimestre.fechaInicio,
            fechaFin: bimestre.fechaFin
        })));
    await deps.auditService.log({
        usuarioId: actorId,
        accion: "actualizar",
        tabla: "periodos_academicos",
        registroId: id,
        valorAnterior: {
            bimestres: actual.bimestres
        },
        valorNuevo: {
            bimestres: guardado.bimestres
        },
        direccionIp: ip
    });
    return guardado;
}
async function iniciar(deps, calls, id, actorId, ip) {
    const actual = await calls.requireAnio(id);
    if (actual.estado !== "planificado") {
        throw new _common.BadRequestException("Solo se puede iniciar un año escolar planificado.");
    }
    if (actual.bimestres.length !== 4) {
        throw new _common.BadRequestException(_constants.MENSAJES.bimestresIncompletos);
    }
    calls.assertBimestres(actual, actual.bimestres);
    const enCurso = await deps.aniosRepository.findEnCurso();
    if (enCurso && enCurso.id !== id) {
        throw new _common.ConflictException(_constants.MENSAJES.otroAnioEnCurso);
    }
    const iniciado = await deps.aniosRepository.cambiarEstadoAnio(id, "en_curso");
    await calls.auditarEstado("anios_academicos", id, actual.estado, iniciado.estado, actorId, ip);
    return iniciado;
}
async function cerrar(deps, calls, id, actorId, ip) {
    const actual = await calls.requireAnio(id);
    if (actual.estado !== "en_curso" && actual.estado !== "reabierto") {
        throw new _common.BadRequestException("No se puede cerrar un año que no está en curso.");
    }
    const abiertos = actual.bimestres.filter((bimestre)=>bimestre.estado !== "cerrado");
    if (actual.bimestres.length !== 4 || abiertos.length > 0) {
        throw new _common.BadRequestException(_constants.MENSAJES.anioConBimestresAbiertos);
    }
    const { anio: cerrado, matriculasCulminadas, autorizacionesRetiradas } = await deps.aniosRepository.cerrarAnioConCierreCompleto(id, actual.motivoReapertura, actorId);
    await deps.auditService.log({
        usuarioId: actorId,
        accion: "actualizar",
        tabla: "anios_academicos",
        registroId: id,
        valorAnterior: {
            estado: actual.estado
        },
        valorNuevo: {
            estado: cerrado.estado,
            matriculasCulminadas,
            autorizacionesRetiradas
        },
        direccionIp: ip
    });
    return cerrado;
}
async function reabrir(deps, calls, id, dto, actorId, ip) {
    const motivo = dto.motivo?.trim() ?? "";
    if (!motivo || !dto.fechaLimite || !(0, _utils.esFechaIso)(dto.fechaLimite)) {
        throw new _common.BadRequestException(_constants.MENSAJES.reaperturaIncompleta);
    }
    const actual = await calls.requireAnio(id);
    if (actual.estado !== "cerrado") {
        throw new _common.BadRequestException("Solo se puede reabrir un año escolar cerrado.");
    }
    const reabierto = await deps.aniosRepository.cambiarEstadoAnio(id, "reabierto", {
        motivo,
        hasta: `${dto.fechaLimite} 23:59:59`
    });
    await deps.auditService.log({
        usuarioId: actorId,
        accion: "actualizar",
        tabla: "anios_academicos",
        registroId: id,
        valorAnterior: {
            estado: actual.estado
        },
        valorNuevo: {
            estado: reabierto.estado,
            motivoReapertura: motivo,
            reabiertoHasta: reabierto.reabiertoHasta
        },
        direccionIp: ip
    });
    return reabierto;
}
async function iniciarBimestre(deps, calls, anioId, bimestreId, actorId, ip) {
    const anio = await calls.requireAnio(anioId);
    if (anio.estado !== "en_curso" && anio.estado !== "reabierto") {
        throw new _common.BadRequestException("Inicie el año escolar antes de iniciar un bimestre.");
    }
    const bimestre = anio.bimestres.find((item)=>item.id === bimestreId);
    if (!bimestre) throw new _common.NotFoundException("Bimestre no encontrado.");
    if (bimestre.estado !== "planificado") {
        throw new _common.BadRequestException("Solo se puede iniciar un bimestre planificado.");
    }
    const anterior = anio.bimestres.find((item)=>item.numero === bimestre.numero - 1);
    if (anterior && anterior.estado !== "cerrado") {
        throw new _common.BadRequestException(_constants.MENSAJES.bimestreFueraDeOrden);
    }
    const otroEnCurso = await deps.aniosRepository.hayOtroBimestreEnCurso(anioId, bimestreId);
    if (otroEnCurso) {
        throw new _common.BadRequestException(_constants.MENSAJES.bimestreFueraDeOrden);
    }
    const iniciado = await deps.aniosRepository.cambiarEstadoBimestre(bimestreId, "en_curso");
    await calls.auditarEstado("periodos_academicos", bimestreId, bimestre.estado, iniciado.estado, actorId, ip);
    return iniciado;
}
async function cerrarBimestre(deps, calls, anioId, bimestreId, actorId, ip) {
    const anio = await calls.requireAnio(anioId);
    const bimestre = anio.bimestres.find((item)=>item.id === bimestreId);
    if (!bimestre) throw new _common.NotFoundException("Bimestre no encontrado.");
    if (bimestre.estado !== "en_curso") {
        throw new _common.BadRequestException("Solo se puede cerrar un bimestre en curso.");
    }
    const cerrado = await deps.aniosRepository.cambiarEstadoBimestre(bimestreId, "cerrado");
    await calls.auditarEstado("periodos_academicos", bimestreId, bimestre.estado, cerrado.estado, actorId, ip);
    return cerrado;
}
async function sesionesBloqueadasEn(deps, fecha) {
    return deps.aniosRepository.bimestreCerradoEn(fecha);
}
async function cerrarReaperturasVencidas(deps, hoy) {
    const vencidos = await deps.aniosRepository.cerrarReaperturasVencidas(hoy);
    for (const anio of vencidos){
        await deps.auditService.log({
            usuarioId: null,
            accion: "actualizar",
            tabla: "anios_academicos",
            registroId: anio.id,
            valorAnterior: {
                estado: "reabierto"
            },
            valorNuevo: {
                estado: "cerrado",
                vencidoEl: hoy
            }
        });
    }
    return vencidos.length;
}

//# sourceMappingURL=on-module-init.js.map