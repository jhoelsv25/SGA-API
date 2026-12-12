"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MatricularLoteDto", {
    enumerable: true,
    get: function() {
        return MatricularLoteDto;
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
let MatricularLoteDto = class MatricularLoteDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID de la sección destino en el año lectivo activo",
        example: "619c4246-b27b-4325-a2f2-c77399817d3e"
    }),
    (0, _classvalidator.IsUUID)("all", {
        message: "ID de sección destino inválido"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "La sección destino es obligatoria"
    }),
    _ts_metadata("design:type", String)
], MatricularLoteDto.prototype, "seccionId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Lista de IDs de estudiantes del padrón a matricular",
        type: [
            String
        ],
        example: [
            "d30d640d-7b0a-43d0-a116-c9280ee36ac1"
        ]
    }),
    (0, _classvalidator.IsArray)({
        message: "estudianteIds debe ser un arreglo de UUIDs"
    }),
    (0, _classvalidator.ArrayNotEmpty)({
        message: "Debe seleccionar al menos un estudiante"
    }),
    (0, _classvalidator.IsUUID)("all", {
        each: true,
        message: "Cada elemento debe ser un UUID válido"
    }),
    _ts_metadata("design:type", Array)
], MatricularLoteDto.prototype, "estudianteIds", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Tipo de matrícula institucional",
        enum: Object.values(_constants.MATRICULA_TIPOS),
        default: "nuevo"
    }),
    (0, _classvalidator.IsIn)(Object.values(_constants.MATRICULA_TIPOS), {
        message: "El tipo debe ser 'nuevo', 'continuador' o 'traslado'"
    }),
    _ts_metadata("design:type", typeof MatriculaTipo === "undefined" ? Object : MatriculaTipo)
], MatricularLoteDto.prototype, "tipo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Fecha de matrícula (YYYY-MM-DD)",
        example: "2026-03-01"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsDateString)({}, {
        message: "Formato de fecha inválido (YYYY-MM-DD)"
    }),
    _ts_metadata("design:type", String)
], MatricularLoteDto.prototype, "fechaMatricula", void 0);

//# sourceMappingURL=matricula-lote.dto.js.map