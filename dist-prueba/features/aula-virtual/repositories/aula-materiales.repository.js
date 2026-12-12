"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AulaMaterialesRepository", {
    enumerable: true,
    get: function() {
        return AulaMaterialesRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
const _aulasharedhelper = require("./aula-shared.helper");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}
function _ts_param(paramIndex, decorator) {
    return function(target, key) {
        decorator(target, key, paramIndex);
    };
}
let AulaMaterialesRepository = class AulaMaterialesRepository {
    async listarUnidades(cursoSeccionId, soloPublicadas) {
        return this.db.select().from(_schema.unidadesAprendizaje).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.unidadesAprendizaje.cursoSeccionId, cursoSeccionId), soloPublicadas ? (0, _drizzleorm.eq)(_schema.unidadesAprendizaje.publicada, true) : undefined)).orderBy((0, _drizzleorm.asc)(_schema.unidadesAprendizaje.orden), (0, _drizzleorm.asc)(_schema.unidadesAprendizaje.creadoEn));
    }
    async findUnidad(unidadId) {
        const [fila] = await this.db.select().from(_schema.unidadesAprendizaje).where((0, _drizzleorm.eq)(_schema.unidadesAprendizaje.id, unidadId)).limit(1);
        return fila ?? null;
    }
    async siguienteOrdenUnidad(cursoSeccionId) {
        const [fila] = await this.db.select({
            maximo: (0, _drizzleorm.max)(_schema.unidadesAprendizaje.orden)
        }).from(_schema.unidadesAprendizaje).where((0, _drizzleorm.eq)(_schema.unidadesAprendizaje.cursoSeccionId, cursoSeccionId));
        return (fila?.maximo ?? 0) + 1;
    }
    async crearUnidad(datos) {
        const [fila] = await this.db.insert(_schema.unidadesAprendizaje).values(datos).returning();
        return fila;
    }
    async actualizarUnidad(unidadId, datos) {
        const [fila] = await this.db.update(_schema.unidadesAprendizaje).set({
            ...datos,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.unidadesAprendizaje.id, unidadId)).returning();
        return fila;
    }
    async listarMateriales(cursoSeccionId, opciones) {
        const filas = await this.db.select(_aulasharedhelper.columnasMaterial).from(_schema.materiales).innerJoin(_schema.unidadesAprendizaje, (0, _drizzleorm.eq)(_schema.unidadesAprendizaje.id, _schema.materiales.unidadId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.unidadesAprendizaje.cursoSeccionId, cursoSeccionId), opciones.soloPublicados ? (0, _drizzleorm.and)((0, _drizzleorm.isNotNull)(_schema.materiales.publicadoEn), (0, _drizzleorm.eq)(_schema.materiales.vigente, true), (0, _drizzleorm.eq)(_schema.materiales.visible, true)) : (0, _drizzleorm.eq)(_schema.materiales.vigente, true))).orderBy((0, _drizzleorm.asc)(_schema.materiales.orden), (0, _drizzleorm.asc)(_schema.materiales.creadoEn));
        return filas.map(_aulasharedhelper.aMaterial);
    }
    async findMaterial(materialId) {
        const [fila] = await this.db.select(_aulasharedhelper.columnasMaterial).from(_schema.materiales).innerJoin(_schema.unidadesAprendizaje, (0, _drizzleorm.eq)(_schema.unidadesAprendizaje.id, _schema.materiales.unidadId)).where((0, _drizzleorm.eq)(_schema.materiales.id, materialId)).limit(1);
        return fila ? (0, _aulasharedhelper.aMaterial)(fila) : null;
    }
    async requerirMaterial(materialId) {
        const material = await this.findMaterial(materialId);
        if (!material) throw new Error(`Material ${materialId} no encontrado tras su registro.`);
        return material;
    }
    async siguienteOrdenMaterial(unidadId) {
        const [fila] = await this.db.select({
            maximo: (0, _drizzleorm.max)(_schema.materiales.orden)
        }).from(_schema.materiales).where((0, _drizzleorm.eq)(_schema.materiales.unidadId, unidadId));
        return (fila?.maximo ?? 0) + 1;
    }
    async crearMaterial(datos) {
        const [creado] = await this.db.insert(_schema.materiales).values({
            unidadId: datos.unidadId,
            publicadoPorId: datos.docenteId,
            titulo: datos.titulo,
            descripcion: datos.descripcion,
            tipo: datos.tipo,
            horarioId: datos.horarioId,
            esPlanificado: datos.esPlanificado,
            fechaCongelada: datos.fechaCongelada,
            fechaProgramada: datos.fechaProgramada,
            orden: datos.orden
        }).returning({
            id: _schema.materiales.id
        });
        return this.requerirMaterial(creado.id);
    }
    async actualizarMaterial(materialId, datos) {
        await this.db.update(_schema.materiales).set({
            ...datos,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.materiales.id, materialId));
        return this.requerirMaterial(materialId);
    }
    async publicarMaterial(materialId, contenido, publicadoEn, actorId) {
        await this.db.transaction(async (tx)=>{
            await tx.insert(_schema.materialVersiones).values({
                materialId,
                url: contenido.url,
                archivoNombre: contenido.archivoNombre,
                archivoTamanoBytes: contenido.archivoTamanoBytes,
                creadoPorId: actorId
            });
            await tx.update(_schema.materiales).set({
                url: contenido.url,
                archivoNombre: contenido.archivoNombre,
                archivoTamanoBytes: contenido.archivoTamanoBytes,
                adjuntos: contenido.adjuntos ?? [],
                publicadoEn,
                actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
            }).where((0, _drizzleorm.eq)(_schema.materiales.id, materialId));
        });
        return this.requerirMaterial(materialId);
    }
    async reemplazarContenido(materialId, contenido, actorId) {
        await this.db.transaction(async (tx)=>{
            await tx.update(_schema.materialVersiones).set({
                vigente: false
            }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.materialVersiones.materialId, materialId), (0, _drizzleorm.eq)(_schema.materialVersiones.vigente, true)));
            await tx.insert(_schema.materialVersiones).values({
                materialId,
                url: contenido.url,
                archivoNombre: contenido.archivoNombre,
                archivoTamanoBytes: contenido.archivoTamanoBytes,
                creadoPorId: actorId
            });
            await tx.update(_schema.materiales).set({
                url: contenido.url,
                archivoNombre: contenido.archivoNombre,
                archivoTamanoBytes: contenido.archivoTamanoBytes,
                adjuntos: contenido.adjuntos ?? [],
                actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
            }).where((0, _drizzleorm.eq)(_schema.materiales.id, materialId));
        });
        return this.requerirMaterial(materialId);
    }
    async retirarMaterial(materialId) {
        await this.db.update(_schema.materiales).set({
            vigente: false,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.materiales.id, materialId));
    }
    async findHorario(horarioId) {
        const [fila] = await this.db.select({
            id: _schema.horarios.id,
            cursoSeccionId: _schema.horarios.cursoSeccionId,
            diaSemana: _schema.horarios.diaSemana,
            horaInicio: _schema.horarios.horaInicio,
            horaFin: _schema.horarios.horaFin,
            tipoBloque: _schema.horarios.tipoBloque
        }).from(_schema.horarios).where((0, _drizzleorm.eq)(_schema.horarios.id, horarioId)).limit(1);
        return fila ?? null;
    }
    async bloquesDelCurso(cursoSeccionId) {
        return this.db.select({
            id: _schema.horarios.id,
            cursoSeccionId: _schema.horarios.cursoSeccionId,
            diaSemana: _schema.horarios.diaSemana,
            horaInicio: _schema.horarios.horaInicio,
            horaFin: _schema.horarios.horaFin,
            tipoBloque: _schema.horarios.tipoBloque
        }).from(_schema.horarios).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.horarios.cursoSeccionId, cursoSeccionId), (0, _drizzleorm.eq)(_schema.horarios.tipoBloque, "clase"))).orderBy((0, _drizzleorm.asc)(_schema.horarios.diaSemana), (0, _drizzleorm.asc)(_schema.horarios.horaInicio));
    }
    /** La sesión (RF-011) se enlaza por bloque y fecha: no depende de cuándo se genere. */ async findSesionDeBloque(horarioId, fecha) {
        const [fila] = await this.db.select({
            id: _schema.sesionesClase.id,
            fecha: _schema.sesionesClase.fecha,
            tema: _schema.sesionesClase.tema
        }).from(_schema.sesionesClase).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.sesionesClase.horarioId, horarioId), (0, _drizzleorm.eq)(_schema.sesionesClase.fecha, fecha))).limit(1);
        return fila ?? null;
    }
    async findSolicitudAbierta(materialId) {
        const [fila] = await this.db.select({
            id: _schema.materialCambiosFecha.id
        }).from(_schema.materialCambiosFecha).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.materialCambiosFecha.materialId, materialId), (0, _drizzleorm.eq)(_schema.materialCambiosFecha.estado, "solicitada"))).limit(1);
        return fila ?? null;
    }
    async crearSolicitud(datos) {
        const [fila] = await this.db.insert(_schema.materialCambiosFecha).values(datos).returning({
            id: _schema.materialCambiosFecha.id
        });
        return fila;
    }
    consultaSolicitudes() {
        return this.db.select({
            id: _schema.materialCambiosFecha.id,
            materialId: _schema.materialCambiosFecha.materialId,
            materialTitulo: _schema.materiales.titulo,
            cursoSeccionId: _schema.unidadesAprendizaje.cursoSeccionId,
            cursoNombre: _schema.cursos.nombre,
            seccionNombre: _aulasharedhelper.seccionNombreSql,
            docenteNombre: (0, _aulasharedhelper.nombreSql)(_schema.personas),
            fechaAnterior: _schema.materialCambiosFecha.fechaAnterior,
            fechaSolicitada: _schema.materialCambiosFecha.fechaSolicitada,
            motivo: _schema.materialCambiosFecha.motivo,
            estado: _schema.materialCambiosFecha.estado,
            solicitadoPorId: _schema.materialCambiosFecha.solicitadoPorId,
            solicitadoEn: _schema.materialCambiosFecha.solicitadoEn,
            resueltoEn: _schema.materialCambiosFecha.resueltoEn,
            respuesta: _schema.materialCambiosFecha.respuesta
        }).from(_schema.materialCambiosFecha).innerJoin(_schema.materiales, (0, _drizzleorm.eq)(_schema.materiales.id, _schema.materialCambiosFecha.materialId)).innerJoin(_schema.unidadesAprendizaje, (0, _drizzleorm.eq)(_schema.unidadesAprendizaje.id, _schema.materiales.unidadId)).innerJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.cursosSeccion.id, _schema.unidadesAprendizaje.cursoSeccionId)).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursos.id, _schema.cursosSeccion.cursoId)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.cursosSeccion.seccionId)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.grados.id, _schema.secciones.gradoId)).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.docentes.id, _schema.materiales.publicadoPorId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.docentes.personaId));
    }
    async findSolicitud(solicitudId) {
        const [fila] = await this.consultaSolicitudes().where((0, _drizzleorm.eq)(_schema.materialCambiosFecha.id, solicitudId)).limit(1);
        return fila ? {
            ...fila,
            estado: fila.estado
        } : null;
    }
    async listarSolicitudes(filtro) {
        const filas = await this.consultaSolicitudes().where((0, _drizzleorm.and)(filtro.estado ? (0, _drizzleorm.eq)(_schema.materialCambiosFecha.estado, filtro.estado) : undefined, filtro.solicitadoPorId ? (0, _drizzleorm.eq)(_schema.materialCambiosFecha.solicitadoPorId, filtro.solicitadoPorId) : undefined, filtro.anioAcademicoId ? (0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, filtro.anioAcademicoId) : undefined)).orderBy((0, _drizzleorm.desc)(_schema.materialCambiosFecha.solicitadoEn));
        return filas.map((fila)=>({
                ...fila,
                estado: fila.estado
            }));
    }
    async historialCambiosFecha(materialId) {
        const filas = await this.db.select({
            id: _schema.materialCambiosFecha.id,
            fechaAnterior: _schema.materialCambiosFecha.fechaAnterior,
            fechaSolicitada: _schema.materialCambiosFecha.fechaSolicitada,
            motivo: _schema.materialCambiosFecha.motivo,
            estado: _schema.materialCambiosFecha.estado,
            solicitadoEn: _schema.materialCambiosFecha.solicitadoEn,
            resueltoEn: _schema.materialCambiosFecha.resueltoEn,
            respuesta: _schema.materialCambiosFecha.respuesta
        }).from(_schema.materialCambiosFecha).where((0, _drizzleorm.eq)(_schema.materialCambiosFecha.materialId, materialId)).orderBy((0, _drizzleorm.desc)(_schema.materialCambiosFecha.solicitadoEn));
        return filas.map((fila)=>({
                ...fila,
                estado: fila.estado
            }));
    }
    async aprobarSolicitud(solicitudId, resueltoPorId, respuesta) {
        await this.db.transaction(async (tx)=>{
            const [solicitud] = await tx.update(_schema.materialCambiosFecha).set({
                estado: "aprobada",
                resueltoPorId,
                resueltoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`,
                respuesta
            }).where((0, _drizzleorm.eq)(_schema.materialCambiosFecha.id, solicitudId)).returning({
                materialId: _schema.materialCambiosFecha.materialId,
                fechaSolicitada: _schema.materialCambiosFecha.fechaSolicitada
            });
            await tx.update(_schema.materiales).set({
                fechaProgramada: solicitud.fechaSolicitada,
                actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
            }).where((0, _drizzleorm.eq)(_schema.materiales.id, solicitud.materialId));
        });
    }
    async rechazarSolicitud(solicitudId, resueltoPorId, respuesta) {
        await this.db.update(_schema.materialCambiosFecha).set({
            estado: "rechazada",
            resueltoPorId,
            resueltoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`,
            respuesta
        }).where((0, _drizzleorm.eq)(_schema.materialCambiosFecha.id, solicitudId));
    }
    async seguimiento(periodoId, hoy) {
        const publicadoDia = (0, _drizzleorm.sql)`(${_schema.materiales.publicadoEn})::date`;
        const aTiempo = (0, _drizzleorm.sql)`COUNT(*) FILTER (WHERE ${_schema.materiales.publicadoEn} IS NOT NULL AND ${publicadoDia} <= ${_schema.materiales.fechaProgramada})::int`;
        const fuera = (0, _drizzleorm.sql)`COUNT(*) FILTER (WHERE ${_schema.materiales.publicadoEn} IS NOT NULL AND ${publicadoDia} > ${_schema.materiales.fechaProgramada})::int`;
        const noPublicados = (0, _drizzleorm.sql)`COUNT(*) FILTER (WHERE ${_schema.materiales.publicadoEn} IS NULL AND ${_schema.materiales.fechaProgramada} < ${hoy}::date)::int`;
        const pendientes = (0, _drizzleorm.sql)`(
      SELECT COUNT(*)::int FROM ${_schema.materialCambiosFecha} s
      JOIN ${_schema.materiales} m2 ON m2.id = s.material_id
      JOIN ${_schema.unidadesAprendizaje} u2 ON u2.id = m2.unidad_id
      WHERE s.estado = 'solicitada' AND u2.periodo_id = ${periodoId}
        AND u2.curso_seccion_id = ${_schema.unidadesAprendizaje.cursoSeccionId})`;
        return this.db.select({
            docenteId: _schema.docentes.id,
            docenteNombre: (0, _aulasharedhelper.nombreSql)(_schema.personas),
            cursoSeccionId: _schema.cursosSeccion.id,
            cursoNombre: _schema.cursos.nombre,
            seccionNombre: _aulasharedhelper.seccionNombreSql,
            planificados: (0, _drizzleorm.sql)`COUNT(*)::int`,
            aTiempo,
            fueraDePlazo: fuera,
            noPublicados,
            solicitudesPendientes: pendientes
        }).from(_schema.materiales).innerJoin(_schema.unidadesAprendizaje, (0, _drizzleorm.eq)(_schema.unidadesAprendizaje.id, _schema.materiales.unidadId)).innerJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.cursosSeccion.id, _schema.unidadesAprendizaje.cursoSeccionId)).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursos.id, _schema.cursosSeccion.cursoId)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.cursosSeccion.seccionId)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.grados.id, _schema.secciones.gradoId)).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.docentes.id, _schema.materiales.publicadoPorId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.docentes.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.unidadesAprendizaje.periodoId, periodoId), (0, _drizzleorm.eq)(_schema.materiales.esPlanificado, true))).groupBy(_schema.docentes.id, _schema.personas.id, _schema.cursosSeccion.id, _schema.cursos.id, _schema.grados.id, _schema.secciones.id, _schema.unidadesAprendizaje.cursoSeccionId).orderBy((0, _drizzleorm.asc)(_schema.personas.apellidoPaterno), (0, _drizzleorm.asc)(_schema.cursos.nombre));
    }
    constructor(db){
        this.db = db;
    }
};
AulaMaterialesRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], AulaMaterialesRepository);

//# sourceMappingURL=aula-materiales.repository.js.map