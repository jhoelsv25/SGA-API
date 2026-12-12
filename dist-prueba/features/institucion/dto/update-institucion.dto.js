"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "UpdateInstitucionDto", {
    enumerable: true,
    get: function() {
        return UpdateInstitucionDto;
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
let UpdateInstitucionDto = class UpdateInstitucionDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Nombre oficial de la institución educativa"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(150),
    _ts_metadata("design:type", String)
], UpdateInstitucionDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Código modular asignado por el MINEDU"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(20),
    _ts_metadata("design:type", String)
], UpdateInstitucionDto.prototype, "codigoModular", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Código del local escolar"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Transform)(({ value })=>value === "" ? null : value),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(20),
    _ts_metadata("design:type", Object)
], UpdateInstitucionDto.prototype, "codigoLocal", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Tipo de gestión",
        enum: _constants.GESTION_TYPES
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)(_constants.GESTION_TYPES, {
        message: "El tipo de gestión debe ser publica, privada o convenio."
    }),
    _ts_metadata("design:type", typeof _constants.GestionType === "undefined" ? Object : _constants.GestionType)
], UpdateInstitucionDto.prototype, "tipoGestion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Unidad de Gestión Educativa Local (UGEL)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Transform)(({ value, obj })=>{
        if (typeof value === "string") return value === "" ? null : value;
        if (typeof obj?.ugelDre === "string") return obj.ugelDre === "" ? null : obj.ugelDre;
        return value;
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", Object)
], UpdateInstitucionDto.prototype, "ugel", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Dirección Regional de Educación (DRE)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Transform)(({ value })=>value === "" ? null : value),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", Object)
], UpdateInstitucionDto.prototype, "dre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "UGEL o DRE consolidada"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Transform)(({ value })=>value === "" ? null : value),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", Object)
], UpdateInstitucionDto.prototype, "ugelDre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Nombre del director general"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Transform)(({ value })=>value === "" ? null : value),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(150),
    _ts_metadata("design:type", Object)
], UpdateInstitucionDto.prototype, "director", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Dirección física del colegio"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(255),
    _ts_metadata("design:type", String)
], UpdateInstitucionDto.prototype, "direccion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Distrito"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Transform)(({ value })=>value === "" ? null : value),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", Object)
], UpdateInstitucionDto.prototype, "distrito", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Provincia"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Transform)(({ value })=>value === "" ? null : value),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", Object)
], UpdateInstitucionDto.prototype, "provincia", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Departamento"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Transform)(({ value })=>value === "" ? null : value),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", Object)
], UpdateInstitucionDto.prototype, "departamento", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Teléfono de contacto"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Transform)(({ value })=>value === "" ? null : value),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(20),
    _ts_metadata("design:type", Object)
], UpdateInstitucionDto.prototype, "telefono", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Correo electrónico oficial"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Transform)(({ value })=>value === "" ? null : value),
    (0, _classvalidator.IsEmail)({}, {
        message: "Ingrese un correo válido."
    }),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", Object)
], UpdateInstitucionDto.prototype, "correo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "URL del logo institucional"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Transform)(({ value })=>value === "" ? null : value),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", Object)
], UpdateInstitucionDto.prototype, "logoUrl", void 0);

//# sourceMappingURL=update-institucion.dto.js.map