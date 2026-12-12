"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "UpdateEstudianteDto", {
    enumerable: true,
    get: function() {
        return UpdateEstudianteDto;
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
let UpdateEstudianteDto = class UpdateEstudianteDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Fecha de ingreso (YYYY-MM-DD)",
        example: "2026-03-01"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: "La fecha de ingreso debe tener formato YYYY-MM-DD."
    }),
    _ts_metadata("design:type", String)
], UpdateEstudianteDto.prototype, "fechaIngreso", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Castellano"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(50),
    _ts_metadata("design:type", String)
], UpdateEstudianteDto.prototype, "lenguaMaterna", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Católica"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(50),
    _ts_metadata("design:type", String)
], UpdateEstudianteDto.prototype, "religion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: false
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], UpdateEstudianteDto.prototype, "tieneDiscapacidad", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Discapacidad auditiva moderada"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(255),
    _ts_metadata("design:type", String)
], UpdateEstudianteDto.prototype, "detalleDiscapacidad", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "O+"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(5),
    _ts_metadata("design:type", String)
], UpdateEstudianteDto.prototype, "grupoSanguineo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Penicilina"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(255),
    _ts_metadata("design:type", String)
], UpdateEstudianteDto.prototype, "alergias", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Asma leve"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], UpdateEstudianteDto.prototype, "condicionesMedicas", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "SIS"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", String)
], UpdateEstudianteDto.prototype, "seguroSalud", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Estado administrativo escolar del estudiante",
        enum: _constants.ESTADOS_ESTUDIANTE,
        example: "activo"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)(_constants.ESTADOS_ESTUDIANTE, {
        message: "El estado debe ser activo, retirado, trasladado o egresado."
    }),
    _ts_metadata("design:type", typeof EstadoEstudiante === "undefined" ? Object : EstadoEstudiante)
], UpdateEstudianteDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Motivo del cambio en la ficha (si aplica)",
        example: "Actualización de seguro médico"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateEstudianteDto.prototype, "motivo", void 0);

//# sourceMappingURL=update-estudiante.dto.js.map