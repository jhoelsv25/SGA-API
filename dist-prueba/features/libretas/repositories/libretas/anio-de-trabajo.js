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
    get anioDeTrabajo () {
        return anioDeTrabajo;
    },
    get cambiarFechaPendientes () {
        return cambiarFechaPendientes;
    },
    get crearPendientesDeMatricula () {
        return crearPendientesDeMatricula;
    },
    get dictaEnSeccion () {
        return dictaEnSeccion;
    },
    get eliminarPendientesAntesDeLimite () {
        return eliminarPendientesAntesDeLimite;
    },
    get esTutorDeSeccion () {
        return esTutorDeSeccion;
    },
    get existeProgramacion () {
        return existeProgramacion;
    },
    get guardarAlcance () {
        return guardarAlcance;
    },
    get listarAlcances () {
        return listarAlcances;
    },
    get listarCodigosOtrasSecciones () {
        return listarCodigosOtrasSecciones;
    },
    get listarDeSeccion () {
        return listarDeSeccion;
    },
    get obtenerAlcance () {
        return obtenerAlcance;
    },
    get obtenerPeriodo () {
        return obtenerPeriodo;
    },
    get programar () {
        return programar;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../../../core/database/schema");
const _constants = require("../../constants");
const _shared = require("./shared");
async function anioDeTrabajo(deps, headerId) {
    if (headerId) {
        const rows = await deps.db.select({
            id: _schema.aniosAcademicos.id,
            estado: _schema.aniosAcademicos.estado
        }).from(_schema.aniosAcademicos).where((0, _drizzleorm.eq)(_schema.aniosAcademicos.id, headerId)).limit(1);
        if (!rows[0] || rows[0].estado === "planificado") {
            throw new _common.BadRequestException(_constants.MENSAJES_LIBRETAS.ANIO_NO_DISPONIBLE);
        }
        return rows[0].id;
    }
    const enCurso = await deps.db.select({
        id: _schema.aniosAcademicos.id
    }).from(_schema.aniosAcademicos).where((0, _drizzleorm.eq)(_schema.aniosAcademicos.estado, "en_curso")).limit(1);
    if (enCurso[0]) return enCurso[0].id;
    const reabierto = await deps.db.select({
        id: _schema.aniosAcademicos.id
    }).from(_schema.aniosAcademicos).where((0, _drizzleorm.eq)(_schema.aniosAcademicos.estado, "reabierto")).limit(1);
    if (reabierto[0]) return reabierto[0].id;
    throw new _common.BadRequestException(_constants.MENSAJES_LIBRETAS.ANIO_NO_DISPONIBLE);
}
async function obtenerPeriodo(deps, periodoId) {
    const rows = await deps.db.select({
        id: _schema.periodosAcademicos.id,
        nombre: _schema.periodosAcademicos.nombre,
        anioAcademicoId: _schema.periodosAcademicos.anioAcademicoId,
        anioEstado: _schema.aniosAcademicos.estado
    }).from(_schema.periodosAcademicos).innerJoin(_schema.aniosAcademicos, (0, _drizzleorm.eq)(_schema.aniosAcademicos.id, _schema.periodosAcademicos.anioAcademicoId)).where((0, _drizzleorm.eq)(_schema.periodosAcademicos.id, periodoId)).limit(1);
    return rows[0] ?? null;
}
async function existeProgramacion(deps, periodoId) {
    const rows = await deps.db.select({
        id: _schema.libretas.id
    }).from(_schema.libretas).where((0, _drizzleorm.eq)(_schema.libretas.periodoId, periodoId)).limit(1);
    return rows.length > 0;
}
async function programar(deps, periodoId, anioId, fechaLimite) {
    const vigentes = await deps.db.select({
        id: _schema.matriculas.id
    }).from(_schema.matriculas).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.anioAcademicoId, anioId), (0, _drizzleorm.inArray)(_schema.matriculas.estado, [
        "matriculado",
        "culminado"
    ])));
    if (vigentes.length === 0) return 0;
    const inserted = await deps.db.insert(_schema.libretas).values(vigentes.map((matricula)=>({
            matriculaId: matricula.id,
            periodoId,
            fechaLimite
        }))).onConflictDoNothing().returning({
        id: _schema.libretas.id
    });
    return inserted.length;
}
async function cambiarFechaPendientes(deps, periodoId, fechaLimite) {
    const updated = await deps.db.update(_schema.libretas).set({
        fechaLimite,
        actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
    }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.libretas.periodoId, periodoId), (0, _drizzleorm.eq)(_schema.libretas.estado, "pendiente"))).returning({
        id: _schema.libretas.id
    });
    return updated.length;
}
async function crearPendientesDeMatricula(deps, matriculaId) {
    const matricula = await deps.db.select({
        anioId: _schema.matriculas.anioAcademicoId,
        estado: _schema.matriculas.estado
    }).from(_schema.matriculas).where((0, _drizzleorm.eq)(_schema.matriculas.id, matriculaId)).limit(1);
    if (!matricula[0] || matricula[0].estado !== "matriculado") return 0;
    const result = await deps.db.execute((0, _drizzleorm.sql)`
      SELECT DISTINCT ON (l.periodo_id) l.periodo_id, l.fecha_limite
      FROM libretas l
      INNER JOIN matriculas m ON m.id = l.matricula_id
      WHERE m.anio_academico_id = ${matricula[0].anioId}::uuid
      ORDER BY l.periodo_id, (l.estado = 'pendiente') DESC, l.actualizado_en DESC
    `);
    if (result.rows.length === 0) return 0;
    const inserted = await deps.db.insert(_schema.libretas).values(result.rows.map((row)=>({
            matriculaId,
            periodoId: row.periodo_id,
            fechaLimite: row.fecha_limite
        }))).onConflictDoNothing().returning({
        id: _schema.libretas.id
    });
    return inserted.length;
}
async function eliminarPendientesAntesDeLimite(deps, matriculaId, fechaRetiro) {
    const deleted = await deps.db.delete(_schema.libretas).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.libretas.matriculaId, matriculaId), (0, _drizzleorm.eq)(_schema.libretas.estado, "pendiente"), (0, _drizzleorm.sql)`${_schema.libretas.fechaLimite} > ${fechaRetiro}::date`)).returning({
        id: _schema.libretas.id
    });
    return deleted.length;
}
async function listarDeSeccion(deps, calls, seccionId, periodoId) {
    const rows = await deps.db.select({
        matriculaId: _schema.matriculas.id,
        codigo: _schema.estudiantes.codigo,
        numeroDocumento: _schema.personas.numeroDocumento,
        nombres: _schema.personas.nombres,
        paterno: _schema.personas.apellidoPaterno,
        materno: _schema.personas.apellidoMaterno,
        seccionId: _schema.matriculas.seccionId,
        libretaId: _schema.libretas.id,
        estado: _schema.libretas.estado,
        fechaLimite: _schema.libretas.fechaLimite,
        estudianteId: _schema.estudiantes.id,
        estudiantePersonaId: _schema.estudiantes.personaId
    }).from(_schema.matriculas).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.matriculas.estudianteId, _schema.estudiantes.id)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.estudiantes.personaId, _schema.personas.id)).leftJoin(_schema.libretas, (0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.libretas.matriculaId, _schema.matriculas.id), (0, _drizzleorm.eq)(_schema.libretas.periodoId, periodoId))).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.seccionId, seccionId), (0, _drizzleorm.inArray)(_schema.matriculas.estado, [
        "matriculado",
        "culminado"
    ])));
    return calls.adjuntarUsuariosFamilia(rows);
}
async function listarCodigosOtrasSecciones(deps, anioId, seccionId) {
    const rows = await deps.db.select({
        matriculaId: _schema.matriculas.id,
        codigo: _schema.estudiantes.codigo,
        numeroDocumento: _schema.personas.numeroDocumento,
        nombres: _schema.personas.nombres,
        paterno: _schema.personas.apellidoPaterno,
        materno: _schema.personas.apellidoMaterno
    }).from(_schema.matriculas).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.matriculas.estudianteId, _schema.estudiantes.id)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.estudiantes.personaId, _schema.personas.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.anioAcademicoId, anioId), (0, _drizzleorm.inArray)(_schema.matriculas.estado, [
        "matriculado",
        "culminado"
    ]), (0, _drizzleorm.sql)`${_schema.matriculas.seccionId} <> ${seccionId}::uuid`));
    return rows.map((row)=>({
            matriculaId: row.matriculaId,
            codigo: row.codigo,
            numeroDocumento: row.numeroDocumento,
            nombreCompleto: (0, _shared.nombrePersona)(row.nombres, row.paterno, row.materno)
        }));
}
async function obtenerAlcance(deps, rolId) {
    const rows = await deps.db.select({
        alcance: _schema.libretaAlcances.alcance
    }).from(_schema.libretaAlcances).where((0, _drizzleorm.eq)(_schema.libretaAlcances.rolId, rolId)).limit(1);
    const alcance = rows[0]?.alcance;
    if (alcance === "tutoria" || alcance === "mis_secciones" || alcance === "colegio") {
        return alcance;
    }
    return null;
}
async function guardarAlcance(deps, calls, rolId, alcance, actorId) {
    const anterior = await calls.obtenerAlcance(rolId);
    await deps.db.insert(_schema.libretaAlcances).values({
        rolId,
        alcance,
        actualizadoPorId: actorId,
        actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
    }).onConflictDoUpdate({
        target: _schema.libretaAlcances.rolId,
        set: {
            alcance,
            actualizadoPorId: actorId,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }
    });
    return anterior;
}
async function listarAlcances(deps) {
    const rows = await deps.db.select({
        rolId: _schema.roles.id,
        rolNombre: _schema.roles.nombre,
        alcance: _schema.libretaAlcances.alcance
    }).from(_schema.roles).leftJoin(_schema.libretaAlcances, (0, _drizzleorm.eq)(_schema.libretaAlcances.rolId, _schema.roles.id)).where((0, _drizzleorm.eq)(_schema.roles.activo, true));
    return rows.flatMap((row)=>{
        let alcance = row.alcance;
        if (alcance !== "tutoria" && alcance !== "mis_secciones" && alcance !== "colegio") {
            const nombreNorm = row.rolNombre.toLowerCase();
            if (nombreNorm === "docente") {
                alcance = "tutoria";
            } else if ([
                "secretaria",
                "director",
                "subdirector"
            ].includes(nombreNorm)) {
                alcance = "colegio";
            } else {
                return [];
            }
        }
        return [
            {
                rolId: row.rolId,
                rolNombre: row.rolNombre,
                alcance
            }
        ];
    });
}
async function esTutorDeSeccion(deps, personaId, seccionId) {
    const rows = await deps.db.select({
        id: _schema.secciones.id
    }).from(_schema.secciones).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.secciones.tutorId, _schema.docentes.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.secciones.id, seccionId), (0, _drizzleorm.eq)(_schema.docentes.personaId, personaId), (0, _drizzleorm.isNull)(_schema.docentes.eliminadoEn))).limit(1);
    return rows.length > 0;
}
async function dictaEnSeccion(deps, personaId, seccionId) {
    const rows = await deps.db.select({
        id: _schema.cursosSeccion.id
    }).from(_schema.cursosSeccion).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.cursosSeccion.docenteId, _schema.docentes.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.cursosSeccion.seccionId, seccionId), (0, _drizzleorm.eq)(_schema.docentes.personaId, personaId), (0, _drizzleorm.isNull)(_schema.docentes.eliminadoEn))).limit(1);
    return rows.length > 0;
}

//# sourceMappingURL=anio-de-trabajo.js.map