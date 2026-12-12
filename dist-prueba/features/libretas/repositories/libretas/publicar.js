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
    get detalleSeccion () {
        return detalleSeccion;
    },
    get historial () {
        return historial;
    },
    get listarPeriodos () {
        return listarPeriodos;
    },
    get misLibretas () {
        return misLibretas;
    },
    get obtenerParaApertura () {
        return obtenerParaApertura;
    },
    get publicar () {
        return publicar;
    },
    get registrarPrimeraVista () {
        return registrarPrimeraVista;
    },
    get seguimiento () {
        return seguimiento;
    }
});
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../../../core/database/schema");
const _shared = require("./shared");
async function publicar(deps, items, actorId) {
    await deps.db.transaction(async (tx)=>{
        for (const item of items){
            if (item.esReemplazo) {
                await tx.update(_schema.libretaArchivos).set({
                    vigente: false
                }).where((0, _drizzleorm.eq)(_schema.libretaArchivos.libretaId, item.libretaId));
                await tx.update(_schema.libretas).set({
                    archivoUrl: item.archivoUrl,
                    codigoLeido: item.codigoLeido,
                    subidoPorId: actorId,
                    subidoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`,
                    actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
                }).where((0, _drizzleorm.eq)(_schema.libretas.id, item.libretaId));
            } else {
                await tx.update(_schema.libretas).set({
                    estado: item.estado,
                    archivoUrl: item.archivoUrl,
                    codigoLeido: item.codigoLeido,
                    subidoPorId: actorId,
                    subidoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`,
                    actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
                }).where((0, _drizzleorm.eq)(_schema.libretas.id, item.libretaId));
            }
            await tx.insert(_schema.libretaArchivos).values({
                libretaId: item.libretaId,
                nombreOriginal: item.nombreOriginal,
                archivoUrl: item.archivoUrl,
                tamanoBytes: item.tamanoBytes,
                asignacion: item.asignacion,
                vigente: true,
                motivo: item.motivo,
                subidoPorId: actorId
            });
        }
    });
}
async function seguimiento(deps, periodoId, seccionIds) {
    if (seccionIds && seccionIds.length === 0) return [];
    const filtroSeccion = seccionIds && seccionIds.length > 0 ? (0, _drizzleorm.inArray)(_schema.secciones.id, seccionIds) : undefined;
    const rows = await deps.db.select({
        seccionId: _schema.secciones.id,
        seccionNombre: _schema.secciones.nombre,
        gradoNombre: _schema.grados.nombre,
        estado: _schema.libretas.estado,
        vistoEn: _schema.libretas.vistoEn
    }).from(_schema.libretas).innerJoin(_schema.matriculas, (0, _drizzleorm.eq)(_schema.libretas.matriculaId, _schema.matriculas.id)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.matriculas.seccionId, _schema.secciones.id)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.secciones.gradoId, _schema.grados.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.libretas.periodoId, periodoId), filtroSeccion));
    const mapa = new Map();
    for (const row of rows){
        const actual = mapa.get(row.seccionId) ?? {
            seccionId: row.seccionId,
            seccionNombre: row.seccionNombre,
            gradoNombre: row.gradoNombre,
            aTiempo: 0,
            fueraDePlazo: 0,
            pendientes: 0,
            vistas: 0
        };
        if (row.estado === "a_tiempo") actual.aTiempo += 1;
        else if (row.estado === "fuera_de_plazo") actual.fueraDePlazo += 1;
        else actual.pendientes += 1;
        if (row.vistoEn) actual.vistas += 1;
        mapa.set(row.seccionId, actual);
    }
    return [
        ...mapa.values()
    ];
}
async function detalleSeccion(deps, seccionId, periodoId) {
    const rows = await deps.db.select({
        libretaId: _schema.libretas.id,
        matriculaId: _schema.matriculas.id,
        codigo: _schema.estudiantes.codigo,
        nombres: _schema.personas.nombres,
        paterno: _schema.personas.apellidoPaterno,
        materno: _schema.personas.apellidoMaterno,
        estado: _schema.libretas.estado,
        vistoEn: _schema.libretas.vistoEn,
        fechaLimite: _schema.libretas.fechaLimite
    }).from(_schema.libretas).innerJoin(_schema.matriculas, (0, _drizzleorm.eq)(_schema.libretas.matriculaId, _schema.matriculas.id)).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.matriculas.estudianteId, _schema.estudiantes.id)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.estudiantes.personaId, _schema.personas.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.libretas.periodoId, periodoId), (0, _drizzleorm.eq)(_schema.matriculas.seccionId, seccionId)));
    return rows.map((row)=>({
            libretaId: row.libretaId,
            matriculaId: row.matriculaId,
            codigo: row.codigo,
            nombreCompleto: (0, _shared.nombrePersona)(row.nombres, row.paterno, row.materno),
            estado: row.estado,
            vistoEn: row.vistoEn,
            fechaLimite: row.fechaLimite
        }));
}
async function misLibretas(deps, personaId, rol) {
    const esApoderado = rol.toLowerCase() === "apoderado";
    const base = deps.db.select({
        id: _schema.libretas.id,
        periodoId: _schema.libretas.periodoId,
        bimestre: _schema.periodosAcademicos.nombre,
        estado: _schema.libretas.estado,
        fechaLimite: _schema.libretas.fechaLimite,
        archivoUrl: _schema.libretas.archivoUrl,
        vistoEn: _schema.libretas.vistoEn,
        nombres: _schema.personas.nombres,
        paterno: _schema.personas.apellidoPaterno,
        materno: _schema.personas.apellidoMaterno
    }).from(_schema.libretas).innerJoin(_schema.matriculas, (0, _drizzleorm.eq)(_schema.libretas.matriculaId, _schema.matriculas.id)).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.matriculas.estudianteId, _schema.estudiantes.id)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.estudiantes.personaId, _schema.personas.id)).innerJoin(_schema.periodosAcademicos, (0, _drizzleorm.eq)(_schema.libretas.periodoId, _schema.periodosAcademicos.id));
    const rows = esApoderado ? await base.innerJoin(_schema.estudianteApoderados, (0, _drizzleorm.eq)(_schema.estudianteApoderados.estudianteId, _schema.estudiantes.id)).innerJoin(_schema.apoderados, (0, _drizzleorm.eq)(_schema.estudianteApoderados.apoderadoId, _schema.apoderados.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.apoderados.personaId, personaId), (0, _drizzleorm.isNull)(_schema.apoderados.eliminadoEn))) : await base.where((0, _drizzleorm.eq)(_schema.estudiantes.personaId, personaId));
    return rows.map((row)=>({
            id: row.id,
            periodoId: row.periodoId,
            bimestre: row.bimestre,
            estado: row.estado,
            fechaLimite: row.fechaLimite,
            archivoUrl: row.archivoUrl,
            vistoEn: row.vistoEn,
            estudianteNombre: (0, _shared.nombrePersona)(row.nombres, row.paterno, row.materno)
        }));
}
async function obtenerParaApertura(deps, libretaId) {
    const rows = await deps.db.select({
        id: _schema.libretas.id,
        estado: _schema.libretas.estado,
        bimestre: _schema.periodosAcademicos.nombre,
        archivoUrl: _schema.libretas.archivoUrl,
        vistoEn: _schema.libretas.vistoEn,
        seccionId: _schema.matriculas.seccionId,
        estudianteId: _schema.estudiantes.id,
        estudiantePersonaId: _schema.estudiantes.personaId
    }).from(_schema.libretas).innerJoin(_schema.matriculas, (0, _drizzleorm.eq)(_schema.libretas.matriculaId, _schema.matriculas.id)).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.matriculas.estudianteId, _schema.estudiantes.id)).innerJoin(_schema.periodosAcademicos, (0, _drizzleorm.eq)(_schema.libretas.periodoId, _schema.periodosAcademicos.id)).where((0, _drizzleorm.eq)(_schema.libretas.id, libretaId)).limit(1);
    const row = rows[0];
    if (!row) return null;
    const apoderadosRows = await deps.db.select({
        personaId: _schema.apoderados.personaId
    }).from(_schema.estudianteApoderados).innerJoin(_schema.apoderados, (0, _drizzleorm.eq)(_schema.estudianteApoderados.apoderadoId, _schema.apoderados.id)).where((0, _drizzleorm.eq)(_schema.estudianteApoderados.estudianteId, row.estudianteId));
    const vigente = row.archivoUrl ? await deps.db.select({
        nombre: _schema.libretaArchivos.nombreOriginal
    }).from(_schema.libretaArchivos).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.libretaArchivos.libretaId, libretaId), (0, _drizzleorm.eq)(_schema.libretaArchivos.vigente, true))).limit(1) : [];
    return {
        id: row.id,
        estado: row.estado,
        bimestre: row.bimestre,
        archivoUrl: row.archivoUrl,
        nombreArchivo: vigente[0]?.nombre ?? null,
        vistoEn: row.vistoEn,
        seccionId: row.seccionId,
        estudiantePersonaId: row.estudiantePersonaId,
        apoderadoPersonaIds: apoderadosRows.map((item)=>item.personaId)
    };
}
async function registrarPrimeraVista(deps, libretaId, usuarioId) {
    await deps.db.update(_schema.libretas).set({
        vistoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`,
        vistoPorId: usuarioId,
        actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
    }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.libretas.id, libretaId), (0, _drizzleorm.isNull)(_schema.libretas.vistoEn)));
}
async function historial(deps, libretaId) {
    const rows = await deps.db.select({
        id: _schema.libretaArchivos.id,
        nombreOriginal: _schema.libretaArchivos.nombreOriginal,
        asignacion: _schema.libretaArchivos.asignacion,
        vigente: _schema.libretaArchivos.vigente,
        motivo: _schema.libretaArchivos.motivo,
        subidoEn: _schema.libretaArchivos.subidoEn,
        nombres: _schema.personas.nombres,
        paterno: _schema.personas.apellidoPaterno,
        materno: _schema.personas.apellidoMaterno
    }).from(_schema.libretaArchivos).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.libretaArchivos.subidoPorId, _schema.usuarios.id)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.personas.id)).where((0, _drizzleorm.eq)(_schema.libretaArchivos.libretaId, libretaId)).orderBy((0, _drizzleorm.sql)`${_schema.libretaArchivos.subidoEn} DESC`);
    return rows.map((row)=>({
            id: row.id,
            nombreOriginal: row.nombreOriginal,
            asignacion: row.asignacion === "manual" ? "manual" : "automatica",
            vigente: row.vigente,
            motivo: row.motivo,
            subidoPorNombre: (0, _shared.nombrePersona)(row.nombres, row.paterno, row.materno),
            subidoEn: row.subidoEn
        }));
}
async function listarPeriodos(deps, anioId) {
    const periodos = await deps.db.select({
        id: _schema.periodosAcademicos.id,
        nombre: _schema.periodosAcademicos.nombre,
        anioAcademicoId: _schema.periodosAcademicos.anioAcademicoId,
        fechaInicio: _schema.periodosAcademicos.fechaInicio,
        fechaFin: _schema.periodosAcademicos.fechaFin
    }).from(_schema.periodosAcademicos).where((0, _drizzleorm.eq)(_schema.periodosAcademicos.anioAcademicoId, anioId)).orderBy(_schema.periodosAcademicos.numero);
    const fechas = await deps.db.select({
        periodoId: _schema.libretas.periodoId,
        fechaLimite: _schema.libretas.fechaLimite,
        estado: _schema.libretas.estado
    }).from(_schema.libretas).innerJoin(_schema.matriculas, (0, _drizzleorm.eq)(_schema.libretas.matriculaId, _schema.matriculas.id)).where((0, _drizzleorm.eq)(_schema.matriculas.anioAcademicoId, anioId));
    return periodos.map((periodo)=>{
        const delPeriodo = fechas.filter((item)=>item.periodoId === periodo.id);
        const pendiente = delPeriodo.find((item)=>item.estado === "pendiente");
        return {
            ...periodo,
            fechaLimite: pendiente?.fechaLimite ?? delPeriodo[0]?.fechaLimite ?? null
        };
    });
}

//# sourceMappingURL=publicar.js.map