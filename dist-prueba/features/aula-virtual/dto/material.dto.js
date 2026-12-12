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
    get ActualizarMaterialDto () {
        return ActualizarMaterialDto;
    },
    get ContenidoMaterialDto () {
        return ContenidoMaterialDto;
    },
    get PlanificarMaterialDto () {
        return PlanificarMaterialDto;
    },
    get PublicarMaterialExtraDto () {
        return PublicarMaterialExtraDto;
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
let PlanificarMaterialDto = class PlanificarMaterialDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        maxLength: 150,
        example: "Video de repaso de ecuaciones"
    }),
    (0, _classvalidator.IsString)({
        message: "El título debe ser texto."
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "Ingrese el título del material."
    }),
    (0, _classvalidator.MaxLength)(150, {
        message: "El título no puede exceder los 150 caracteres."
    }),
    _ts_metadata("design:type", String)
], PlanificarMaterialDto.prototype, "titulo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        maxLength: 1000
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(1000),
    _ts_metadata("design:type", String)
], PlanificarMaterialDto.prototype, "descripcion", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: _constants.TIPOS_MATERIAL
    }),
    (0, _classvalidator.IsIn)(_constants.TIPOS_MATERIAL, {
        message: "Seleccione un tipo de material válido."
    }),
    _ts_metadata("design:type", typeof TipoMaterial === "undefined" ? Object : TipoMaterial)
], PlanificarMaterialDto.prototype, "tipo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Bloque del horario que el material refuerza (usa la fecha de esa clase)."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4", {
        message: "El bloque del horario no es válido."
    }),
    _ts_metadata("design:type", String)
], PlanificarMaterialDto.prototype, "horarioId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Fecha de la clase del bloque elegido (obligatoria si hay horarioId).",
        example: "2027-05-15"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsDateString)({}, {
        message: "La fecha de la clase no es válida."
    }),
    _ts_metadata("design:type", String)
], PlanificarMaterialDto.prototype, "fechaClase", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Fecha programada cuando el material no está ligado a una clase.",
        example: "2027-05-30"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsDateString)({}, {
        message: "La fecha programada no es válida."
    }),
    _ts_metadata("design:type", String)
], PlanificarMaterialDto.prototype, "fechaProgramada", void 0);
let ActualizarMaterialDto = class ActualizarMaterialDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        maxLength: 150
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)({
        message: "Ingrese el título del material."
    }),
    (0, _classvalidator.MaxLength)(150),
    _ts_metadata("design:type", String)
], ActualizarMaterialDto.prototype, "titulo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        maxLength: 1000
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(1000),
    _ts_metadata("design:type", String)
], ActualizarMaterialDto.prototype, "descripcion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4"),
    _ts_metadata("design:type", String)
], ActualizarMaterialDto.prototype, "horarioId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsDateString)(),
    _ts_metadata("design:type", String)
], ActualizarMaterialDto.prototype, "fechaClase", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsDateString)(),
    _ts_metadata("design:type", String)
], ActualizarMaterialDto.prototype, "fechaProgramada", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "false oculta el material a los estudiantes."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], ActualizarMaterialDto.prototype, "visible", void 0);
let ContenidoMaterialDto = class ContenidoMaterialDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "URL del material cuando el tipo es enlace."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(500, {
        message: "Ingrese un enlace válido que empiece con http:// o https://."
    }),
    _ts_metadata("design:type", String)
], ContenidoMaterialDto.prototype, "enlace", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Lista de enlaces web adicionales (JSON o múltiples campos).",
        type: [
            String
        ]
    }),
    (0, _classvalidator.IsOptional)(),
    _ts_metadata("design:type", Object)
], ContenidoMaterialDto.prototype, "enlaces", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "JSON con adjuntos existentes que se conservan al reemplazar contenido."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], ContenidoMaterialDto.prototype, "adjuntosConservados", void 0);
let PublicarMaterialExtraDto = class PublicarMaterialExtraDto extends ContenidoMaterialDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        maxLength: 150
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)({
        message: "Ingrese el título del material."
    }),
    (0, _classvalidator.MaxLength)(150, {
        message: "El título no puede exceder los 150 caracteres."
    }),
    _ts_metadata("design:type", String)
], PublicarMaterialExtraDto.prototype, "titulo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        maxLength: 1000
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(1000),
    _ts_metadata("design:type", String)
], PublicarMaterialExtraDto.prototype, "descripcion", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: _constants.TIPOS_MATERIAL
    }),
    (0, _classvalidator.IsIn)(_constants.TIPOS_MATERIAL, {
        message: "Seleccione un tipo de material válido."
    }),
    _ts_metadata("design:type", typeof TipoMaterial === "undefined" ? Object : TipoMaterial)
], PublicarMaterialExtraDto.prototype, "tipo", void 0);

//# sourceMappingURL=material.dto.js.map