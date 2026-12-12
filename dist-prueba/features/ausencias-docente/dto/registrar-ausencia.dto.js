"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "RegistrarAusenciaDto", {
    enumerable: true,
    get: function() {
        return RegistrarAusenciaDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classvalidator = require("class-validator");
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
let RegistrarAusenciaDto = class RegistrarAusenciaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "UUID de la sesión de clase en la que se registra la ausencia",
        example: "a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11"
    }),
    (0, _classvalidator.IsUUID)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], RegistrarAusenciaDto.prototype, "sesionClaseId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Hora inicial de la ausencia en formato HH:mm",
        example: "08:50"
    }),
    (0, _classvalidator.Matches)(/^([01]\d|2[0-3]):[0-5]\d$/, {
        message: "Formato de hora inválido (HH:mm)."
    }),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], RegistrarAusenciaDto.prototype, "horaDesde", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Hora final de la ausencia en formato HH:mm",
        example: "09:10"
    }),
    (0, _classvalidator.Matches)(/^([01]\d|2[0-3]):[0-5]\d$/, {
        message: "Formato de hora inválido (HH:mm)."
    }),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], RegistrarAusenciaDto.prototype, "horaHasta", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Motivo de la ausencia",
        example: "desayunando"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(30),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", typeof MotivoAusencia === "undefined" ? Object : MotivoAusencia)
], RegistrarAusenciaDto.prototype, "motivo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Observación de la situación (obligatoria si el motivo es «otro»)",
        example: "En la cafetería",
        maxLength: 1000
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(1000),
    _ts_metadata("design:type", String)
], RegistrarAusenciaDto.prototype, "observacion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Metadatos opcionales de captura de fotos (JSON con fecha/hora tomadaEn por cada foto enviada)",
        example: '[{"tomadaEn":"2027-05-13T08:55:00.000Z"}]'
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], RegistrarAusenciaDto.prototype, "metadatosFotos", void 0);

//# sourceMappingURL=registrar-ausencia.dto.js.map