"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AsistirPlanificacionIaDto", {
    enumerable: true,
    get: function() {
        return AsistirPlanificacionIaDto;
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
let AsistirPlanificacionIaDto = class AsistirPlanificacionIaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Bloque del horario del docente que se está planificando"
    }),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], AsistirPlanificacionIaDto.prototype, "horarioId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Divisibilidad en números naturales",
        description: "Tema o campo temático principal de la sesión"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MinLength)(3, {
        message: "Indique el tema de la sesión (mínimo 3 caracteres)."
    }),
    (0, _classvalidator.MaxLength)(300),
    _ts_metadata("design:type", String)
], AsistirPlanificacionIaDto.prototype, "tema", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Competencia del área preseleccionada (opcional; si se omite, la IA elige del catálogo)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], AsistirPlanificacionIaDto.prototype, "competenciaId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Enfocar en problemas de reparto en una cooperativa y usar hoja de cálculo",
        description: "Indicaciones pedagógicas o contexto adicional para personalizar la sesión"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(1500),
    _ts_metadata("design:type", String)
], AsistirPlanificacionIaDto.prototype, "indicaciones", void 0);

//# sourceMappingURL=asistir-ia.dto.js.map