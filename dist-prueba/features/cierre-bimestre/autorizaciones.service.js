"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AutorizacionesBimestreService", {
    enumerable: true,
    get: function() {
        return AutorizacionesBimestreService;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _marcacionreglasutil = require("../marcaciones/utils/marcacion-reglas.util");
const _autorizacionesrepository = require("./autorizaciones.repository");
const _constants = require("./constants");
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
let AutorizacionesBimestreService = class AutorizacionesBimestreService {
    async consultar() {
        const [bimestres, historial] = await Promise.all([
            this.repository.bimestresCerrados(),
            this.repository.historial()
        ]);
        return {
            bimestres: bimestres.map((b)=>({
                    ...b,
                    autorizacion: historial.find((a)=>a.periodoId === b.periodoId && a.vigente) ?? null
                })),
            historial
        };
    }
    async autorizar(dto, actorId, ip) {
        const motivo = dto.motivo.trim();
        if (!motivo) throw new _common.BadRequestException("Indique el motivo de la autorización.");
        const estado = await this.repository.estadoDePeriodo(dto.periodoId);
        if (!estado) throw new _common.NotFoundException(_constants.MENSAJES_CIERRE.PERIODO_NO_ENCONTRADO);
        if (estado !== "cerrado") throw new _common.BadRequestException(_constants.MENSAJES_CIERRE.SOLO_CERRADO);
        if (await this.repository.estadoDeAnioDePeriodo(dto.periodoId) === "cerrado") {
            throw new _common.BadRequestException(_constants.MENSAJES_CIERRE.ANIO_CERRADO);
        }
        if (dto.vigenteHasta < (0, _marcacionreglasutil.fechaEnColegio)()) {
            throw new _common.BadRequestException(_constants.MENSAJES_CIERRE.PLAZO_PASADO);
        }
        const { historial } = await this.consultar();
        if (historial.some((a)=>a.periodoId === dto.periodoId && a.vigente)) {
            throw new _common.ConflictException(_constants.MENSAJES_CIERRE.YA_AUTORIZADO);
        }
        const id = await this.repository.crear({
            periodoId: dto.periodoId,
            motivo,
            vigenteHasta: dto.vigenteHasta,
            otorgadaPorId: actorId
        });
        await this.auditService.log({
            usuarioId: actorId,
            accion: "crear",
            tabla: "autorizaciones_bimestre",
            registroId: id,
            valorNuevo: {
                periodoId: dto.periodoId,
                motivo,
                vigenteHasta: dto.vigenteHasta
            },
            direccionIp: ip
        });
        return {
            id,
            mensaje: _constants.MENSAJES_CIERRE.AUTORIZADO
        };
    }
    async revocar(id, actorId, ip) {
        if (!await this.repository.revocar(id, actorId)) {
            throw new _common.NotFoundException(_constants.MENSAJES_CIERRE.AUTORIZACION_NO_VIGENTE);
        }
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "autorizaciones_bimestre",
            registroId: id,
            valorNuevo: {
                revocada: true
            },
            direccionIp: ip
        });
        return {
            mensaje: _constants.MENSAJES_CIERRE.REVOCADO
        };
    }
    constructor(repository, auditService){
        this.repository = repository;
        this.auditService = auditService;
    }
};
AutorizacionesBimestreService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _autorizacionesrepository.AutorizacionesBimestreRepository === "undefined" ? Object : _autorizacionesrepository.AutorizacionesBimestreRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService
    ])
], AutorizacionesBimestreService);

//# sourceMappingURL=autorizaciones.service.js.map