"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ComunicadoQueryDto", {
    enumerable: true,
    get: function() {
        return ComunicadoQueryDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classtransformer = require("class-transformer");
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
let ComunicadoQueryDto = class ComunicadoQueryDto {
    constructor(){
        this.soloMios = false;
        this.limit = 20;
    }
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Cursor opaco en base64url para la siguiente página de resultados"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], ComunicadoQueryDto.prototype, "cursor", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Filtrar únicamente los comunicados redactados por el usuario autenticado",
        default: false
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Type)(()=>Boolean),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], ComunicadoQueryDto.prototype, "soloMios", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Estado del comunicado: borrador | publicado | archivado | all",
        example: "publicado"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], ComunicadoQueryDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Público objetivo: todos | docentes | estudiantes | apoderados | all"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], ComunicadoQueryDto.prototype, "dirigidoA", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Prioridad: normal | importante | urgente | all"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], ComunicadoQueryDto.prototype, "prioridad", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Filtrar por grado escolar"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], ComunicadoQueryDto.prototype, "gradoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Filtrar por sección escolar"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], ComunicadoQueryDto.prototype, "seccionId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Búsqueda por texto en título o contenido"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], ComunicadoQueryDto.prototype, "search", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Cantidad de elementos por página (máx. 50)",
        default: 20
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Type)(()=>Number),
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.Min)(1),
    (0, _classvalidator.Max)(50),
    _ts_metadata("design:type", Number)
], ComunicadoQueryDto.prototype, "limit", void 0);

//# sourceMappingURL=comunicado-query.dto.js.map