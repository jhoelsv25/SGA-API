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
    get ListarSolicitudesAccesoDto () {
        return ListarSolicitudesAccesoDto;
    },
    get ResolverSolicitudAccesoDto () {
        return ResolverSolicitudAccesoDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classvalidator = require("class-validator");
const _constants = require("../constants");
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
let ListarSolicitudesAccesoDto = class ListarSolicitudesAccesoDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        enum: _constants.ESTADOS_SOLICITUD_ACCESO
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)(_constants.ESTADOS_SOLICITUD_ACCESO, {
        message: "El estado de la solicitud no es válido."
    }),
    _ts_metadata("design:type", typeof EstadoSolicitudAcceso === "undefined" ? Object : EstadoSolicitudAcceso)
], ListarSolicitudesAccesoDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        enum: _constants.TIPOS_SOLICITUD_ACCESO
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)(_constants.TIPOS_SOLICITUD_ACCESO, {
        message: "El tipo de solicitud no es válido."
    }),
    _ts_metadata("design:type", typeof TipoSolicitudAcceso === "undefined" ? Object : TipoSolicitudAcceso)
], ListarSolicitudesAccesoDto.prototype, "tipo", void 0);
let ResolverSolicitudAccesoDto = class ResolverSolicitudAccesoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: [
            "atendida",
            "rechazada"
        ]
    }),
    (0, _classvalidator.IsIn)([
        "atendida",
        "rechazada"
    ], {
        message: "La resolución debe ser 'atendida' o 'rechazada'."
    }),
    _ts_metadata("design:type", String)
], ResolverSolicitudAccesoDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        maxLength: 300
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(300, {
        message: "La observación no puede exceder 300 caracteres."
    }),
    _ts_metadata("design:type", String)
], ResolverSolicitudAccesoDto.prototype, "observacion", void 0);

//# sourceMappingURL=solicitud-acceso.dto.js.map