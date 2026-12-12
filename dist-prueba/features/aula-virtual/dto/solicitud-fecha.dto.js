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
    get ResolverSolicitudDto () {
        return ResolverSolicitudDto;
    },
    get SeguimientoQueryDto () {
        return SeguimientoQueryDto;
    },
    get SolicitarCambioFechaDto () {
        return SolicitarCambioFechaDto;
    },
    get SolicitudesQueryDto () {
        return SolicitudesQueryDto;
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
let SolicitarCambioFechaDto = class SolicitarCambioFechaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-06-06"
    }),
    (0, _classvalidator.IsDateString)({}, {
        message: "Ingrese la nueva fecha programada."
    }),
    _ts_metadata("design:type", String)
], SolicitarCambioFechaDto.prototype, "fechaSolicitada", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        maxLength: 500,
        description: "Obligatorio; se valida en el servicio."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(500, {
        message: "El motivo no puede exceder los 500 caracteres."
    }),
    _ts_metadata("design:type", String)
], SolicitarCambioFechaDto.prototype, "motivo", void 0);
let ResolverSolicitudDto = class ResolverSolicitudDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        maxLength: 500,
        description: "Obligatoria al rechazar."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(500, {
        message: "La respuesta no puede exceder los 500 caracteres."
    }),
    _ts_metadata("design:type", String)
], ResolverSolicitudDto.prototype, "respuesta", void 0);
let SolicitudesQueryDto = class SolicitudesQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        enum: _constants.ESTADOS_SOLICITUD_FECHA
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)(_constants.ESTADOS_SOLICITUD_FECHA),
    _ts_metadata("design:type", typeof EstadoSolicitudFecha === "undefined" ? Object : EstadoSolicitudFecha)
], SolicitudesQueryDto.prototype, "estado", void 0);
let SeguimientoQueryDto = class SeguimientoQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Bimestre; por defecto, el que está en curso."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4", {
        message: "El bimestre no es válido."
    }),
    _ts_metadata("design:type", String)
], SeguimientoQueryDto.prototype, "periodoId", void 0);

//# sourceMappingURL=solicitud-fecha.dto.js.map