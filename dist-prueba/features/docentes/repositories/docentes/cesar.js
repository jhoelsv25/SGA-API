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
    get cesar () {
        return cesar;
    },
    get contarCargaVigente () {
        return contarCargaVigente;
    },
    get obtenerResumen () {
        return obtenerResumen;
    },
    get reactivar () {
        return reactivar;
    }
});
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../../../core/database/schema");
const _retirorolutil = require("../../../../common/utils/retiro-rol.util");
const ROL_DOCENTE = "Docente";
async function cesar(deps, calls, id, fechaCese, actorId) {
    return deps.db.transaction(async (tx)=>{
        const [docenteRow] = await tx.select({
            id: _schema.docentes.id,
            personaId: _schema.docentes.personaId
        }).from(_schema.docentes).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.docentes.id, id), (0, _drizzleorm.isNull)(_schema.docentes.eliminadoEn))).limit(1);
        if (!docenteRow) return null;
        // 1. Cambiar estado a 'cesado' y registrar fechaCese
        await tx.update(_schema.docentes).set({
            estado: "cesado",
            fechaCese,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.docentes.id, id));
        // 2. Evaluar si la persona sigue vinculada por otra ficha vigente o por otro cargo
        const [otrasVinculaciones] = await tx.select({
            esEstudiante: (0, _drizzleorm.sql)`EXISTS(SELECT 1 FROM estudiantes e WHERE e.persona_id = ${docenteRow.personaId} AND e.eliminado_en IS NULL AND e.estado = 'activo')`,
            esApoderado: (0, _drizzleorm.sql)`EXISTS(SELECT 1 FROM apoderados a WHERE a.persona_id = ${docenteRow.personaId} AND a.eliminado_en IS NULL)`,
            tieneOtroCargo: (0, _drizzleorm.sql)`EXISTS(
            SELECT 1 FROM persona_cargos pc
            WHERE pc.persona_id = ${docenteRow.personaId} AND pc.vigente
              AND NOT EXISTS(
                SELECT 1 FROM cargo_roles_sugeridos crs
                JOIN roles r ON r.id = crs.rol_id
                WHERE crs.cargo_id = pc.cargo_id AND r.nombre = ${ROL_DOCENTE}
              )
          )`
        }).from(_schema.personas).where((0, _drizzleorm.eq)(_schema.personas.id, docenteRow.personaId));
        const sigueVinculada = otrasVinculaciones.esEstudiante || otrasVinculaciones.esApoderado || otrasVinculaciones.tieneOtroCargo;
        const [usuarioRow] = await tx.select({
            id: _schema.usuarios.id
        }).from(_schema.usuarios).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuarios.personaId, docenteRow.personaId), (0, _drizzleorm.isNull)(_schema.usuarios.eliminadoEn))).limit(1);
        // Solo se conserva la cuenta si le queda otro rol con el que ingresar
        const mantuvoCuentaActiva = sigueVinculada && (!usuarioRow || await (0, _retirorolutil.retirarRolConservandoCuenta)(tx, usuarioRow.id, ROL_DOCENTE, actorId));
        if (!mantuvoCuentaActiva) {
            // No tiene otras fichas: desactivar cuenta, anular credencial y finalizar cargo
            if (usuarioRow) {
                await tx.update(_schema.usuarios).set({
                    estado: "inactivo",
                    actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
                }).where((0, _drizzleorm.eq)(_schema.usuarios.id, usuarioRow.id));
            }
            // Anular credencial de marcación
            await tx.update(_schema.credenciales).set({
                activa: false,
                anuladaEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`,
                motivoAnulacion: "Cese de funciones docentes"
            }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.credenciales.personaId, docenteRow.personaId), (0, _drizzleorm.eq)(_schema.credenciales.activa, true)));
            // Finalizar cargo vigente
            await tx.update(_schema.personaCargos).set({
                vigente: false,
                fechaFin: fechaCese
            }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.personaCargos.personaId, docenteRow.personaId), (0, _drizzleorm.eq)(_schema.personaCargos.vigente, true)));
        }
        const docenteActualizado = await calls.findById(id);
        return {
            docente: docenteActualizado,
            mantuvoCuentaActiva
        };
    });
}
async function contarCargaVigente(deps, docenteId) {
    const result = await deps.db.execute((0, _drizzleorm.sql)`
      SELECT COUNT(*)::int AS total
      FROM cursos_seccion cs
      INNER JOIN secciones s ON s.id = cs.seccion_id
      INNER JOIN anios_academicos a ON a.id = s.anio_academico_id
      WHERE cs.docente_id = ${docenteId}
        AND a.estado IN ('en_curso', 'reabierto')
    `);
    return Number(result.rows?.[0]?.total ?? 0);
}
async function reactivar(deps, calls, id, actorId) {
    return deps.db.transaction(async (tx)=>{
        const [fila] = await tx.update(_schema.docentes).set({
            estado: "activo",
            fechaCese: null,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.docentes.id, id), (0, _drizzleorm.isNull)(_schema.docentes.eliminadoEn))).returning({
            personaId: _schema.docentes.personaId
        });
        if (!fila) return null;
        await tx.update(_schema.usuarios).set({
            estado: "activo",
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuarios.personaId, fila.personaId), (0, _drizzleorm.eq)(_schema.usuarios.estado, "inactivo"), (0, _drizzleorm.isNull)(_schema.usuarios.eliminadoEn)));
        // RF-002 V4: la ficha vigente lleva su rol; el cese pudo habérselo retirado
        const [cuenta] = await tx.select({
            id: _schema.usuarios.id
        }).from(_schema.usuarios).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuarios.personaId, fila.personaId), (0, _drizzleorm.isNull)(_schema.usuarios.eliminadoEn))).limit(1);
        const [rolDocente] = await tx.select({
            id: _schema.roles.id
        }).from(_schema.roles).where((0, _drizzleorm.eq)(_schema.roles.nombre, ROL_DOCENTE)).limit(1);
        if (cuenta && rolDocente) {
            const [yaLoTiene] = await tx.select({
                id: _schema.usuarioRoles.id
            }).from(_schema.usuarioRoles).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuarioRoles.usuarioId, cuenta.id), (0, _drizzleorm.eq)(_schema.usuarioRoles.rolId, rolDocente.id), (0, _drizzleorm.eq)(_schema.usuarioRoles.vigente, true))).limit(1);
            if (!yaLoTiene) {
                await tx.insert(_schema.usuarioRoles).values({
                    usuarioId: cuenta.id,
                    rolId: rolDocente.id,
                    asignadoPorId: actorId
                });
            }
        }
        return calls.findById(id);
    });
}
async function obtenerResumen(deps, query) {
    const condiciones = [
        (0, _drizzleorm.isNull)(_schema.docentes.eliminadoEn)
    ];
    if (query?.tipoContrato) {
        condiciones.push((0, _drizzleorm.eq)(_schema.docentes.tipoContrato, query.tipoContrato));
    }
    if (query?.estado) {
        condiciones.push((0, _drizzleorm.eq)(_schema.docentes.estado, query.estado));
    }
    if (query?.search && query.search.trim().length > 0) {
        const patron = `%${query.search.trim()}%`;
        condiciones.push((0, _drizzleorm.sql)`(
          ${_schema.personas.nombres} ILIKE ${patron}
          OR ${_schema.personas.apellidoPaterno} ILIKE ${patron}
          OR ${_schema.personas.apellidoMaterno} ILIKE ${patron}
          OR fn_nombre_coincide(${_schema.personas.apellidoPaterno}, ${_schema.personas.apellidoMaterno}, ${_schema.personas.nombres}, ${query.search})
          OR ${_schema.personas.numeroDocumento} ILIKE ${patron}
          OR ${_schema.docentes.codigo} ILIKE ${patron}
        )`);
    }
    const [row] = await deps.db.select({
        total: (0, _drizzleorm.sql)`COUNT(*)::int`,
        activos: (0, _drizzleorm.sql)`COUNT(*) FILTER (WHERE ${_schema.docentes.estado} = 'activo')::int`,
        licencia: (0, _drizzleorm.sql)`COUNT(*) FILTER (WHERE ${_schema.docentes.estado} = 'licencia')::int`,
        cesados: (0, _drizzleorm.sql)`COUNT(*) FILTER (WHERE ${_schema.docentes.estado} = 'cesado')::int`,
        nombrados: (0, _drizzleorm.sql)`COUNT(*) FILTER (WHERE ${_schema.docentes.tipoContrato} = 'nombrado')::int`,
        contratados: (0, _drizzleorm.sql)`COUNT(*) FILTER (WHERE ${_schema.docentes.tipoContrato} = 'contratado')::int`,
        practicantes: (0, _drizzleorm.sql)`COUNT(*) FILTER (WHERE ${_schema.docentes.tipoContrato} = 'practicante')::int`
    }).from(_schema.docentes).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.docentes.personaId, _schema.personas.id)).where((0, _drizzleorm.and)(...condiciones));
    return {
        total: Number(row?.total ?? 0),
        activos: Number(row?.activos ?? 0),
        licencia: Number(row?.licencia ?? 0),
        cesados: Number(row?.cesados ?? 0),
        nombrados: Number(row?.nombrados ?? 0),
        contratados: Number(row?.contratados ?? 0),
        practicantes: Number(row?.practicantes ?? 0)
    };
}

//# sourceMappingURL=cesar.js.map