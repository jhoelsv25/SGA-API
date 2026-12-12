"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ActualizarIncidenciaDto", {
    enumerable: true,
    get: function() {
        return ActualizarIncidenciaDto;
    }
});
const _classvalidator = require("class-validator");
const _swagger = require("@nestjs/swagger");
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
let ActualizarIncidenciaDto = class ActualizarIncidenciaDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Categoría de la conducta",
        example: "Uniforme"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", String)
], ActualizarIncidenciaDto.prototype, "categoria", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Gravedad de la falta",
        example: "leve"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(30),
    _ts_metadata("design:type", typeof _constants.GravedadFalta === "undefined" ? Object : _constants.GravedadFalta)
], ActualizarIncidenciaDto.prototype, "gravedad", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Descripción actualizada",
        example: "El estudiante asistió sin la casaca del uniforme institucional."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(1000),
    _ts_metadata("design:type", String)
], ActualizarIncidenciaDto.prototype, "descripcion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Lugar de la incidencia",
        example: "Aula de 5.° A"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", String)
], ActualizarIncidenciaDto.prototype, "lugar", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Medidas adoptadas",
        example: "Diálogo formativo con el estudiante."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(1000),
    _ts_metadata("design:type", String)
], ActualizarIncidenciaDto.prototype, "medidasTomadas", void 0);

//# sourceMappingURL=actualizar-incidencia.dto.js.map