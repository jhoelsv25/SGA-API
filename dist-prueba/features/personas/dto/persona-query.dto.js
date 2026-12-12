"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PersonaQueryDto", {
    enumerable: true,
    get: function() {
        return PersonaQueryDto;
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
let PersonaQueryDto = class PersonaQueryDto {
    constructor(){
        this.limit = 10;
    }
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Cursor opaco en base64url para la siguiente página de personas"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], PersonaQueryDto.prototype, "cursor", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Elementos por página",
        default: 10,
        minimum: 1,
        maximum: 100
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Type)(()=>Number),
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.Min)(1),
    (0, _classvalidator.Max)(100),
    _ts_metadata("design:type", Number)
], PersonaQueryDto.prototype, "limit", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Buscar por DNI, número de documento, nombres o apellidos",
        example: "Quispe"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], PersonaQueryDto.prototype, "search", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        enum: _constants.TIPOS_DOCUMENTO,
        description: "Filtrar por tipo de documento",
        example: "dni"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)(_constants.TIPOS_DOCUMENTO),
    _ts_metadata("design:type", typeof TipoDocumento === "undefined" ? Object : TipoDocumento)
], PersonaQueryDto.prototype, "tipoDocumento", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Filtrar solo personas provisionales (sin fichas ni cuenta)",
        example: true
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Transform)(({ value })=>{
        if (value === "true" || value === true) return true;
        if (value === "false" || value === false) return false;
        return undefined;
    }),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], PersonaQueryDto.prototype, "esProvisional", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        enum: [
            "docente",
            "estudiante",
            "apoderado"
        ],
        description: "Ficha de destino pretendida para búsqueda preventiva. Evalúa si la persona ya cuenta con esa ficha.",
        example: "docente"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)([
        "docente",
        "estudiante",
        "apoderado"
    ]),
    _ts_metadata("design:type", String)
], PersonaQueryDto.prototype, "destinoFicha", void 0);

//# sourceMappingURL=persona-query.dto.js.map