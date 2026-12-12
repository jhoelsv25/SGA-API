"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "HorariosObservacionesRepository", {
    enumerable: true,
    get: function() {
        return HorariosObservacionesRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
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
let HorariosObservacionesRepository = class HorariosObservacionesRepository {
    async existeSeccion(seccionId) {
        const [fila] = await this.db.select({
            id: _schema.secciones.id
        }).from(_schema.secciones).where((0, _drizzleorm.eq)(_schema.secciones.id, seccionId)).limit(1);
        return Boolean(fila);
    }
    async infoBloque(horarioId, seccionId) {
        const [fila] = await this.db.select({
            horarioId: _schema.horarios.id,
            diaSemana: _schema.horarios.diaSemana,
            horaInicio: (0, _drizzleorm.sql)`to_char(${_schema.horarios.horaInicio}, 'HH24:MI')`,
            horaFin: (0, _drizzleorm.sql)`to_char(${_schema.horarios.horaFin}, 'HH24:MI')`,
            tipoBloque: _schema.horarios.tipoBloque,
            cursoNombre: _schema.cursos.nombre
        }).from(_schema.horarios).leftJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.horarios.cursoSeccionId, _schema.cursosSeccion.id)).leftJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursosSeccion.cursoId, _schema.cursos.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.horarios.id, horarioId), (0, _drizzleorm.eq)(_schema.horarios.seccionId, seccionId))).limit(1);
        if (!fila) return null;
        return {
            horarioId: fila.horarioId,
            diaSemana: fila.diaSemana,
            horaInicio: fila.horaInicio,
            horaFin: fila.horaFin,
            cursoNombre: fila.cursoNombre ?? (fila.tipoBloque === "receso" ? "Receso escolar" : "Clase")
        };
    }
    async listarPorSeccion(seccionId) {
        const filas = await this.db.select({
            id: _schema.horariosObservaciones.id,
            seccionId: _schema.horariosObservaciones.seccionId,
            horarioId: _schema.horariosObservaciones.horarioId,
            diaSemana: _schema.horariosObservaciones.diaSemana,
            horaInicio: _schema.horariosObservaciones.horaInicio,
            horaFin: _schema.horariosObservaciones.horaFin,
            cursoNombre: _schema.horariosObservaciones.cursoNombre,
            tipo: _schema.horariosObservaciones.tipo,
            contenido: _schema.horariosObservaciones.contenido,
            documentoUrl: _schema.horariosObservaciones.documentoUrl,
            autorId: _schema.horariosObservaciones.usuarioId,
            autorRol: _schema.horariosObservaciones.rolAutor,
            creadoEn: _schema.horariosObservaciones.creadoEn,
            username: _schema.usuarios.nombreUsuario,
            apellidoPaterno: _schema.personas.apellidoPaterno,
            apellidoMaterno: _schema.personas.apellidoMaterno,
            nombres: _schema.personas.nombres
        }).from(_schema.horariosObservaciones).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.horariosObservaciones.usuarioId, _schema.usuarios.id)).leftJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.personas.id)).where((0, _drizzleorm.eq)(_schema.horariosObservaciones.seccionId, seccionId)).orderBy((0, _drizzleorm.desc)(_schema.horariosObservaciones.creadoEn));
        return filas.map((f)=>{
            const nombreCompleto = [
                f.apellidoPaterno,
                f.apellidoMaterno,
                f.nombres
            ].filter(Boolean).join(" ").trim();
            return {
                id: f.id,
                seccionId: f.seccionId,
                horarioId: f.horarioId ?? null,
                diaSemana: f.diaSemana ?? null,
                horaInicio: f.horaInicio ?? null,
                horaFin: f.horaFin ?? null,
                cursoNombre: f.cursoNombre ?? null,
                tipo: f.tipo,
                contenido: f.contenido,
                documentoUrl: f.documentoUrl ?? null,
                autorId: f.autorId,
                autorNombre: nombreCompleto || f.username,
                autorRol: f.autorRol ?? null,
                creadoEn: f.creadoEn
            };
        });
    }
    async crear(datos) {
        const [creada] = await this.db.insert(_schema.horariosObservaciones).values({
            seccionId: datos.seccionId,
            horarioId: datos.horarioId ?? null,
            diaSemana: datos.diaSemana ?? null,
            horaInicio: datos.horaInicio ?? null,
            horaFin: datos.horaFin ?? null,
            cursoNombre: datos.cursoNombre ?? null,
            usuarioId: datos.usuarioId,
            rolAutor: datos.rolAutor,
            tipo: datos.tipo,
            contenido: datos.contenido,
            documentoUrl: datos.documentoUrl ?? null
        }).returning({
            id: _schema.horariosObservaciones.id,
            seccionId: _schema.horariosObservaciones.seccionId,
            horarioId: _schema.horariosObservaciones.horarioId,
            diaSemana: _schema.horariosObservaciones.diaSemana,
            horaInicio: _schema.horariosObservaciones.horaInicio,
            horaFin: _schema.horariosObservaciones.horaFin,
            cursoNombre: _schema.horariosObservaciones.cursoNombre,
            tipo: _schema.horariosObservaciones.tipo,
            contenido: _schema.horariosObservaciones.contenido,
            documentoUrl: _schema.horariosObservaciones.documentoUrl,
            autorId: _schema.horariosObservaciones.usuarioId,
            autorRol: _schema.horariosObservaciones.rolAutor,
            creadoEn: _schema.horariosObservaciones.creadoEn
        });
        const [autor] = await this.db.select({
            username: _schema.usuarios.nombreUsuario,
            apellidoPaterno: _schema.personas.apellidoPaterno,
            apellidoMaterno: _schema.personas.apellidoMaterno,
            nombres: _schema.personas.nombres
        }).from(_schema.usuarios).leftJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.personas.id)).where((0, _drizzleorm.eq)(_schema.usuarios.id, datos.usuarioId)).limit(1);
        const nombreCompleto = [
            autor?.apellidoPaterno,
            autor?.apellidoMaterno,
            autor?.nombres
        ].filter(Boolean).join(" ").trim();
        return {
            id: creada.id,
            seccionId: creada.seccionId,
            horarioId: creada.horarioId ?? null,
            diaSemana: creada.diaSemana ?? null,
            horaInicio: creada.horaInicio ?? null,
            horaFin: creada.horaFin ?? null,
            cursoNombre: creada.cursoNombre ?? null,
            tipo: creada.tipo,
            contenido: creada.contenido,
            documentoUrl: creada.documentoUrl ?? null,
            autorId: creada.autorId,
            autorNombre: nombreCompleto || autor?.username || "Usuario",
            autorRol: creada.autorRol ?? null,
            creadoEn: creada.creadoEn
        };
    }
    constructor(db){
        this.db = db;
    }
};
HorariosObservacionesRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], HorariosObservacionesRepository);

//# sourceMappingURL=horarios-observaciones.repository.js.map