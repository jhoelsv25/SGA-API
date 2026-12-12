"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "DashboardFiltrosDto", {
    enumerable: true,
    get: function() {
        return DashboardFiltrosDto;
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
let DashboardFiltrosDto = class DashboardFiltrosDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "ID del año académico (UUID)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4", {
        message: "El anioAcademicoId debe ser un UUID válido"
    }),
    _ts_metadata("design:type", String)
], DashboardFiltrosDto.prototype, "anioAcademicoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "ID del período o bimestre académico (UUID)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4", {
        message: "El periodoId debe ser un UUID válido"
    }),
    _ts_metadata("design:type", String)
], DashboardFiltrosDto.prototype, "periodoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Fecha inicial de filtro (YYYY-MM-DD)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsDateString)({}, {
        message: "fechaDesde debe tener formato YYYY-MM-DD"
    }),
    _ts_metadata("design:type", String)
], DashboardFiltrosDto.prototype, "fechaDesde", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Fecha final de filtro (YYYY-MM-DD)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsDateString)({}, {
        message: "fechaHasta debe tener formato YYYY-MM-DD"
    }),
    _ts_metadata("design:type", String)
], DashboardFiltrosDto.prototype, "fechaHasta", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "ID del estudiante para apoderados o directivos (UUID)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4", {
        message: "El estudianteId debe ser un UUID válido"
    }),
    _ts_metadata("design:type", String)
], DashboardFiltrosDto.prototype, "estudianteId", void 0);

//# sourceMappingURL=dashboard-filtros.dto.js.map