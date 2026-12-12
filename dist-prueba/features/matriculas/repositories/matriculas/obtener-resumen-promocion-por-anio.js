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
    get desactivarEstudianteYCredenciales () {
        return desactivarEstudianteYCredenciales;
    },
    get findMatriculas () {
        return findMatriculas;
    },
    get getDatosConstancia () {
        return getDatosConstancia;
    },
    get obtenerEstudiantesCulminadosSeccion () {
        return obtenerEstudiantesCulminadosSeccion;
    },
    get obtenerResumenPromocionPorAnio () {
        return obtenerResumenPromocionPorAnio;
    }
});
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../../../core/database/schema");
const _utils = require("../../../../common/utils");
const _retirorolutil = require("../../../../common/utils/retiro-rol.util");
async function obtenerResumenPromocionPorAnio(deps, anioOrigenId, anioDestinoId) {
    const yaMatriculadoExpr = anioDestinoId ? (0, _drizzleorm.sql)`EXISTS(
          SELECT 1 FROM matriculas m2
          WHERE m2.estudiante_id = ${_schema.estudiantes.id}
            AND m2.anio_academico_id = ${anioDestinoId}
        )` : (0, _drizzleorm.sql)`false`;
    const rows = await deps.db.select({
        seccionId: _schema.secciones.id,
        gradoNumero: _schema.grados.numero,
        gradoNombre: _schema.grados.nombre,
        nombre: _schema.secciones.nombre,
        totalCulminados: (0, _drizzleorm.count)((0, _drizzleorm.sql)`CASE WHEN ${_schema.matriculas.estado} = 'culminado' THEN 1 END`),
        yaMatriculadosDestino: (0, _drizzleorm.count)((0, _drizzleorm.sql)`CASE WHEN ${_schema.matriculas.estado} = 'culminado' AND (${yaMatriculadoExpr}) THEN 1 END`),
        yaEgresados: (0, _drizzleorm.count)((0, _drizzleorm.sql)`CASE WHEN ${_schema.matriculas.estado} = 'culminado' AND ${_schema.estudiantes.estado} = 'egresado' THEN 1 END`),
        pendientes: (0, _drizzleorm.count)((0, _drizzleorm.sql)`CASE WHEN ${_schema.matriculas.estado} = 'culminado' AND ${_schema.estudiantes.estado} = 'activo' AND NOT (${yaMatriculadoExpr}) THEN 1 END`)
    }).from(_schema.secciones).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.secciones.gradoId, _schema.grados.id)).leftJoin(_schema.matriculas, (0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.seccionId, _schema.secciones.id), (0, _drizzleorm.eq)(_schema.matriculas.estado, "culminado"))).leftJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.matriculas.estudianteId, _schema.estudiantes.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, anioOrigenId), (0, _drizzleorm.eq)(_schema.secciones.estado, "activa"))).groupBy(_schema.secciones.id, _schema.grados.numero, _schema.grados.nombre, _schema.secciones.nombre).orderBy(_schema.grados.numero, _schema.secciones.nombre);
    return rows.map((r)=>({
            seccionId: r.seccionId,
            gradoNumero: r.gradoNumero,
            gradoNombre: r.gradoNombre,
            nombre: r.nombre,
            totalCulminados: Number(r.totalCulminados) || 0,
            yaMatriculadosDestino: Number(r.yaMatriculadosDestino) || 0,
            yaEgresados: Number(r.yaEgresados) || 0,
            pendientes: Number(r.pendientes) || 0
        }));
}
async function desactivarEstudianteYCredenciales(deps, estudianteId, nuevoEstado, actorId) {
    await deps.db.transaction(async (tx)=>{
        const [est] = await tx.update(_schema.estudiantes).set({
            estado: nuevoEstado,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.estudiantes.id, estudianteId)).returning({
            personaId: _schema.estudiantes.personaId
        });
        if (!est) return;
        await tx.update(_schema.credenciales).set({
            activa: false,
            anuladaEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`,
            motivoAnulacion: `Estudiante ${nuevoEstado} del colegio`
        }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.credenciales.personaId, est.personaId), (0, _drizzleorm.eq)(_schema.credenciales.activa, true)));
        const [cuenta] = await tx.select({
            id: _schema.usuarios.id,
            tieneOtraFicha: (0, _drizzleorm.sql)`(
            EXISTS(SELECT 1 FROM apoderados a WHERE a.persona_id = ${est.personaId} AND a.eliminado_en IS NULL)
            OR EXISTS(SELECT 1 FROM docentes d WHERE d.persona_id = ${est.personaId} AND d.eliminado_en IS NULL AND d.estado IN ('activo', 'licencia'))
          )`
        }).from(_schema.usuarios).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuarios.personaId, est.personaId), (0, _drizzleorm.isNull)(_schema.usuarios.eliminadoEn))).limit(1);
        if (!cuenta) return;
        // RF-009 V2: con otra ficha vigente y otro rol, la cuenta se conserva
        const conservaCuenta = cuenta.tieneOtraFicha && await (0, _retirorolutil.retirarRolConservandoCuenta)(tx, cuenta.id, "Estudiante", actorId);
        if (!conservaCuenta) {
            await tx.update(_schema.usuarios).set({
                estado: "inactivo",
                actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
            }).where((0, _drizzleorm.eq)(_schema.usuarios.id, cuenta.id));
        }
    });
}
async function findMatriculas(deps, query) {
    const limit = query?.limit && query.limit > 0 ? query.limit : 20;
    const decodedCursor = (0, _utils.decodeCursor)(query?.cursor);
    const payload = {
        anioAcademicoId: query?.anioAcademicoId || null,
        gradoId: query?.gradoId || null,
        seccionId: query?.seccionId || null,
        tipo: query?.tipo || null,
        estado: query?.estado || null,
        search: query?.search?.trim() || null,
        cursorCreadoEn: decodedCursor?.creadoEn || null,
        cursorId: decodedCursor?.id || null,
        limit
    };
    const result = await deps.db.execute((0, _drizzleorm.sql)`
      SELECT fn_consultar_matriculas(${JSON.stringify(payload)}::jsonb) AS resultado
    `);
    const jsonResult = result.rows?.[0]?.resultado ?? {};
    const data = jsonResult.data ?? [];
    const hasMore = Boolean(jsonResult.hasMore);
    const nextCursor = hasMore && jsonResult.nextCursorId && jsonResult.nextCursorCreadoEn != null ? (0, _utils.encodeCursor)({
        creadoEn: jsonResult.nextCursorCreadoEn,
        id: jsonResult.nextCursorId
    }) : null;
    return {
        data,
        nextCursor,
        hasMore,
        limit
    };
}
async function obtenerEstudiantesCulminadosSeccion(deps, seccionOrigenId) {
    const rows = await deps.db.select({
        id: _schema.estudiantes.id,
        personaId: _schema.estudiantes.personaId,
        codigo: _schema.estudiantes.codigo,
        estado: _schema.estudiantes.estado,
        nombres: _schema.personas.nombres,
        apellidoPaterno: _schema.personas.apellidoPaterno,
        apellidoMaterno: _schema.personas.apellidoMaterno,
        numeroDocumento: _schema.personas.numeroDocumento,
        tipoDocumento: _schema.personas.tipoDocumento
    }).from(_schema.matriculas).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.matriculas.estudianteId, _schema.estudiantes.id)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.estudiantes.personaId, _schema.personas.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.seccionId, seccionOrigenId), (0, _drizzleorm.eq)(_schema.matriculas.estado, "culminado"))).orderBy(_schema.personas.apellidoPaterno, _schema.personas.apellidoMaterno, _schema.personas.nombres);
    return rows;
}
async function getDatosConstancia(deps, matriculaId) {
    const [row] = await deps.db.select({
        codigoMatricula: _schema.matriculas.codigo,
        fechaMatricula: _schema.matriculas.fechaMatricula,
        tipoMatricula: _schema.matriculas.tipo,
        anioEscolar: _schema.aniosAcademicos.anio,
        gradoNumero: _schema.grados.numero,
        gradoNombre: _schema.grados.nombre,
        seccionNombre: _schema.secciones.nombre,
        estudianteCodigo: _schema.estudiantes.codigo,
        estudianteNombres: _schema.personas.nombres,
        estudianteApellidoPaterno: _schema.personas.apellidoPaterno,
        estudianteApellidoMaterno: _schema.personas.apellidoMaterno,
        estudianteTipoDocumento: _schema.personas.tipoDocumento,
        estudianteNumeroDocumento: _schema.personas.numeroDocumento,
        estudianteFechaNacimiento: _schema.personas.fechaNacimiento
    }).from(_schema.matriculas).innerJoin(_schema.aniosAcademicos, (0, _drizzleorm.eq)(_schema.matriculas.anioAcademicoId, _schema.aniosAcademicos.id)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.matriculas.seccionId, _schema.secciones.id)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.secciones.gradoId, _schema.grados.id)).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.matriculas.estudianteId, _schema.estudiantes.id)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.estudiantes.personaId, _schema.personas.id)).where((0, _drizzleorm.eq)(_schema.matriculas.id, matriculaId)).limit(1);
    if (!row) return null;
    // Obtener datos institucionales
    const [inst] = await deps.db.select({
        nombre: _schema.institucion.nombre,
        codigoModular: _schema.institucion.codigoModular,
        direccion: _schema.institucion.direccion,
        telefono: _schema.institucion.telefono,
        correo: _schema.institucion.correo,
        ugel: _schema.institucion.ugel,
        dre: _schema.institucion.dre,
        director: _schema.institucion.director,
        logoUrl: _schema.institucion.logoUrl,
        distrito: _schema.institucion.distrito,
        provincia: _schema.institucion.provincia,
        departamento: _schema.institucion.departamento
    }).from(_schema.institucion).limit(1);
    return {
        codigoMatricula: row.codigoMatricula,
        fechaMatricula: row.fechaMatricula,
        tipoMatricula: row.tipoMatricula,
        anioEscolar: row.anioEscolar,
        gradoNumero: row.gradoNumero,
        gradoNombre: row.gradoNombre,
        seccionNombre: row.seccionNombre,
        estudiante: {
            codigo: row.estudianteCodigo,
            nombres: row.estudianteNombres,
            apellidos: `${row.estudianteApellidoPaterno} ${row.estudianteApellidoMaterno ?? ""}`.trim(),
            tipoDocumento: row.estudianteTipoDocumento,
            numeroDocumento: row.estudianteNumeroDocumento,
            fechaNacimiento: row.estudianteFechaNacimiento
        },
        institucion: {
            nombre: inst?.nombre || "I.E. De Mujeres Nuestra Señora del Carmen",
            codigoModular: inst?.codigoModular || null,
            direccion: inst?.direccion || null,
            telefono: inst?.telefono || null,
            correo: inst?.correo || null,
            ugel: inst?.ugel || null,
            dre: inst?.dre || null,
            director: inst?.director || null,
            logoUrl: inst?.logoUrl || null,
            distrito: inst?.distrito || null,
            provincia: inst?.provincia || null,
            departamento: inst?.departamento || null
        }
    };
}

//# sourceMappingURL=obtener-resumen-promocion-por-anio.js.map