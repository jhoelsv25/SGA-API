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
    get QueryIncidenciasDto () {
        return QueryIncidenciasDto;
    },
    get QueryObservacionesDto () {
        return QueryObservacionesDto;
    }
});
const _classvalidator = require("class-validator");
const _classtransformer = require("class-transformer");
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
let QueryIncidenciasDto = class QueryIncidenciasDto {
    constructor(){
        this.limit = 20;
    }
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "ID de matrícula para filtrar incidencias de un estudiante específico"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4"),
    _ts_metadata("design:type", String)
], QueryIncidenciasDto.prototype, "matriculaId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "ID de sección para consultar incidencias del salón"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4"),
    _ts_metadata("design:type", String)
], QueryIncidenciasDto.prototype, "seccionId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "ID del periodo / bimestre académico"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4"),
    _ts_metadata("design:type", String)
], QueryIncidenciasDto.prototype, "periodoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Filtrar por tipo de incidencia: 'merito' o 'falta'",
        enum: _constants.TIPOS_INCIDENCIA
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)(_constants.TIPOS_INCIDENCIA),
    _ts_metadata("design:type", typeof _constants.TipoIncidencia === "undefined" ? Object : _constants.TipoIncidencia)
], QueryIncidenciasDto.prototype, "tipo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Filtrar por gravedad de la falta"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(30),
    _ts_metadata("design:type", typeof _constants.GravedadFalta === "undefined" ? Object : _constants.GravedadFalta)
], QueryIncidenciasDto.prototype, "gravedad", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Fecha de inicio para rango (YYYY-MM-DD)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsDateString)(),
    _ts_metadata("design:type", String)
], QueryIncidenciasDto.prototype, "fechaDesde", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Fecha de fin para rango (YYYY-MM-DD)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsDateString)(),
    _ts_metadata("design:type", String)
], QueryIncidenciasDto.prototype, "fechaHasta", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Cursor opaco en Base64 para paginación por cursores"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], QueryIncidenciasDto.prototype, "cursor", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Cantidad máxima de registros a retornar",
        default: 20
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Type)(()=>Number),
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.Min)(1),
    (0, _classvalidator.Max)(100),
    _ts_metadata("design:type", Number)
], QueryIncidenciasDto.prototype, "limit", void 0);
let QueryObservacionesDto = class QueryObservacionesDto {
    constructor(){
        this.limit = 20;
    }
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "ID de matrícula del estudiante"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4"),
    _ts_metadata("design:type", String)
], QueryObservacionesDto.prototype, "matriculaId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "ID de sección"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4"),
    _ts_metadata("design:type", String)
], QueryObservacionesDto.prototype, "seccionId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Cursor opaco en Base64 para paginación por cursores"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], QueryObservacionesDto.prototype, "cursor", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Límite de registros por página",
        default: 20
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Type)(()=>Number),
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.Min)(1),
    (0, _classvalidator.Max)(100),
    _ts_metadata("design:type", Number)
], QueryObservacionesDto.prototype, "limit", void 0);

//# sourceMappingURL=query-conducta.dto.js.map