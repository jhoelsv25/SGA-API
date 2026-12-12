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
    get listarObservaciones () {
        return listarObservaciones;
    },
    get obtenerObservacionPorId () {
        return obtenerObservacionPorId;
    },
    get obtenerResumenConducta () {
        return obtenerResumenConducta;
    }
});
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../../../core/database/schema");
const _utils = require("../../../../common/utils");
async function obtenerObservacionPorId(deps, id) {
    const rows = await deps.db.select({
        id: _schema.observacionesEstudiante.id,
        matriculaId: _schema.observacionesEstudiante.matriculaId,
        registradoPorId: _schema.observacionesEstudiante.registradoPorId,
        fecha: _schema.observacionesEstudiante.fecha,
        tipo: _schema.observacionesEstudiante.tipo,
        observacion: _schema.observacionesEstudiante.observacion,
        seguimiento: _schema.observacionesEstudiante.seguimiento,
        derivadoA: _schema.observacionesEstudiante.derivadoA,
        esConfidencial: _schema.observacionesEstudiante.esConfidencial,
        creadoEn: _schema.observacionesEstudiante.creadoEn,
        actualizadoEn: _schema.observacionesEstudiante.actualizadoEn,
        seccionId: _schema.matriculas.seccionId,
        seccionNombre: _schema.secciones.nombre,
        codigoEstudiante: _schema.estudiantes.codigo,
        estNombres: _schema.personas.nombres,
        estPaterno: _schema.personas.apellidoPaterno,
        estMaterno: _schema.personas.apellidoMaterno,
        registradoPorNombre: (0, _drizzleorm.sql)`(
          SELECT TRIM(CONCAT(p2.nombres, ' ', p2.apellido_paterno, ' ', COALESCE(p2.apellido_materno, '')))
          FROM usuarios u2
          JOIN personas p2 ON p2.id = u2.persona_id
          WHERE u2.id = ${_schema.observacionesEstudiante.registradoPorId}
          LIMIT 1
        )`
    }).from(_schema.observacionesEstudiante).innerJoin(_schema.matriculas, (0, _drizzleorm.eq)(_schema.observacionesEstudiante.matriculaId, _schema.matriculas.id)).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.matriculas.estudianteId, _schema.estudiantes.id)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.estudiantes.personaId, _schema.personas.id)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.matriculas.seccionId, _schema.secciones.id)).where((0, _drizzleorm.eq)(_schema.observacionesEstudiante.id, id)).limit(1);
    if (!rows.length) return null;
    const r = rows[0];
    return {
        id: r.id,
        matriculaId: r.matriculaId,
        estudianteNombre: `${r.estNombres} ${r.estPaterno} ${r.estMaterno || ""}`.trim(),
        codigoEstudiante: r.codigoEstudiante,
        seccionId: r.seccionId,
        seccionNombre: r.seccionNombre,
        registradoPorId: r.registradoPorId,
        registradoPorNombre: r.registradoPorNombre || undefined,
        fecha: r.fecha,
        tipo: r.tipo,
        observacion: r.observacion,
        seguimiento: r.seguimiento,
        derivadoA: r.derivadoA,
        esConfidencial: r.esConfidencial,
        creadoEn: r.creadoEn,
        actualizadoEn: r.actualizadoEn
    };
}
async function listarObservaciones(deps, dto) {
    const limit = dto.limit || 20;
    let cursorDate = null;
    let cursorId = null;
    if (dto.cursor) {
        const decoded = (0, _utils.decodeCursor)(dto.cursor);
        if (decoded) {
            cursorDate = decoded.fecha;
            cursorId = decoded.id;
        }
    }
    const conditions = [];
    if (dto.matriculaId) {
        conditions.push((0, _drizzleorm.eq)(_schema.observacionesEstudiante.matriculaId, dto.matriculaId));
    }
    if (dto.seccionId) {
        conditions.push((0, _drizzleorm.eq)(_schema.matriculas.seccionId, dto.seccionId));
    }
    if (cursorDate && cursorId) {
        conditions.push((0, _drizzleorm.sql)`(${_schema.observacionesEstudiante.fecha}, ${_schema.observacionesEstudiante.id}) < (${cursorDate}, ${cursorId}::uuid)`);
    }
    const rows = await deps.db.select({
        id: _schema.observacionesEstudiante.id,
        matriculaId: _schema.observacionesEstudiante.matriculaId,
        registradoPorId: _schema.observacionesEstudiante.registradoPorId,
        fecha: _schema.observacionesEstudiante.fecha,
        tipo: _schema.observacionesEstudiante.tipo,
        observacion: _schema.observacionesEstudiante.observacion,
        seguimiento: _schema.observacionesEstudiante.seguimiento,
        derivadoA: _schema.observacionesEstudiante.derivadoA,
        esConfidencial: _schema.observacionesEstudiante.esConfidencial,
        creadoEn: _schema.observacionesEstudiante.creadoEn,
        actualizadoEn: _schema.observacionesEstudiante.actualizadoEn,
        seccionId: _schema.matriculas.seccionId,
        seccionNombre: _schema.secciones.nombre,
        codigoEstudiante: _schema.estudiantes.codigo,
        estNombres: _schema.personas.nombres,
        estPaterno: _schema.personas.apellidoPaterno,
        estMaterno: _schema.personas.apellidoMaterno,
        registradoPorNombre: (0, _drizzleorm.sql)`(
          SELECT TRIM(CONCAT(p2.nombres, ' ', p2.apellido_paterno, ' ', COALESCE(p2.apellido_materno, '')))
          FROM usuarios u2
          JOIN personas p2 ON p2.id = u2.persona_id
          WHERE u2.id = ${_schema.observacionesEstudiante.registradoPorId}
          LIMIT 1
        )`
    }).from(_schema.observacionesEstudiante).innerJoin(_schema.matriculas, (0, _drizzleorm.eq)(_schema.observacionesEstudiante.matriculaId, _schema.matriculas.id)).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.matriculas.estudianteId, _schema.estudiantes.id)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.estudiantes.personaId, _schema.personas.id)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.matriculas.seccionId, _schema.secciones.id)).where((0, _drizzleorm.and)(...conditions)).orderBy((0, _drizzleorm.desc)(_schema.observacionesEstudiante.fecha), (0, _drizzleorm.desc)(_schema.observacionesEstudiante.id)).limit(limit + 1);
    const hasMore = rows.length > limit;
    const items = hasMore ? rows.slice(0, limit) : rows;
    let nextCursor = null;
    if (hasMore && items.length > 0) {
        const last = items[items.length - 1];
        nextCursor = (0, _utils.encodeCursor)({
            fecha: last.fecha,
            id: last.id
        });
    }
    const data = items.map((r)=>({
            id: r.id,
            matriculaId: r.matriculaId,
            estudianteNombre: `${r.estNombres} ${r.estPaterno} ${r.estMaterno || ""}`.trim(),
            codigoEstudiante: r.codigoEstudiante,
            seccionId: r.seccionId,
            seccionNombre: r.seccionNombre,
            registradoPorId: r.registradoPorId,
            registradoPorNombre: r.registradoPorNombre || undefined,
            fecha: r.fecha,
            tipo: r.tipo,
            observacion: r.observacion,
            seguimiento: r.seguimiento,
            derivadoA: r.derivadoA,
            esConfidencial: r.esConfidencial,
            creadoEn: r.creadoEn,
            actualizadoEn: r.actualizadoEn
        }));
    return {
        data,
        nextCursor,
        hasMore
    };
}
async function obtenerResumenConducta(deps, calls, matriculaId) {
    const matInfo = await calls.obtenerInfoMatricula(matriculaId);
    if (!matInfo) {
        throw new Error("Matrícula no encontrada");
    }
    const secRows = await deps.db.select({
        seccionNombre: _schema.secciones.nombre,
        gradoNombre: _schema.grados.nombre,
        anioAcademicoId: _schema.matriculas.anioAcademicoId
    }).from(_schema.matriculas).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.matriculas.seccionId, _schema.secciones.id)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.secciones.gradoId, _schema.grados.id)).where((0, _drizzleorm.eq)(_schema.matriculas.id, matriculaId)).limit(1);
    const seccionNombre = secRows[0]?.seccionNombre || "";
    const gradoNombre = secRows[0]?.gradoNombre || "";
    const anioId = secRows[0]?.anioAcademicoId;
    // Periodos del año
    const periodos = await deps.db.select({
        id: _schema.periodosAcademicos.id,
        nombre: _schema.periodosAcademicos.nombre,
        numero: _schema.periodosAcademicos.numero
    }).from(_schema.periodosAcademicos).where((0, _drizzleorm.eq)(_schema.periodosAcademicos.anioAcademicoId, anioId)).orderBy(_schema.periodosAcademicos.numero);
    // Incidencias del estudiante
    const incidencias = await deps.db.select({
        periodoId: _schema.incidenciasConducta.periodoId,
        tipo: _schema.incidenciasConducta.tipo,
        gravedad: _schema.incidenciasConducta.gravedad
    }).from(_schema.incidenciasConducta).where((0, _drizzleorm.eq)(_schema.incidenciasConducta.matriculaId, matriculaId));
    let totalMeritos = 0;
    let totalFaltas = 0;
    const desglosePorBimestre = periodos.map((p)=>{
        const incsBimestre = incidencias.filter((i)=>i.periodoId === p.id);
        const meritos = incsBimestre.filter((i)=>i.tipo === "merito").length;
        const faltasLeves = incsBimestre.filter((i)=>i.tipo === "falta" && i.gravedad === "leve").length;
        const faltasGraves = incsBimestre.filter((i)=>i.tipo === "falta" && i.gravedad === "grave").length;
        const faltasMuyGraves = incsBimestre.filter((i)=>i.tipo === "falta" && i.gravedad === "muy_grave").length;
        const totalFaltasBimestre = faltasLeves + faltasGraves + faltasMuyGraves;
        totalMeritos += meritos;
        totalFaltas += totalFaltasBimestre;
        return {
            periodoId: p.id,
            periodoNombre: p.nombre,
            numeroPeriodo: p.numero,
            meritos,
            faltasLeves,
            faltasGraves,
            faltasMuyGraves,
            totalFaltas: totalFaltasBimestre
        };
    });
    return {
        matriculaId,
        estudianteNombre: matInfo.nombreCompleto,
        codigoEstudiante: matInfo.codigoEstudiante,
        gradoNombre,
        seccionNombre,
        totalMeritos,
        totalFaltas,
        desglosePorBimestre
    };
}

//# sourceMappingURL=obtener-observacion-por-id.js.map