"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SesionesComentariosRepository", {
    enumerable: true,
    get: function() {
        return SesionesComentariosRepository;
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
let SesionesComentariosRepository = class SesionesComentariosRepository {
    async deSesion(sesionId) {
        return await this.db.select({
            id: _schema.sesionesComentarios.id,
            usuarioId: _schema.sesionesComentarios.usuarioId,
            autor: (0, _drizzleorm.sql)`concat_ws(' ', ${_schema.personas.nombres}, ${_schema.personas.apellidoPaterno})`,
            rol: _schema.sesionesComentarios.rol,
            texto: _schema.sesionesComentarios.texto,
            creadoEn: (0, _drizzleorm.sql)`${_schema.sesionesComentarios.creadoEn}::text`
        }).from(_schema.sesionesComentarios).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.id, _schema.sesionesComentarios.usuarioId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.usuarios.personaId)).where((0, _drizzleorm.eq)(_schema.sesionesComentarios.sesionClaseId, sesionId)).orderBy((0, _drizzleorm.asc)(_schema.sesionesComentarios.creadoEn));
    }
    async agregar(sesionId, usuarioId, rol, texto) {
        const [fila] = await this.db.insert(_schema.sesionesComentarios).values({
            sesionClaseId: sesionId,
            usuarioId,
            rol,
            texto
        }).returning({
            id: _schema.sesionesComentarios.id
        });
        return fila.id;
    }
    constructor(db){
        this.db = db;
    }
};
SesionesComentariosRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], SesionesComentariosRepository);

//# sourceMappingURL=sesiones-comentarios.repository.js.map