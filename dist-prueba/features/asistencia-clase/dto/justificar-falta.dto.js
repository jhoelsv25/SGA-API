"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "JustificarFaltaDto", {
    enumerable: true,
    get: function() {
        return JustificarFaltaDto;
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
let JustificarFaltaDto = class JustificarFaltaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Certificado médico"
    }),
    (0, _classvalidator.IsString)({
        message: _constants.MENSAJES_ASISTENCIA.MOTIVO_REQUERIDO
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: _constants.MENSAJES_ASISTENCIA.MOTIVO_REQUERIDO
    }),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], JustificarFaltaDto.prototype, "motivo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "URL del documento adjunto (certificado médico, etc.)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(255),
    _ts_metadata("design:type", String)
], JustificarFaltaDto.prototype, "documentoUrl", void 0);

//# sourceMappingURL=justificar-falta.dto.js.map