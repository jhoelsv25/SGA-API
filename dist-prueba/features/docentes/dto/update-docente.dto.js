"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "UpdateDocenteDto", {
    enumerable: true,
    get: function() {
        return UpdateDocenteDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classtransformer = require("class-transformer");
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
let UpdateDocenteDto = class UpdateDocenteDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Especialidad pedagógica o materia principal",
        example: "Matemáticas y Física"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", String)
], UpdateDocenteDto.prototype, "especialidad", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Título profesional",
        example: "Licenciado en Educación Secundaria"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(150),
    _ts_metadata("design:type", String)
], UpdateDocenteDto.prototype, "tituloProfesional", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Régimen laboral",
        example: "nombrado"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(30),
    _ts_metadata("design:type", typeof TipoContrato === "undefined" ? Object : TipoContrato)
], UpdateDocenteDto.prototype, "tipoContrato", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Jornada laboral en horas (20, 24, 30 o 40)",
        enum: _constants.JORNADAS_HORAS,
        example: 30
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Type)(()=>Number),
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.IsIn)(_constants.JORNADAS_HORAS),
    _ts_metadata("design:type", typeof JornadaHoras === "undefined" ? Object : JornadaHoras)
], UpdateDocenteDto.prototype, "jornadaHoras", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Fecha de ingreso institucional (YYYY-MM-DD)",
        example: "2026-03-01"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: "La fecha de ingreso debe tener formato YYYY-MM-DD."
    }),
    _ts_metadata("design:type", String)
], UpdateDocenteDto.prototype, "fechaIngreso", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Fecha de cese o desvinculación (YYYY-MM-DD)",
        example: "2026-12-31"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: "La fecha de cese debe tener formato YYYY-MM-DD."
    }),
    _ts_metadata("design:type", String)
], UpdateDocenteDto.prototype, "fechaCese", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Estado administrativo del docente",
        enum: _constants.ESTADOS_DOCENTE,
        example: "activo"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)(_constants.ESTADOS_DOCENTE),
    _ts_metadata("design:type", typeof EstadoDocente === "undefined" ? Object : EstadoDocente)
], UpdateDocenteDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "URL o ruta de la firma digitalizada",
        example: "https://ejemplo.com/firmas/doc015.png"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(255),
    _ts_metadata("design:type", String)
], UpdateDocenteDto.prototype, "firmaUrl", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Motivo justificatorio para auditoría",
        example: "Actualización de especialidad y jornada por reasignación académica"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UpdateDocenteDto.prototype, "motivo", void 0);

//# sourceMappingURL=update-docente.dto.js.map