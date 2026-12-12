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
    get anularAusencia () {
        return anularAusencia;
    },
    get bimestreEstaBloqueado () {
        return bimestreEstaBloqueado;
    },
    get crearNuevaVersion () {
        return crearNuevaVersion;
    },
    get docentePorPersonaId () {
        return docentePorPersonaId;
    },
    get guardarDescargo () {
        return guardarDescargo;
    },
    get listarPorDocente () {
        return listarPorDocente;
    },
    get listarSupervisor () {
        return listarSupervisor;
    },
    get obtenerVariableSistema () {
        return obtenerVariableSistema;
    },
    get usuarioPorPersonaId () {
        return usuarioPorPersonaId;
    }
});
const _nodecrypto = require("node:crypto");
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../../../core/database/schema");
const _cierrebimestresql = require("../../../cierre-bimestre/cierre-bimestre.sql");
async function crearNuevaVersion(deps, calls, versionAnteriorId, datosVersion, fotosNuevas, fotosRetiradasIds) {
    const nuevoId = (0, _nodecrypto.randomUUID)();
    await deps.db.transaction(async (tx)=>{
        await tx.update(_schema.ausenciasSesion).set({
            vigente: false
        }).where((0, _drizzleorm.eq)(_schema.ausenciasSesion.id, versionAnteriorId));
        await tx.insert(_schema.ausenciasSesion).values({
            id: nuevoId,
            ausenciaRaizId: datosVersion.ausenciaRaizId,
            sesionClaseId: datosVersion.sesionClaseId,
            registradoPorId: datosVersion.registradoPorId,
            horaDesde: datosVersion.horaDesde,
            horaHasta: datosVersion.horaHasta,
            motivo: datosVersion.motivo,
            observacion: datosVersion.observacion ?? null,
            version: datosVersion.version,
            motivoCambio: datosVersion.motivoCambio,
            vigente: true,
            anulada: false
        });
        const fotosAnteriores = await tx.select().from(_schema.evidenciasAusencia).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.evidenciasAusencia.ausenciaId, versionAnteriorId), (0, _drizzleorm.eq)(_schema.evidenciasAusencia.vigente, true)));
        const retiradasSet = new Set(fotosRetiradasIds ?? []);
        const fotosParaCopiar = fotosAnteriores.filter((f)=>!retiradasSet.has(f.id));
        let ordenActual = 1;
        const insercionesEvidencias = [];
        for (const fotoAnt of fotosParaCopiar){
            insercionesEvidencias.push({
                id: (0, _nodecrypto.randomUUID)(),
                ausenciaId: nuevoId,
                archivoUrl: fotoAnt.archivoUrl,
                tomadaEn: fotoAnt.tomadaEn,
                orden: ordenActual++,
                vigente: true
            });
        }
        for (const fotoNueva of fotosNuevas){
            insercionesEvidencias.push({
                id: (0, _nodecrypto.randomUUID)(),
                ausenciaId: nuevoId,
                archivoUrl: fotoNueva.archivoUrl,
                tomadaEn: fotoNueva.tomadaEn ?? null,
                orden: ordenActual++,
                vigente: true
            });
        }
        if (insercionesEvidencias.length > 0) {
            await tx.insert(_schema.evidenciasAusencia).values(insercionesEvidencias);
        }
    });
    const nuevaVersion = await calls.buscarPorId(nuevoId);
    if (!nuevaVersion) {
        throw new Error("No se pudo recuperar la nueva versión creada.");
    }
    return nuevaVersion;
}
async function anularAusencia(deps, calls, id, anuladaPorId, motivoAnulacion) {
    await deps.db.update(_schema.ausenciasSesion).set({
        anulada: true,
        anuladaPorId,
        motivoAnulacion,
        anuladaEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
    }).where((0, _drizzleorm.eq)(_schema.ausenciasSesion.id, id));
    const anulada = await calls.buscarPorId(id);
    if (!anulada) {
        throw new Error("No se pudo recuperar la ausencia anulada.");
    }
    return anulada;
}
async function guardarDescargo(deps, id, descargo) {
    await deps.db.update(_schema.ausenciasSesion).set({
        descargo,
        descargoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
    }).where((0, _drizzleorm.eq)(_schema.ausenciasSesion.id, id));
}
async function listarSupervisor(deps, calls, filtros) {
    const condiciones = [
        (0, _drizzleorm.eq)(_schema.ausenciasSesion.vigente, true)
    ];
    if (filtros.docenteId) {
        condiciones.push((0, _drizzleorm.eq)(_schema.sesionesClase.docenteId, filtros.docenteId));
    }
    if (filtros.fechaDesde) {
        condiciones.push((0, _drizzleorm.sql)`${_schema.sesionesClase.fecha} >= ${filtros.fechaDesde}::date`);
    }
    if (filtros.fechaHasta) {
        condiciones.push((0, _drizzleorm.sql)`${_schema.sesionesClase.fecha} <= ${filtros.fechaHasta}::date`);
    }
    if (filtros.periodoId) {
        condiciones.push((0, _drizzleorm.sql)`EXISTS (
          SELECT 1 FROM periodos_academicos pa
          WHERE pa.id = ${filtros.periodoId}
            AND pa.fecha_inicio <= ${_schema.sesionesClase.fecha}
            AND pa.fecha_fin >= ${_schema.sesionesClase.fecha}
        )`);
    }
    if (filtros.anioAcademicoId) {
        condiciones.push((0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, filtros.anioAcademicoId));
    }
    const filas = await deps.db.select({
        id: _schema.ausenciasSesion.id
    }).from(_schema.ausenciasSesion).innerJoin(_schema.sesionesClase, (0, _drizzleorm.eq)(_schema.ausenciasSesion.sesionClaseId, _schema.sesionesClase.id)).innerJoin(_schema.horarios, (0, _drizzleorm.eq)(_schema.sesionesClase.horarioId, _schema.horarios.id)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.horarios.seccionId, _schema.secciones.id)).where((0, _drizzleorm.and)(...condiciones)).orderBy((0, _drizzleorm.desc)(_schema.sesionesClase.fecha), (0, _drizzleorm.desc)(_schema.ausenciasSesion.horaDesde));
    const resultados = [];
    for (const f of filas){
        const detalle = await calls.buscarPorId(f.id);
        if (detalle) {
            resultados.push(detalle);
        }
    }
    return resultados;
}
async function listarPorDocente(deps, calls, docenteId, anioAcademicoId) {
    const condiciones = [
        (0, _drizzleorm.eq)(_schema.ausenciasSesion.vigente, true),
        (0, _drizzleorm.eq)(_schema.sesionesClase.docenteId, docenteId)
    ];
    if (anioAcademicoId) {
        condiciones.push((0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, anioAcademicoId));
    }
    const filas = await deps.db.select({
        id: _schema.ausenciasSesion.id
    }).from(_schema.ausenciasSesion).innerJoin(_schema.sesionesClase, (0, _drizzleorm.eq)(_schema.ausenciasSesion.sesionClaseId, _schema.sesionesClase.id)).innerJoin(_schema.horarios, (0, _drizzleorm.eq)(_schema.sesionesClase.horarioId, _schema.horarios.id)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.horarios.seccionId, _schema.secciones.id)).where((0, _drizzleorm.and)(...condiciones)).orderBy((0, _drizzleorm.desc)(_schema.sesionesClase.fecha), (0, _drizzleorm.desc)(_schema.ausenciasSesion.horaDesde));
    const resultados = [];
    for (const f of filas){
        const detalle = await calls.buscarPorId(f.id);
        if (detalle) {
            resultados.push(detalle);
        }
    }
    return resultados;
}
async function docentePorPersonaId(deps, personaId) {
    const [doc] = await deps.db.select({
        id: _schema.docentes.id
    }).from(_schema.docentes).where((0, _drizzleorm.eq)(_schema.docentes.personaId, personaId)).limit(1);
    return doc ?? null;
}
async function usuarioPorPersonaId(deps, personaId) {
    const [u] = await deps.db.select({
        id: _schema.usuarios.id
    }).from(_schema.usuarios).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuarios.personaId, personaId), (0, _drizzleorm.eq)(_schema.usuarios.estado, "activo"), (0, _drizzleorm.isNull)(_schema.usuarios.eliminadoEn))).limit(1);
    return u ?? null;
}
async function bimestreEstaBloqueado(deps, fecha, docenteId) {
    const [periodo] = await deps.db.select({
        id: _schema.periodosAcademicos.id,
        estado: _cierrebimestresql.estadoParaModificarSql
    }).from(_schema.periodosAcademicos).where((0, _drizzleorm.and)((0, _drizzleorm.sql)`${_schema.periodosAcademicos.fechaInicio} <= ${fecha}::date`, (0, _drizzleorm.sql)`${_schema.periodosAcademicos.fechaFin} >= ${fecha}::date`)).limit(1);
    if (!periodo) {
        return false;
    }
    if (periodo.estado === "cerrado") {
        return true;
    }
    const [consolidado] = await deps.db.select({
        id: _schema.consolidadosDocente.id
    }).from(_schema.consolidadosDocente).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.consolidadosDocente.periodoId, periodo.id), (0, _drizzleorm.eq)(_schema.consolidadosDocente.docenteId, docenteId), (0, _drizzleorm.eq)(_schema.consolidadosDocente.vigente, true), (0, _drizzleorm.eq)(_schema.consolidadosDocente.estado, "cerrado"))).limit(1);
    return Boolean(consolidado);
}
async function obtenerVariableSistema(deps, codigo) {
    const [variable] = await deps.db.select({
        valor: _schema.variablesSistema.valor
    }).from(_schema.variablesSistema).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.variablesSistema.codigo, codigo), (0, _drizzleorm.eq)(_schema.variablesSistema.vigente, true))).limit(1);
    return variable?.valor ?? null;
}

//# sourceMappingURL=crear-version.js.map