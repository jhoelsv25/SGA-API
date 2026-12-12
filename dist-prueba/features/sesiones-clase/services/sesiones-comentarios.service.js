"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SesionesComentariosService", {
    enumerable: true,
    get: function() {
        return SesionesComentariosService;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../../common/services/audit.service");
const _constants = require("../constants");
const _repositories = require("../repositories");
const _sesionescomentariosrepository = require("../repositories/sesiones-comentarios.repository");
const _sesionescontextohelper = require("./sesiones-contexto.helper");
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
let SesionesComentariosService = class SesionesComentariosService {
    async puedeComentar(sesionDocenteId, usuario) {
        if (usuario.impersonatedBy) return false;
        if ((await this.ctx.rolesComentarSeguimiento()).includes(usuario.role)) return true;
        const docente = await this.sesiones.docenteDePersona(usuario.personaId);
        return docente?.id === sesionDocenteId;
    }
    async listar(sesionId, usuario) {
        const sesion = await this.ctx.requireSesion(sesionId);
        const [comentarios, puedeComentar] = await Promise.all([
            this.repository.deSesion(sesionId),
            this.puedeComentar(sesion.docenteId, usuario)
        ]);
        return {
            comentarios,
            puedeComentar
        };
    }
    async comentar(sesionId, texto, usuario, ip) {
        const limpio = texto.trim();
        if (!limpio) throw new _common.BadRequestException(_constants.MENSAJES_COMENTARIOS_SESION.FALTA_TEXTO);
        if (usuario.impersonatedBy) throw new _common.ForbiddenException(_constants.MENSAJES_COMENTARIOS_SESION.SIMULACION);
        const sesion = await this.ctx.requireSesion(sesionId);
        if (!await this.puedeComentar(sesion.docenteId, usuario)) {
            throw new _common.ForbiddenException(_constants.MENSAJES_COMENTARIOS_SESION.SIN_PERMISO);
        }
        const id = await this.repository.agregar(sesionId, usuario.id, usuario.role, limpio);
        await this.auditService.log({
            usuarioId: usuario.id,
            accion: "crear",
            tabla: "sesiones_comentarios",
            registroId: id,
            valorAnterior: null,
            valorNuevo: {
                sesionId,
                rol: usuario.role
            },
            direccionIp: ip
        });
        return this.listar(sesionId, usuario);
    }
    constructor(repository, sesiones, ctx, auditService){
        this.repository = repository;
        this.sesiones = sesiones;
        this.ctx = ctx;
        this.auditService = auditService;
    }
};
SesionesComentariosService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _sesionescomentariosrepository.SesionesComentariosRepository === "undefined" ? Object : _sesionescomentariosrepository.SesionesComentariosRepository,
        typeof _repositories.SesionesClaseRepository === "undefined" ? Object : _repositories.SesionesClaseRepository,
        typeof _sesionescontextohelper.SesionesContextoHelper === "undefined" ? Object : _sesionescontextohelper.SesionesContextoHelper,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService
    ])
], SesionesComentariosService);

//# sourceMappingURL=sesiones-comentarios.service.js.map