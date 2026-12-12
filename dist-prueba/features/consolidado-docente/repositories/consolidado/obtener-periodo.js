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
    get listarDocentesConSesionesEnPeriodo () {
        return listarDocentesConSesionesEnPeriodo;
    },
    get obtenerConsolidadoPorId () {
        return obtenerConsolidadoPorId;
    },
    get obtenerConsolidadoVigenteDocente () {
        return obtenerConsolidadoVigenteDocente;
    },
    get obtenerConsolidadosVigentesPeriodo () {
        return obtenerConsolidadosVigentesPeriodo;
    },
    get obtenerPeriodo () {
        return obtenerPeriodo;
    }
});
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../../../core/database/schema");
const _utils = require("../../utils");
async function obtenerPeriodo(deps, periodoId) {
    const [periodo] = await deps.db.select({
        id: _schema.periodosAcademicos.id,
        nombre: _schema.periodosAcademicos.nombre,
        fechaInicio: (0, _drizzleorm.sql)`${_schema.periodosAcademicos.fechaInicio}::text`,
        fechaFin: (0, _drizzleorm.sql)`${_schema.periodosAcademicos.fechaFin}::text`,
        estado: _schema.periodosAcademicos.estado,
        anioAcademicoId: _schema.periodosAcademicos.anioAcademicoId,
        anioEstado: _schema.aniosAcademicos.estado
    }).from(_schema.periodosAcademicos).innerJoin(_schema.aniosAcademicos, (0, _drizzleorm.eq)(_schema.aniosAcademicos.id, _schema.periodosAcademicos.anioAcademicoId)).where((0, _drizzleorm.eq)(_schema.periodosAcademicos.id, periodoId)).limit(1);
    return periodo ?? null;
}
async function listarDocentesConSesionesEnPeriodo(deps, fechaInicio, fechaFin, docenteId) {
    const condiciones = [
        (0, _drizzleorm.sql)`${_schema.sesionesClase.fecha} >= ${fechaInicio}`,
        (0, _drizzleorm.sql)`${_schema.sesionesClase.fecha} <= ${fechaFin}`
    ];
    if (docenteId) {
        condiciones.push((0, _drizzleorm.eq)(_schema.sesionesClase.docenteId, docenteId));
    }
    const filas = await deps.db.selectDistinct({
        docenteId: _schema.docentes.id,
        nombreCompleto: (0, _drizzleorm.sql)`concat_ws(' ', ${_schema.personas.nombres}, ${_schema.personas.apellidoPaterno}, ${_schema.personas.apellidoMaterno})`,
        numeroDocumento: _schema.personas.numeroDocumento,
        usuarioId: _schema.usuarios.id,
        personaId: _schema.personas.id
    }).from(_schema.sesionesClase).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.docentes.id, _schema.sesionesClase.docenteId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.docentes.personaId)).leftJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.personas.id)).where((0, _drizzleorm.and)(...condiciones));
    return filas;
}
async function obtenerConsolidadosVigentesPeriodo(deps, periodoId) {
    const filas = await deps.db.select({
        id: _schema.consolidadosDocente.id,
        docenteId: _schema.consolidadosDocente.docenteId,
        docenteNombre: (0, _drizzleorm.sql)`concat_ws(' ', ${_schema.personas.nombres}, ${_schema.personas.apellidoPaterno}, ${_schema.personas.apellidoMaterno})`,
        docenteDni: _schema.personas.numeroDocumento,
        periodoId: _schema.consolidadosDocente.periodoId,
        periodoNombre: _schema.periodosAcademicos.nombre,
        version: _schema.consolidadosDocente.version,
        vigente: _schema.consolidadosDocente.vigente,
        estado: (0, _drizzleorm.sql)`${_schema.consolidadosDocente.estado}`,
        sesionesProgramadas: _schema.consolidadosDocente.sesionesProgramadas,
        sesionesCumplidas: _schema.consolidadosDocente.sesionesCumplidas,
        sesionesParciales: _schema.consolidadosDocente.sesionesParciales,
        sesionesNoCumplidas: _schema.consolidadosDocente.sesionesNoCumplidas,
        sesionesJustificadas: _schema.consolidadosDocente.sesionesJustificadas,
        minutosPerdidosFirma: _schema.consolidadosDocente.minutosPerdidosFirma,
        totalAusencias: _schema.consolidadosDocente.totalAusencias,
        minutosFueraAula: _schema.consolidadosDocente.minutosFueraAula,
        minutosTotalFuera: _schema.consolidadosDocente.minutosTotalFuera,
        minutosProgramados: _schema.consolidadosDocente.minutosProgramados,
        minutosDictados: _schema.consolidadosDocente.minutosDictados,
        minutosHoraPedagogica: _schema.consolidadosDocente.minutosHoraPedagogica,
        decision: (0, _drizzleorm.sql)`${_schema.consolidadosDocente.decision}`,
        decisionRegistradaEn: (0, _drizzleorm.sql)`${_schema.consolidadosDocente.decisionRegistradaEn}::text`,
        observacion: _schema.consolidadosDocente.observacion,
        motivoCambio: _schema.consolidadosDocente.motivoCambio,
        generadoEn: (0, _drizzleorm.sql)`${_schema.consolidadosDocente.generadoEn}::text`,
        generadoPorNombre: (0, _drizzleorm.sql)`concat_ws(' ', u_per.nombres, u_per.apellido_paterno)`
    }).from(_schema.consolidadosDocente).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.docentes.id, _schema.consolidadosDocente.docenteId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.docentes.personaId)).innerJoin(_schema.periodosAcademicos, (0, _drizzleorm.eq)(_schema.periodosAcademicos.id, _schema.consolidadosDocente.periodoId)).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.id, _schema.consolidadosDocente.generadoPorId)).innerJoin((0, _drizzleorm.sql)`personas u_per`, (0, _drizzleorm.sql)`u_per.id = ${_schema.usuarios.personaId}`).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.consolidadosDocente.periodoId, periodoId), (0, _drizzleorm.eq)(_schema.consolidadosDocente.vigente, true)));
    const resultado = [];
    for (const fila of filas){
        const [solicitud] = await deps.db.select({
            total: (0, _drizzleorm.sql)`count(*)::int`
        }).from(_schema.solicitudesRevisionConsolidado).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.solicitudesRevisionConsolidado.consolidadoId, fila.id), (0, _drizzleorm.eq)(_schema.solicitudesRevisionConsolidado.estado, "solicitada")));
        resultado.push({
            ...fila,
            ...(0, _utils.calcularHorasPedagogicas)(fila.minutosProgramados, fila.minutosDictados, fila.minutosHoraPedagogica),
            tiempoTotalFueraTexto: (0, _utils.formatearMinutosAHrsMin)(fila.minutosTotalFuera),
            solicitudesPendientesCount: solicitud?.total ?? 0
        });
    }
    return resultado;
}
async function obtenerConsolidadoVigenteDocente(deps, docenteId, periodoId) {
    const [fila] = await deps.db.select({
        id: _schema.consolidadosDocente.id,
        docenteId: _schema.consolidadosDocente.docenteId,
        periodoId: _schema.consolidadosDocente.periodoId,
        version: _schema.consolidadosDocente.version,
        vigente: _schema.consolidadosDocente.vigente,
        estado: (0, _drizzleorm.sql)`${_schema.consolidadosDocente.estado}`,
        sesionesProgramadas: _schema.consolidadosDocente.sesionesProgramadas,
        sesionesCumplidas: _schema.consolidadosDocente.sesionesCumplidas,
        sesionesParciales: _schema.consolidadosDocente.sesionesParciales,
        sesionesNoCumplidas: _schema.consolidadosDocente.sesionesNoCumplidas,
        sesionesJustificadas: _schema.consolidadosDocente.sesionesJustificadas,
        minutosPerdidosFirma: _schema.consolidadosDocente.minutosPerdidosFirma,
        totalAusencias: _schema.consolidadosDocente.totalAusencias,
        minutosFueraAula: _schema.consolidadosDocente.minutosFueraAula,
        minutosTotalFuera: _schema.consolidadosDocente.minutosTotalFuera,
        decision: (0, _drizzleorm.sql)`${_schema.consolidadosDocente.decision}`,
        observacion: _schema.consolidadosDocente.observacion,
        motivoCambio: _schema.consolidadosDocente.motivoCambio,
        generadoPorId: _schema.consolidadosDocente.generadoPorId,
        generadoEn: (0, _drizzleorm.sql)`${_schema.consolidadosDocente.generadoEn}::text`
    }).from(_schema.consolidadosDocente).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.consolidadosDocente.docenteId, docenteId), (0, _drizzleorm.eq)(_schema.consolidadosDocente.periodoId, periodoId), (0, _drizzleorm.eq)(_schema.consolidadosDocente.vigente, true))).limit(1);
    return fila ?? null;
}
async function obtenerConsolidadoPorId(deps, consolidadoId) {
    const [fila] = await deps.db.select({
        id: _schema.consolidadosDocente.id,
        docenteId: _schema.consolidadosDocente.docenteId,
        docenteNombre: (0, _drizzleorm.sql)`concat_ws(' ', ${_schema.personas.nombres}, ${_schema.personas.apellidoPaterno}, ${_schema.personas.apellidoMaterno})`,
        docenteDni: _schema.personas.numeroDocumento,
        firmaDocenteUrl: _schema.docentes.firmaUrl,
        periodoId: _schema.consolidadosDocente.periodoId,
        periodoNombre: _schema.periodosAcademicos.nombre,
        version: _schema.consolidadosDocente.version,
        vigente: _schema.consolidadosDocente.vigente,
        estado: (0, _drizzleorm.sql)`${_schema.consolidadosDocente.estado}`,
        sesionesProgramadas: _schema.consolidadosDocente.sesionesProgramadas,
        sesionesCumplidas: _schema.consolidadosDocente.sesionesCumplidas,
        sesionesParciales: _schema.consolidadosDocente.sesionesParciales,
        sesionesNoCumplidas: _schema.consolidadosDocente.sesionesNoCumplidas,
        sesionesJustificadas: _schema.consolidadosDocente.sesionesJustificadas,
        minutosPerdidosFirma: _schema.consolidadosDocente.minutosPerdidosFirma,
        totalAusencias: _schema.consolidadosDocente.totalAusencias,
        minutosFueraAula: _schema.consolidadosDocente.minutosFueraAula,
        minutosTotalFuera: _schema.consolidadosDocente.minutosTotalFuera,
        minutosProgramados: _schema.consolidadosDocente.minutosProgramados,
        minutosDictados: _schema.consolidadosDocente.minutosDictados,
        minutosHoraPedagogica: _schema.consolidadosDocente.minutosHoraPedagogica,
        decision: (0, _drizzleorm.sql)`${_schema.consolidadosDocente.decision}`,
        decisionRegistradaEn: (0, _drizzleorm.sql)`${_schema.consolidadosDocente.decisionRegistradaEn}::text`,
        observacion: _schema.consolidadosDocente.observacion,
        motivoCambio: _schema.consolidadosDocente.motivoCambio,
        generadoEn: (0, _drizzleorm.sql)`${_schema.consolidadosDocente.generadoEn}::text`,
        generadoPorId: _schema.consolidadosDocente.generadoPorId,
        generadoPorNombre: (0, _drizzleorm.sql)`concat_ws(' ', u_per.nombres, u_per.apellido_paterno)`
    }).from(_schema.consolidadosDocente).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.docentes.id, _schema.consolidadosDocente.docenteId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.docentes.personaId)).innerJoin(_schema.periodosAcademicos, (0, _drizzleorm.eq)(_schema.periodosAcademicos.id, _schema.consolidadosDocente.periodoId)).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.id, _schema.consolidadosDocente.generadoPorId)).innerJoin((0, _drizzleorm.sql)`personas u_per`, (0, _drizzleorm.sql)`u_per.id = ${_schema.usuarios.personaId}`).where((0, _drizzleorm.eq)(_schema.consolidadosDocente.id, consolidadoId)).limit(1);
    return fila ?? null;
}

//# sourceMappingURL=obtener-periodo.js.map