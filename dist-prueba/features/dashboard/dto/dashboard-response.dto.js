"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: Object.getOwnPropertyDescriptor(all, name).get
    });
}
_export(exports, {
    get DashboardResponseDto () {
        return DashboardResponseDto;
    },
    get PeriodoActualInfoDto () {
        return PeriodoActualInfoDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _admindashboarddto = _export_star(require("./admin-dashboard.dto"), exports);
const _directivodashboarddto = _export_star(require("./directivo-dashboard.dto"), exports);
const _docentedashboarddto = _export_star(require("./docente-dashboard.dto"), exports);
const _estudiantedashboarddto = _export_star(require("./estudiante-dashboard.dto"), exports);
const _secretariadashboarddto = _export_star(require("./secretaria-dashboard.dto"), exports);
function _export_star(from, to) {
    Object.keys(from).forEach(function(k) {
        if (k !== "default" && !Object.prototype.hasOwnProperty.call(to, k)) {
            Object.defineProperty(to, k, {
                enumerable: true,
                get: function() {
                    return from[k];
                }
            });
        }
    });
    return from;
}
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
let PeriodoActualInfoDto = class PeriodoActualInfoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], PeriodoActualInfoDto.prototype, "anioId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], PeriodoActualInfoDto.prototype, "anio", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    _ts_metadata("design:type", Object)
], PeriodoActualInfoDto.prototype, "periodoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    _ts_metadata("design:type", Object)
], PeriodoActualInfoDto.prototype, "periodoNombre", void 0);
let DashboardResponseDto = class DashboardResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: [
            "directivo",
            "docente",
            "estudiante",
            "apoderado",
            "admin",
            "secretaria",
            "adicional"
        ]
    }),
    _ts_metadata("design:type", String)
], DashboardResponseDto.prototype, "rolCategoria", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], DashboardResponseDto.prototype, "rolNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: PeriodoActualInfoDto
    }),
    _ts_metadata("design:type", typeof PeriodoActualInfoDto === "undefined" ? Object : PeriodoActualInfoDto)
], DashboardResponseDto.prototype, "periodoActual", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: _directivodashboarddto.DirectivoDashboardDataDto
    }),
    _ts_metadata("design:type", typeof _directivodashboarddto.DirectivoDashboardDataDto === "undefined" ? Object : _directivodashboarddto.DirectivoDashboardDataDto)
], DashboardResponseDto.prototype, "directivo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: _docentedashboarddto.DocenteDashboardDataDto
    }),
    _ts_metadata("design:type", typeof _docentedashboarddto.DocenteDashboardDataDto === "undefined" ? Object : _docentedashboarddto.DocenteDashboardDataDto)
], DashboardResponseDto.prototype, "docente", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: _estudiantedashboarddto.EstudianteDashboardDataDto
    }),
    _ts_metadata("design:type", typeof _estudiantedashboarddto.EstudianteDashboardDataDto === "undefined" ? Object : _estudiantedashboarddto.EstudianteDashboardDataDto)
], DashboardResponseDto.prototype, "estudiante", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: _admindashboarddto.AdminDashboardDataDto
    }),
    _ts_metadata("design:type", typeof _admindashboarddto.AdminDashboardDataDto === "undefined" ? Object : _admindashboarddto.AdminDashboardDataDto)
], DashboardResponseDto.prototype, "admin", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: _secretariadashboarddto.SecretariaDashboardDataDto
    }),
    _ts_metadata("design:type", typeof _secretariadashboarddto.SecretariaDashboardDataDto === "undefined" ? Object : _secretariadashboarddto.SecretariaDashboardDataDto)
], DashboardResponseDto.prototype, "secretaria", void 0);

//# sourceMappingURL=dashboard-response.dto.js.map