"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "FiltroIndicadoresQueryDto", {
    enumerable: true,
    get: function() {
        return FiltroIndicadoresQueryDto;
    }
});
const _classvalidator = require("class-validator");
const _swagger = require("@nestjs/swagger");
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
let FiltroIndicadoresQueryDto = class FiltroIndicadoresQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Identificador UUID del período académico (bimestre)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4", {
        message: "El ID del período debe ser un UUID válido."
    }),
    _ts_metadata("design:type", String)
], FiltroIndicadoresQueryDto.prototype, "periodoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Fecha de inicio para filtro por rango (YYYY-MM-DD)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsDateString)({}, {
        message: "La fecha de inicio debe tener formato YYYY-MM-DD."
    }),
    _ts_metadata("design:type", String)
], FiltroIndicadoresQueryDto.prototype, "fechaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Fecha de fin para filtro por rango (YYYY-MM-DD)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsDateString)({}, {
        message: "La fecha de fin debe tener formato YYYY-MM-DD."
    }),
    _ts_metadata("design:type", String)
], FiltroIndicadoresQueryDto.prototype, "fechaFin", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Filtrar CSP e IGM por docente específico (UUID)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4", {
        message: "El ID del docente debe ser un UUID válido."
    }),
    _ts_metadata("design:type", String)
], FiltroIndicadoresQueryDto.prototype, "docenteId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Filtrar CSP e IGM por curso específico (UUID)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4", {
        message: "El ID del curso debe ser un UUID válido."
    }),
    _ts_metadata("design:type", String)
], FiltroIndicadoresQueryDto.prototype, "cursoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Filtrar ISA por sección específica (UUID)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4", {
        message: "El ID de la sección debe ser un UUID válido."
    }),
    _ts_metadata("design:type", String)
], FiltroIndicadoresQueryDto.prototype, "seccionId", void 0);

//# sourceMappingURL=filtro-indicadores-query.dto.js.map