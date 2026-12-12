"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SesionesJustificacionesRepository", {
    enumerable: true,
    get: function() {
        return SesionesJustificacionesRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _pgcore = require("drizzle-orm/pg-core");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
const _sesionessharedhelper = require("./sesiones-shared.helper");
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
const personaResolutor = (0, _pgcore.alias)(_schema.personas, "persona_resolutor");
let SesionesJustificacionesRepository = class SesionesJustificacionesRepository {
    async solicitarJustificacion(id, datos) {
        await this.db.update(_schema.sesionesClase).set({
            justificacionEstado: "solicitada",
            justificacion: datos.motivo,
            justificacionMotivoCodigo: datos.motivoCodigo,
            justificacionDocumentoUrl: datos.documentoUrl,
            justificacionArchivoUrl: datos.archivoUrl,
            justificacionSolicitadaEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`,
            justificacionComentario: null,
            justificacionRevisadaEn: null,
            justificacionRevisadaPorId: null,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.sesionesClase.id, id));
    }
    /** Resuelve la solicitud y, en la misma transacción, la deja en el historial. */ async resolverJustificacion(id, estado, usuarioId, comentario, rol) {
        await this.db.transaction(async (tx)=>{
            const [sesion] = await tx.update(_schema.sesionesClase).set({
                justificacionEstado: estado,
                justificacionComentario: comentario,
                justificacionRevisadaPorId: usuarioId,
                justificacionRevisadaEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`,
                // La justificación aprobada quita los minutos que se perdieron por no firmar.
                ...estado === "aprobada" ? {
                    estado: "justificada",
                    minutosPerdidos: 0
                } : {},
                actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
            }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.sesionesClase.id, id), (0, _drizzleorm.eq)(_schema.sesionesClase.justificacionEstado, "solicitada"))).returning({
                motivoCodigo: _schema.sesionesClase.justificacionMotivoCodigo,
                motivo: _schema.sesionesClase.justificacion,
                documentoUrl: _schema.sesionesClase.justificacionDocumentoUrl,
                archivoUrl: _schema.sesionesClase.justificacionArchivoUrl,
                solicitadaEn: _schema.sesionesClase.justificacionSolicitadaEn
            });
            if (!sesion) return;
            await tx.insert(_schema.justificacionesSesionHistorial).values({
                ...sesion,
                sesionClaseId: id,
                estado,
                resueltaPorId: usuarioId,
                resueltaRol: rol,
                comentario
            });
        });
    }
    /** Resoluciones de la más reciente a la más antigua, con fecha y hora de Lima. */ async historialJustificaciones(filtros) {
        const h = _schema.justificacionesSesionHistorial;
        // La columna guarda la hora de la sesión de la base; se convierte a la del colegio.
        const enLima = (0, _drizzleorm.sql)`((${h.resueltaEn} AT TIME ZONE current_setting('TimeZone')) AT TIME ZONE 'America/Lima')`;
        const filas = await this.db.select({
            id: h.id,
            sesionId: h.sesionClaseId,
            estado: h.estado,
            fechaResolucion: (0, _drizzleorm.sql)`to_char(${enLima}, 'YYYY-MM-DD')`,
            horaResolucion: (0, _drizzleorm.sql)`to_char(${enLima}, 'HH24:MI')`,
            resueltaPor: (0, _drizzleorm.sql)`CASE WHEN ${personaResolutor.id} IS NULL THEN NULL ELSE ${(0, _sesionessharedhelper.nombreSql)(personaResolutor)} END`,
            rol: h.resueltaRol,
            motivo: h.motivo,
            motivoCodigo: h.motivoCodigo,
            comentario: h.comentario,
            documentoUrl: h.documentoUrl,
            archivoUrl: h.archivoUrl
        }).from(h).innerJoin(_schema.sesionesClase, (0, _drizzleorm.eq)(_schema.sesionesClase.id, h.sesionClaseId)).leftJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.id, h.resueltaPorId)).leftJoin(personaResolutor, (0, _drizzleorm.eq)(personaResolutor.id, _schema.usuarios.personaId)).where((0, _drizzleorm.and)(filtros.estado ? (0, _drizzleorm.eq)(h.estado, filtros.estado) : undefined, filtros.motivo ? (0, _drizzleorm.eq)(h.motivoCodigo, filtros.motivo) : undefined, filtros.docenteId ? (0, _drizzleorm.eq)(_schema.sesionesClase.docenteId, filtros.docenteId) : undefined, filtros.desde ? (0, _drizzleorm.sql)`${enLima}::date >= ${filtros.desde}::date` : undefined, filtros.hasta ? (0, _drizzleorm.sql)`${enLima}::date <= ${filtros.hasta}::date` : undefined)).orderBy((0, _drizzleorm.desc)(h.resueltaEn));
        if (filas.length === 0) return [];
        const sesiones = await (0, _sesionessharedhelper.consultaBaseSesiones)(this.db).where((0, _drizzleorm.inArray)(_schema.sesionesClase.id, [
            ...new Set(filas.map((f)=>f.sesionId))
        ]));
        const porId = new Map(sesiones.map((s)=>[
                s.id,
                (0, _sesionessharedhelper.mapearSesionDto)(s)
            ]));
        return filas.flatMap((f)=>{
            const sesion = porId.get(f.sesionId);
            if (!sesion) return [];
            return [
                {
                    ...f,
                    estado: f.estado,
                    docenteNombre: sesion.docenteNombre,
                    fechaSesion: sesion.fecha,
                    horaInicio: sesion.horaInicio,
                    horaFin: sesion.horaFin,
                    cursoNombre: sesion.cursoNombre,
                    seccionNombre: sesion.seccionNombre
                }
            ];
        });
    }
    async justificacionesPorEstado(estado) {
        const filas = await (0, _sesionessharedhelper.consultaBaseSesiones)(this.db).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.sesionesClase.justificacionEstado, estado), (0, _drizzleorm.isNotNull)(_schema.sesionesClase.justificacion))).orderBy((0, _drizzleorm.desc)(_schema.sesionesClase.justificacionSolicitadaEn));
        return filas.map(_sesionessharedhelper.mapearSesionDto);
    }
    async minutosPerdidosPorDocente(desde, hasta) {
        const filas = await this.db.select({
            docenteId: _schema.sesionesClase.docenteId,
            docenteNombre: (0, _sesionessharedhelper.nombreSql)(_sesionessharedhelper.personaDocente),
            minutos: (0, _drizzleorm.sql)`COALESCE(SUM(${_schema.sesionesClase.minutosPerdidos}), 0)::int`
        }).from(_schema.sesionesClase).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.docentes.id, _schema.sesionesClase.docenteId)).innerJoin(_sesionessharedhelper.personaDocente, (0, _drizzleorm.eq)(_sesionessharedhelper.personaDocente.id, _schema.docentes.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.gte)(_schema.sesionesClase.fecha, desde), (0, _drizzleorm.lte)(_schema.sesionesClase.fecha, hasta), (0, _drizzleorm.ne)(_schema.sesionesClase.estado, "justificada"))).groupBy(_schema.sesionesClase.docenteId, _sesionessharedhelper.personaDocente.apellidoPaterno, _sesionessharedhelper.personaDocente.apellidoMaterno, _sesionessharedhelper.personaDocente.nombres);
        return filas.map((f)=>({
                ...f,
                minutos: Number(f.minutos)
            }));
    }
    async registrarAlertaEnviada(clave) {
        const filas = await this.db.insert(_schema.alertasSesionEnviadas).values({
            clave
        }).onConflictDoNothing().returning({
            clave: _schema.alertasSesionEnviadas.clave
        });
        return filas.length === 1;
    }
    async diasSinClases(desde, hasta) {
        const filas = await this.db.select({
            dia: (0, _drizzleorm.sql)`to_char(d.dia, 'YYYY-MM-DD')`
        }).from(_schema.calendarioEventos).innerJoin((0, _drizzleorm.sql)`LATERAL generate_series(
              GREATEST(${_schema.calendarioEventos.fechaInicio}, ${desde}::date),
              LEAST(${_schema.calendarioEventos.fechaFin}, ${hasta}::date),
              interval '1 day'
            ) AS d(dia)`, (0, _drizzleorm.sql)`true`).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.calendarioEventos.suspendeClases, true), (0, _drizzleorm.lte)(_schema.calendarioEventos.fechaInicio, hasta), (0, _drizzleorm.gte)(_schema.calendarioEventos.fechaFin, desde)));
        return [
            ...new Set(filas.map((f)=>f.dia))
        ];
    }
    async diasPermisoPersonal(docenteId, fecha) {
        const filas = await this.db.selectDistinct({
            fecha: _schema.sesionesClase.fecha
        }).from(_schema.sesionesClase).innerJoin(_schema.aniosAcademicos, (0, _drizzleorm.and)((0, _drizzleorm.lte)(_schema.aniosAcademicos.fechaInicio, fecha), (0, _drizzleorm.gte)(_schema.aniosAcademicos.fechaFin, fecha), (0, _drizzleorm.lte)(_schema.aniosAcademicos.fechaInicio, _schema.sesionesClase.fecha), (0, _drizzleorm.gte)(_schema.aniosAcademicos.fechaFin, _schema.sesionesClase.fecha))).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.sesionesClase.docenteId, docenteId), (0, _drizzleorm.eq)(_schema.sesionesClase.estado, "justificada"), (0, _drizzleorm.eq)(_schema.sesionesClase.justificacionMotivoCodigo, "permiso_personal")));
        return filas.map((f)=>f.fecha);
    }
    constructor(db){
        this.db = db;
    }
};
SesionesJustificacionesRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], SesionesJustificacionesRepository);

//# sourceMappingURL=sesiones-justificaciones.repository.js.map