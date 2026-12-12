"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CorregirAusenciaDto", {
    enumerable: true,
    get: function() {
        return CorregirAusenciaDto;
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
let CorregirAusenciaDto = class CorregirAusenciaDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Nueva hora inicial de la ausencia en formato HH:mm",
        example: "08:50"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(/^([01]\d|2[0-3]):[0-5]\d$/, {
        message: "Formato de hora inválido (HH:mm)."
    }),
    _ts_metadata("design:type", String)
], CorregirAusenciaDto.prototype, "horaDesde", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Nueva hora final de la ausencia en formato HH:mm",
        example: "09:05"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(/^([01]\d|2[0-3]):[0-5]\d$/, {
        message: "Formato de hora inválido (HH:mm)."
    }),
    _ts_metadata("design:type", String)
], CorregirAusenciaDto.prototype, "horaHasta", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Nuevo motivo de la ausencia",
        example: "fuera_del_aula"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(30),
    _ts_metadata("design:type", typeof MotivoAusencia === "undefined" ? Object : MotivoAusencia)
], CorregirAusenciaDto.prototype, "motivo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Nueva observación de la ausencia",
        example: "Ajuste de detalle",
        maxLength: 1000
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(1000),
    _ts_metadata("design:type", String)
], CorregirAusenciaDto.prototype, "observacion", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Motivo obligatorio del cambio para auditoría y versionado",
        example: "Error al anotar la hora",
        maxLength: 500
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "Indique el motivo del cambio."
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], CorregirAusenciaDto.prototype, "motivoCambio", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "IDs de fotos anteriores que el supervisor desea retirar (marcar vigente = false)",
        type: [
            String
        ],
        example: [
            "b0eebc99-9c0b-4ef8-bb6d-6bb9bd380a22"
        ]
    }),
    (0, _classvalidator.IsOptional)(),
    _ts_metadata("design:type", Array)
], CorregirAusenciaDto.prototype, "fotosRetiradasIds", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Metadatos opcionales de fotos nuevas (JSON con tomadaEn)",
        example: '[{"tomadaEn":"2027-05-13T09:00:00.000Z"}]'
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CorregirAusenciaDto.prototype, "metadatosFotos", void 0);

//# sourceMappingURL=corregir-ausencia.dto.js.map