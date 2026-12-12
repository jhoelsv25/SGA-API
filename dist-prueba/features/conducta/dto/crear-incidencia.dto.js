"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CrearIncidenciaDto", {
    enumerable: true,
    get: function() {
        return CrearIncidenciaDto;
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
let CrearIncidenciaDto = class CrearIncidenciaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID de la matrícula vigente del estudiante",
        example: "a0000000-0000-0000-0000-000000000001"
    }),
    (0, _classvalidator.IsUUID)("4"),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], CrearIncidenciaDto.prototype, "matriculaId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fecha en que ocurrió la incidencia (formato YYYY-MM-DD)",
        example: "2026-05-15"
    }),
    (0, _classvalidator.IsDateString)(),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], CrearIncidenciaDto.prototype, "fecha", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Tipo de incidencia: 'merito' o 'falta'",
        enum: _constants.TIPOS_INCIDENCIA,
        example: "falta"
    }),
    (0, _classvalidator.IsIn)(_constants.TIPOS_INCIDENCIA),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", typeof _constants.TipoIncidencia === "undefined" ? Object : _constants.TipoIncidencia)
], CrearIncidenciaDto.prototype, "tipo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Categoría de la conducta (ej. Uniforme, Puntualidad, Respeto)",
        example: "Uniforme"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(100),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], CrearIncidenciaDto.prototype, "categoria", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Gravedad (obligatoria si tipo='falta', prohibida si tipo='merito')",
        example: "leve"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(30),
    _ts_metadata("design:type", typeof _constants.GravedadFalta === "undefined" ? Object : _constants.GravedadFalta)
], CrearIncidenciaDto.prototype, "gravedad", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Descripción detallada de la incidencia",
        example: "El estudiante asistió sin la casaca del uniforme institucional."
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(1000),
    (0, _classvalidator.IsNotEmpty)(),
    _ts_metadata("design:type", String)
], CrearIncidenciaDto.prototype, "descripcion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Lugar donde ocurrió la incidencia",
        example: "Patio principal"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", String)
], CrearIncidenciaDto.prototype, "lugar", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Medidas pedagógicas o formativas adoptadas",
        example: "Conversación reflexiva y registro en cuaderno de control."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(1000),
    _ts_metadata("design:type", String)
], CrearIncidenciaDto.prototype, "medidasTomadas", void 0);

//# sourceMappingURL=crear-incidencia.dto.js.map