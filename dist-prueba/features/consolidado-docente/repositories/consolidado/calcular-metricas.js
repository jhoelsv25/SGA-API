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
    get actualizarDecision () {
        return actualizarDecision;
    },
    get calcularMetricasDocente () {
        return calcularMetricasDocente;
    },
    get cerrarConNuevaVersion () {
        return cerrarConNuevaVersion;
    },
    get contarCompromisosPendientes () {
        return contarCompromisosPendientes;
    },
    get crearConsolidado () {
        return crearConsolidado;
    },
    get listarHistorialVersiones () {
        return listarHistorialVersiones;
    },
    get reabrirConsolidado () {
        return reabrirConsolidado;
    },
    get totalFueraDeClase () {
        return totalFueraDeClase;
    },
    get valorVariable () {
        return valorVariable;
    }
});
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../../../core/database/schema");
const _utils = require("../../utils");
function totalFueraDeClase(sesiones, ausencias) {
    const fueraPorSesion = new Map();
    for (const a of ausencias){
        fueraPorSesion.set(a.sesionId, (fueraPorSesion.get(a.sesionId) ?? 0) + (a.minutos || 0));
    }
    return sesiones.reduce((total, s)=>{
        const suma = (s.minutosPerdidos || 0) + (fueraPorSesion.get(s.id) ?? 0);
        const duracion = Number(s.duracion) || 0;
        return total + (duracion > 0 ? Math.min(duracion, suma) : suma);
    }, 0);
}
async function calcularMetricasDocente(deps, docenteId, fechaInicio, fechaFin) {
    const sesiones = await deps.db.select({
        id: _schema.sesionesClase.id,
        estado: _schema.sesionesClase.estado,
        minutosPerdidos: _schema.sesionesClase.minutosPerdidos,
        duracion: (0, _drizzleorm.sql)`COALESCE((EXTRACT(epoch FROM (COALESCE(${_schema.sesionesClase.horaFinPlan}, ${_schema.horarios.horaFin}) - COALESCE(${_schema.sesionesClase.horaInicioPlan}, ${_schema.horarios.horaInicio}))) / 60)::int, 0)`
    }).from(_schema.sesionesClase).innerJoin(_schema.horarios, (0, _drizzleorm.eq)(_schema.horarios.id, _schema.sesionesClase.horarioId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.sesionesClase.docenteId, docenteId), (0, _drizzleorm.sql)`${_schema.sesionesClase.fecha} >= ${fechaInicio}`, (0, _drizzleorm.sql)`${_schema.sesionesClase.fecha} <= ${fechaFin}`));
    let cumplidas = 0;
    let parciales = 0;
    let noCumplidas = 0;
    let justificadas = 0;
    let minutosPerdidosFirma = 0;
    let minutosProgramados = 0;
    let minutosDictados = 0;
    for (const s of sesiones){
        const duracion = Number(s.duracion) || 0;
        minutosProgramados += duracion;
        // Las horas dictadas salen solo de las firmas: la cumplida por su duración y la parcial por lo firmado.
        if (s.estado === "cumplida") minutosDictados += duracion;
        else if (s.estado === "parcial") {
            minutosDictados += Math.max(0, duracion - (s.minutosPerdidos || 0));
        }
        if (s.estado === "cumplida") cumplidas++;
        else if (s.estado === "parcial") parciales++;
        else if (s.estado === "no_cumplida") noCumplidas++;
        else if (s.estado === "justificada") justificadas++;
        minutosPerdidosFirma += s.minutosPerdidos || 0;
    }
    const ausencias = await deps.db.select({
        sesionId: _schema.ausenciasSesion.sesionClaseId,
        minutos: _schema.ausenciasSesion.minutos
    }).from(_schema.ausenciasSesion).innerJoin(_schema.sesionesClase, (0, _drizzleorm.eq)(_schema.sesionesClase.id, _schema.ausenciasSesion.sesionClaseId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.sesionesClase.docenteId, docenteId), (0, _drizzleorm.sql)`${_schema.sesionesClase.fecha} >= ${fechaInicio}`, (0, _drizzleorm.sql)`${_schema.sesionesClase.fecha} <= ${fechaFin}`, (0, _drizzleorm.eq)(_schema.ausenciasSesion.vigente, true), (0, _drizzleorm.eq)(_schema.ausenciasSesion.anulada, false)));
    const totalAusencias = ausencias.length;
    const minutosFueraAula = ausencias.reduce((sum, a)=>sum + (a.minutos || 0), 0);
    const minutosTotalFuera = totalFueraDeClase(sesiones, ausencias);
    return {
        sesionesProgramadas: sesiones.length,
        sesionesCumplidas: cumplidas,
        sesionesParciales: parciales,
        sesionesNoCumplidas: noCumplidas,
        sesionesJustificadas: justificadas,
        minutosPerdidosFirma,
        totalAusencias,
        minutosFueraAula,
        minutosTotalFuera,
        minutosProgramados,
        minutosDictados
    };
}
async function contarCompromisosPendientes(deps, docenteId, periodoId) {
    const [fila] = await deps.db.select({
        total: (0, _drizzleorm.sql)`count(*)::int`
    }).from(_schema.compromisosConsolidado).innerJoin(_schema.consolidadosDocente, (0, _drizzleorm.eq)(_schema.consolidadosDocente.id, _schema.compromisosConsolidado.consolidadoId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.compromisosConsolidado.docenteId, docenteId), (0, _drizzleorm.eq)(_schema.consolidadosDocente.periodoId, periodoId), (0, _drizzleorm.eq)(_schema.compromisosConsolidado.vigente, true), (0, _drizzleorm.eq)(_schema.compromisosConsolidado.anulado, false), (0, _drizzleorm.eq)(_schema.compromisosConsolidado.estado, "pendiente")));
    return fila?.total ?? 0;
}
async function valorVariable(deps, codigo) {
    const [fila] = await deps.db.select({
        valor: _schema.variablesSistema.valor
    }).from(_schema.variablesSistema).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.variablesSistema.codigo, codigo), (0, _drizzleorm.eq)(_schema.variablesSistema.vigente, true))).limit(1);
    return fila?.valor ?? null;
}
async function crearConsolidado(deps, datos) {
    const [creado] = await deps.db.insert(_schema.consolidadosDocente).values({
        docenteId: datos.docenteId,
        periodoId: datos.periodoId,
        estado: "cerrado",
        version: 1,
        vigente: true,
        sesionesProgramadas: datos.sesionesProgramadas,
        sesionesCumplidas: datos.sesionesCumplidas,
        sesionesParciales: datos.sesionesParciales,
        sesionesNoCumplidas: datos.sesionesNoCumplidas,
        sesionesJustificadas: datos.sesionesJustificadas,
        minutosPerdidosFirma: datos.minutosPerdidosFirma,
        totalAusencias: datos.totalAusencias,
        minutosFueraAula: datos.minutosFueraAula,
        minutosTotalFuera: datos.minutosTotalFuera,
        minutosProgramados: datos.minutosProgramados,
        minutosDictados: datos.minutosDictados,
        minutosHoraPedagogica: datos.minutosHoraPedagogica,
        decision: "ninguna",
        generadoPorId: datos.generadoPorId
    }).returning();
    return creado;
}
async function actualizarDecision(deps, consolidadoId, decision, observacion) {
    const [actualizado] = await deps.db.update(_schema.consolidadosDocente).set({
        decision,
        observacion: observacion || null,
        decisionRegistradaEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
    }).where((0, _drizzleorm.eq)(_schema.consolidadosDocente.id, consolidadoId)).returning();
    return actualizado;
}
async function reabrirConsolidado(deps, consolidadoId) {
    const [actualizado] = await deps.db.update(_schema.consolidadosDocente).set({
        estado: "reabierto"
    }).where((0, _drizzleorm.eq)(_schema.consolidadosDocente.id, consolidadoId)).returning();
    return actualizado;
}
async function cerrarConNuevaVersion(deps, consolidadoAnteriorId, motivoCambio, metricasRecalculadas, generadoPorId) {
    return await deps.db.transaction(async (tx)=>{
        const [anterior] = await tx.select().from(_schema.consolidadosDocente).where((0, _drizzleorm.eq)(_schema.consolidadosDocente.id, consolidadoAnteriorId)).limit(1);
        if (!anterior) {
            throw new Error("Consolidado anterior no encontrado.");
        }
        await tx.update(_schema.consolidadosDocente).set({
            vigente: false,
            estado: "cerrado"
        }).where((0, _drizzleorm.eq)(_schema.consolidadosDocente.id, consolidadoAnteriorId));
        const [nuevaVersion] = await tx.insert(_schema.consolidadosDocente).values({
            docenteId: anterior.docenteId,
            periodoId: anterior.periodoId,
            version: anterior.version + 1,
            estado: "cerrado",
            vigente: true,
            motivoCambio,
            sesionesProgramadas: metricasRecalculadas.sesionesProgramadas,
            sesionesCumplidas: metricasRecalculadas.sesionesCumplidas,
            sesionesParciales: metricasRecalculadas.sesionesParciales,
            sesionesNoCumplidas: metricasRecalculadas.sesionesNoCumplidas,
            sesionesJustificadas: metricasRecalculadas.sesionesJustificadas,
            minutosPerdidosFirma: metricasRecalculadas.minutosPerdidosFirma,
            totalAusencias: metricasRecalculadas.totalAusencias,
            minutosFueraAula: metricasRecalculadas.minutosFueraAula,
            minutosTotalFuera: metricasRecalculadas.minutosTotalFuera,
            minutosProgramados: metricasRecalculadas.minutosProgramados,
            minutosDictados: metricasRecalculadas.minutosDictados,
            minutosHoraPedagogica: metricasRecalculadas.minutosHoraPedagogica,
            decision: anterior.decision,
            decisionRegistradaEn: anterior.decisionRegistradaEn,
            observacion: anterior.observacion,
            generadoPorId
        }).returning();
        return nuevaVersion;
    });
}
async function listarHistorialVersiones(deps, docenteId, periodoId) {
    const filas = await deps.db.select({
        id: _schema.consolidadosDocente.id,
        version: _schema.consolidadosDocente.version,
        vigente: _schema.consolidadosDocente.vigente,
        estado: (0, _drizzleorm.sql)`${_schema.consolidadosDocente.estado}`,
        motivoCambio: _schema.consolidadosDocente.motivoCambio,
        minutosTotalFuera: _schema.consolidadosDocente.minutosTotalFuera,
        sesionesProgramadas: _schema.consolidadosDocente.sesionesProgramadas,
        sesionesCumplidas: _schema.consolidadosDocente.sesionesCumplidas,
        sesionesParciales: _schema.consolidadosDocente.sesionesParciales,
        sesionesNoCumplidas: _schema.consolidadosDocente.sesionesNoCumplidas,
        sesionesJustificadas: _schema.consolidadosDocente.sesionesJustificadas,
        totalAusencias: _schema.consolidadosDocente.totalAusencias,
        minutosFueraAula: _schema.consolidadosDocente.minutosFueraAula,
        decision: (0, _drizzleorm.sql)`${_schema.consolidadosDocente.decision}`,
        observacion: _schema.consolidadosDocente.observacion,
        generadoPorNombre: (0, _drizzleorm.sql)`concat_ws(' ', u_per.nombres, u_per.apellido_paterno)`,
        generadoEn: (0, _drizzleorm.sql)`${_schema.consolidadosDocente.generadoEn}::text`
    }).from(_schema.consolidadosDocente).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.id, _schema.consolidadosDocente.generadoPorId)).innerJoin((0, _drizzleorm.sql)`personas u_per`, (0, _drizzleorm.sql)`u_per.id = ${_schema.usuarios.personaId}`).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.consolidadosDocente.docenteId, docenteId), (0, _drizzleorm.eq)(_schema.consolidadosDocente.periodoId, periodoId))).orderBy((0, _drizzleorm.desc)(_schema.consolidadosDocente.version));
    return filas.map((f)=>({
            ...f,
            tiempoTotalFueraTexto: (0, _utils.formatearMinutosAHrsMin)(f.minutosTotalFuera)
        }));
}

//# sourceMappingURL=calcular-metricas.js.map