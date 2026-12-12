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
    get actualizarIncidencia () {
        return actualizarIncidencia;
    },
    get crearIncidencia () {
        return crearIncidencia;
    },
    get crearObservacion () {
        return crearObservacion;
    },
    get eliminarIncidencia () {
        return eliminarIncidencia;
    },
    get listarIncidencias () {
        return listarIncidencias;
    },
    get obtenerIncidenciaPorId () {
        return obtenerIncidenciaPorId;
    }
});
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../../../core/database/schema");
const _utils = require("../../../../common/utils");
async function crearIncidencia(deps, dto, periodoId, registradoPorId, apoderadoNotificado) {
    const result = await deps.db.insert(_schema.incidenciasConducta).values({
        matriculaId: dto.matriculaId,
        periodoId,
        registradoPorId,
        fecha: dto.fecha,
        tipo: dto.tipo,
        categoria: dto.categoria,
        gravedad: dto.tipo === "falta" ? dto.gravedad ?? null : null,
        descripcion: dto.descripcion,
        lugar: dto.lugar ?? null,
        medidasTomadas: dto.medidasTomadas ?? null,
        apoderadoNotificado,
        fechaNotificacion: apoderadoNotificado ? dto.fecha : null
    }).returning({
        id: _schema.incidenciasConducta.id
    });
    return result[0].id;
}
async function obtenerIncidenciaPorId(deps, id) {
    const rows = await deps.db.select({
        id: _schema.incidenciasConducta.id,
        matriculaId: _schema.incidenciasConducta.matriculaId,
        periodoId: _schema.incidenciasConducta.periodoId,
        periodoNombre: _schema.periodosAcademicos.nombre,
        registradoPorId: _schema.incidenciasConducta.registradoPorId,
        fecha: _schema.incidenciasConducta.fecha,
        tipo: _schema.incidenciasConducta.tipo,
        categoria: _schema.incidenciasConducta.categoria,
        gravedad: _schema.incidenciasConducta.gravedad,
        descripcion: _schema.incidenciasConducta.descripcion,
        lugar: _schema.incidenciasConducta.lugar,
        medidasTomadas: _schema.incidenciasConducta.medidasTomadas,
        apoderadoNotificado: _schema.incidenciasConducta.apoderadoNotificado,
        fechaNotificacion: _schema.incidenciasConducta.fechaNotificacion,
        creadoEn: _schema.incidenciasConducta.creadoEn,
        actualizadoEn: _schema.incidenciasConducta.actualizadoEn,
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
          WHERE u2.id = ${_schema.incidenciasConducta.registradoPorId}
          LIMIT 1
        )`
    }).from(_schema.incidenciasConducta).innerJoin(_schema.periodosAcademicos, (0, _drizzleorm.eq)(_schema.incidenciasConducta.periodoId, _schema.periodosAcademicos.id)).innerJoin(_schema.matriculas, (0, _drizzleorm.eq)(_schema.incidenciasConducta.matriculaId, _schema.matriculas.id)).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.matriculas.estudianteId, _schema.estudiantes.id)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.estudiantes.personaId, _schema.personas.id)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.matriculas.seccionId, _schema.secciones.id)).where((0, _drizzleorm.eq)(_schema.incidenciasConducta.id, id)).limit(1);
    if (!rows.length) return null;
    const r = rows[0];
    const estudianteNombre = `${r.estNombres} ${r.estPaterno} ${r.estMaterno || ""}`.trim();
    return {
        id: r.id,
        matriculaId: r.matriculaId,
        estudianteNombre,
        codigoEstudiante: r.codigoEstudiante,
        seccionId: r.seccionId,
        seccionNombre: r.seccionNombre,
        periodoId: r.periodoId,
        periodoNombre: r.periodoNombre,
        registradoPorId: r.registradoPorId,
        registradoPorNombre: r.registradoPorNombre || undefined,
        fecha: r.fecha,
        tipo: r.tipo,
        categoria: r.categoria,
        gravedad: r.gravedad,
        descripcion: r.descripcion,
        lugar: r.lugar,
        medidasTomadas: r.medidasTomadas,
        apoderadoNotificado: r.apoderadoNotificado,
        fechaNotificacion: r.fechaNotificacion,
        creadoEn: r.creadoEn,
        actualizadoEn: r.actualizadoEn
    };
}
async function actualizarIncidencia(deps, id, dto) {
    await deps.db.update(_schema.incidenciasConducta).set({
        ...dto.categoria ? {
            categoria: dto.categoria
        } : {},
        ...dto.gravedad !== undefined ? {
            gravedad: dto.gravedad
        } : {},
        ...dto.descripcion ? {
            descripcion: dto.descripcion
        } : {},
        ...dto.lugar !== undefined ? {
            lugar: dto.lugar
        } : {},
        ...dto.medidasTomadas !== undefined ? {
            medidasTomadas: dto.medidasTomadas
        } : {},
        actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
    }).where((0, _drizzleorm.eq)(_schema.incidenciasConducta.id, id));
}
async function eliminarIncidencia(deps, id) {
    await deps.db.delete(_schema.incidenciasConducta).where((0, _drizzleorm.eq)(_schema.incidenciasConducta.id, id));
}
async function listarIncidencias(deps, dto, visibleParaUsuarioId) {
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
    if (visibleParaUsuarioId) {
        const seccionesQueTutora = deps.db.select({
            id: _schema.secciones.id
        }).from(_schema.secciones).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.docentes.id, _schema.secciones.tutorId)).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.docentes.personaId)).where((0, _drizzleorm.eq)(_schema.usuarios.id, visibleParaUsuarioId));
        conditions.push((0, _drizzleorm.sql)`(${(0, _drizzleorm.eq)(_schema.incidenciasConducta.registradoPorId, visibleParaUsuarioId)} OR ${(0, _drizzleorm.inArray)(_schema.matriculas.seccionId, seccionesQueTutora)})`);
    }
    if (dto.matriculaId) {
        conditions.push((0, _drizzleorm.eq)(_schema.incidenciasConducta.matriculaId, dto.matriculaId));
    }
    if (dto.seccionId) {
        conditions.push((0, _drizzleorm.eq)(_schema.matriculas.seccionId, dto.seccionId));
    }
    if (dto.periodoId) {
        conditions.push((0, _drizzleorm.eq)(_schema.incidenciasConducta.periodoId, dto.periodoId));
    }
    if (dto.tipo) {
        conditions.push((0, _drizzleorm.eq)(_schema.incidenciasConducta.tipo, dto.tipo));
    }
    if (dto.gravedad) {
        conditions.push((0, _drizzleorm.eq)(_schema.incidenciasConducta.gravedad, dto.gravedad));
    }
    if (dto.fechaDesde) {
        conditions.push((0, _drizzleorm.gte)(_schema.incidenciasConducta.fecha, dto.fechaDesde));
    }
    if (dto.fechaHasta) {
        conditions.push((0, _drizzleorm.lte)(_schema.incidenciasConducta.fecha, dto.fechaHasta));
    }
    if (cursorDate && cursorId) {
        conditions.push((0, _drizzleorm.sql)`(${_schema.incidenciasConducta.fecha}, ${_schema.incidenciasConducta.id}) < (${cursorDate}, ${cursorId}::uuid)`);
    }
    const rows = await deps.db.select({
        id: _schema.incidenciasConducta.id,
        matriculaId: _schema.incidenciasConducta.matriculaId,
        periodoId: _schema.incidenciasConducta.periodoId,
        periodoNombre: _schema.periodosAcademicos.nombre,
        registradoPorId: _schema.incidenciasConducta.registradoPorId,
        fecha: _schema.incidenciasConducta.fecha,
        tipo: _schema.incidenciasConducta.tipo,
        categoria: _schema.incidenciasConducta.categoria,
        gravedad: _schema.incidenciasConducta.gravedad,
        descripcion: _schema.incidenciasConducta.descripcion,
        lugar: _schema.incidenciasConducta.lugar,
        medidasTomadas: _schema.incidenciasConducta.medidasTomadas,
        apoderadoNotificado: _schema.incidenciasConducta.apoderadoNotificado,
        fechaNotificacion: _schema.incidenciasConducta.fechaNotificacion,
        creadoEn: _schema.incidenciasConducta.creadoEn,
        actualizadoEn: _schema.incidenciasConducta.actualizadoEn,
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
          WHERE u2.id = ${_schema.incidenciasConducta.registradoPorId}
          LIMIT 1
        )`
    }).from(_schema.incidenciasConducta).innerJoin(_schema.periodosAcademicos, (0, _drizzleorm.eq)(_schema.incidenciasConducta.periodoId, _schema.periodosAcademicos.id)).innerJoin(_schema.matriculas, (0, _drizzleorm.eq)(_schema.incidenciasConducta.matriculaId, _schema.matriculas.id)).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.matriculas.estudianteId, _schema.estudiantes.id)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.estudiantes.personaId, _schema.personas.id)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.matriculas.seccionId, _schema.secciones.id)).where((0, _drizzleorm.and)(...conditions)).orderBy((0, _drizzleorm.desc)(_schema.incidenciasConducta.fecha), (0, _drizzleorm.desc)(_schema.incidenciasConducta.id)).limit(limit + 1);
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
            periodoId: r.periodoId,
            periodoNombre: r.periodoNombre,
            registradoPorId: r.registradoPorId,
            registradoPorNombre: r.registradoPorNombre || undefined,
            fecha: r.fecha,
            tipo: r.tipo,
            categoria: r.categoria,
            gravedad: r.gravedad,
            descripcion: r.descripcion,
            lugar: r.lugar,
            medidasTomadas: r.medidasTomadas,
            apoderadoNotificado: r.apoderadoNotificado,
            fechaNotificacion: r.fechaNotificacion,
            creadoEn: r.creadoEn,
            actualizadoEn: r.actualizadoEn
        }));
    return {
        data,
        nextCursor,
        hasMore
    };
}
async function crearObservacion(deps, dto, registradoPorId) {
    const result = await deps.db.insert(_schema.observacionesEstudiante).values({
        matriculaId: dto.matriculaId,
        registradoPorId,
        fecha: dto.fecha,
        tipo: dto.tipo,
        observacion: dto.observacion,
        seguimiento: dto.seguimiento ?? null,
        derivadoA: dto.derivadoA ?? null,
        esConfidencial: Boolean(dto.esConfidencial)
    }).returning({
        id: _schema.observacionesEstudiante.id
    });
    return result[0].id;
}

//# sourceMappingURL=crear-incidencia.js.map