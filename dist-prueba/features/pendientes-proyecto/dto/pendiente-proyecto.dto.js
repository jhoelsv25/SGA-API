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
    get CreatePendienteDto () {
        return CreatePendienteDto;
    },
    get UpdatePendienteDto () {
        return UpdatePendienteDto;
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
const recortar = ({ value })=>typeof value === "string" ? value.trim() : value;
let CreatePendienteDto = class CreatePendienteDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "P-99"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Transform)(recortar),
    (0, _classvalidator.IsString)({
        message: "El código debe ser texto"
    }),
    (0, _classvalidator.MaxLength)(20, {
        message: "El código no puede superar 20 caracteres"
    }),
    _ts_metadata("design:type", String)
], CreatePendienteDto.prototype, "codigo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Confirmar el formato vigente del reporte"
    }),
    (0, _classtransformer.Transform)(recortar),
    (0, _classvalidator.IsString)({
        message: "El título debe ser texto"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El título es obligatorio"
    }),
    (0, _classvalidator.MaxLength)(200, {
        message: "El título no puede superar 200 caracteres"
    }),
    _ts_metadata("design:type", String)
], CreatePendienteDto.prototype, "titulo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Transform)(recortar),
    (0, _classvalidator.IsString)({
        message: "El detalle debe ser texto"
    }),
    (0, _classvalidator.MaxLength)(2000, {
        message: "El detalle no puede superar 2000 caracteres"
    }),
    _ts_metadata("design:type", String)
], CreatePendienteDto.prototype, "detalle", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Dirección"
    }),
    (0, _classtransformer.Transform)(recortar),
    (0, _classvalidator.IsString)({
        message: "El responsable debe ser texto"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "Indica de quién depende el pendiente"
    }),
    (0, _classvalidator.MaxLength)(100, {
        message: "El responsable no puede superar 100 caracteres"
    }),
    _ts_metadata("design:type", String)
], CreatePendienteDto.prototype, "responsable", void 0);
let UpdatePendienteDto = class UpdatePendienteDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Transform)(recortar),
    (0, _classvalidator.IsString)({
        message: "El título debe ser texto"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El título es obligatorio"
    }),
    (0, _classvalidator.MaxLength)(200, {
        message: "El título no puede superar 200 caracteres"
    }),
    _ts_metadata("design:type", String)
], UpdatePendienteDto.prototype, "titulo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Transform)(recortar),
    (0, _classvalidator.IsString)({
        message: "El detalle debe ser texto"
    }),
    (0, _classvalidator.MaxLength)(2000, {
        message: "El detalle no puede superar 2000 caracteres"
    }),
    _ts_metadata("design:type", String)
], UpdatePendienteDto.prototype, "detalle", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Transform)(recortar),
    (0, _classvalidator.IsString)({
        message: "El responsable debe ser texto"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "Indica de quién depende el pendiente"
    }),
    (0, _classvalidator.MaxLength)(100, {
        message: "El responsable no puede superar 100 caracteres"
    }),
    _ts_metadata("design:type", String)
], UpdatePendienteDto.prototype, "responsable", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        enum: _constants.ESTADOS_PENDIENTE
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)(_constants.ESTADOS_PENDIENTE, {
        message: "El estado no es válido"
    }),
    _ts_metadata("design:type", typeof EstadoPendiente === "undefined" ? Object : EstadoPendiente)
], UpdatePendienteDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Transform)(recortar),
    (0, _classvalidator.IsString)({
        message: "La respuesta debe ser texto"
    }),
    (0, _classvalidator.MaxLength)(2000, {
        message: "La respuesta no puede superar 2000 caracteres"
    }),
    _ts_metadata("design:type", String)
], UpdatePendienteDto.prototype, "respuesta", void 0);

//# sourceMappingURL=pendiente-proyecto.dto.js.map