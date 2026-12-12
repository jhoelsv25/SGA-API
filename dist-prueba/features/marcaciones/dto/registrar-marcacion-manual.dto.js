"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "RegistrarMarcacionManualDto", {
    enumerable: true,
    get: function() {
        return RegistrarMarcacionManualDto;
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
let RegistrarMarcacionManualDto = class RegistrarMarcacionManualDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID de la persona (estudiante, docente o administrativo)"
    }),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], RegistrarMarcacionManualDto.prototype, "personaId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: _constants.TIPOS_MARCACION,
        example: "entrada"
    }),
    (0, _classvalidator.IsIn)(_constants.TIPOS_MARCACION),
    _ts_metadata("design:type", typeof TipoMarcacion === "undefined" ? Object : TipoMarcacion)
], RegistrarMarcacionManualDto.prototype, "tipo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Fecha (YYYY-MM-DD). Por defecto, hoy.",
        example: "2027-05-12"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: "La fecha debe tener el formato AAAA-MM-DD."
    }),
    _ts_metadata("design:type", String)
], RegistrarMarcacionManualDto.prototype, "fecha", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Hora real de la marcación (HH:mm)",
        example: "07:50"
    }),
    (0, _classvalidator.Matches)(/^([01]\d|2[0-3]):[0-5]\d$/, {
        message: _constants.MENSAJES_MARCACION.HORA_INVALIDA
    }),
    _ts_metadata("design:type", String)
], RegistrarMarcacionManualDto.prototype, "hora", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Motivo de la marcación manual",
        example: "Kiosko sin conexión"
    }),
    (0, _classvalidator.IsString)({
        message: _constants.MENSAJES_MARCACION.OBSERVACION_REQUERIDA
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: _constants.MENSAJES_MARCACION.OBSERVACION_REQUERIDA
    }),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], RegistrarMarcacionManualDto.prototype, "observacion", void 0);

//# sourceMappingURL=registrar-marcacion-manual.dto.js.map