"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MatriculaMasivaDto", {
    enumerable: true,
    get: function() {
        return MatriculaMasivaDto;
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
let MatriculaMasivaDto = class MatriculaMasivaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID de la sección del año anterior (origen)",
        example: "550e8400-e29b-41d4-a716-446655440000"
    }),
    (0, _classvalidator.IsUUID)("all", {
        message: "ID de sección origen inválido"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "La sección de origen es obligatoria"
    }),
    _ts_metadata("design:type", String)
], MatriculaMasivaDto.prototype, "seccionOrigenId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID de la sección del año nuevo (destino)",
        example: "c2d3e4f5-a6b7-8c9d-0e1f-2a3b4c5d6e7f"
    }),
    (0, _classvalidator.IsUUID)("all", {
        message: "ID de sección destino inválido"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "La sección destino es obligatoria"
    }),
    _ts_metadata("design:type", String)
], MatriculaMasivaDto.prototype, "seccionDestinoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Lista opcional de IDs de estudiantes seleccionados a matricular. Si se omite, se toman todos los culminados.",
        type: [
            String
        ]
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)({
        message: "estudianteIds debe ser un arreglo de UUIDs"
    }),
    (0, _classvalidator.ArrayNotEmpty)({
        message: "Si especifica estudianteIds, debe incluir al menos uno"
    }),
    (0, _classvalidator.IsUUID)("all", {
        each: true,
        message: "Cada elemento debe ser un UUID válido"
    }),
    _ts_metadata("design:type", Array)
], MatriculaMasivaDto.prototype, "estudianteIds", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Fecha de matrícula masiva (YYYY-MM-DD)",
        example: "2027-03-01"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsDateString)({}, {
        message: "Formato de fecha inválido"
    }),
    _ts_metadata("design:type", String)
], MatriculaMasivaDto.prototype, "fechaMatricula", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Indica si los estudiantes matriculados repiten el grado en el nuevo año",
        example: false
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)({
        message: "esRepitente debe ser booleano"
    }),
    _ts_metadata("design:type", Boolean)
], MatriculaMasivaDto.prototype, "esRepitente", void 0);

//# sourceMappingURL=matricula-masiva.dto.js.map