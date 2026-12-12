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
    get EgresadoItemDto () {
        return EgresadoItemDto;
    },
    get EgresarSeccionDto () {
        return EgresarSeccionDto;
    },
    get EgresarSeccionResultadoDto () {
        return EgresarSeccionResultadoDto;
    },
    get NoEgresadoItemDto () {
        return NoEgresadoItemDto;
    },
    get PreviewEgresoDto () {
        return PreviewEgresoDto;
    },
    get PreviewEgresoResultadoDto () {
        return PreviewEgresoResultadoDto;
    },
    get PreviewEstudianteItemDto () {
        return PreviewEstudianteItemDto;
    },
    get PreviewPromocionDto () {
        return PreviewPromocionDto;
    },
    get PreviewPromocionResultadoDto () {
        return PreviewPromocionResultadoDto;
    },
    get PreviewSeccionInfoDto () {
        return PreviewSeccionInfoDto;
    },
    get ResumenPromocionQueryDto () {
        return ResumenPromocionQueryDto;
    },
    get ResumenPromocionResultadoDto () {
        return ResumenPromocionResultadoDto;
    },
    get ResumenSeccionPromocionItemDto () {
        return ResumenSeccionPromocionItemDto;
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
let PreviewPromocionDto = class PreviewPromocionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID de la sección del año que cerró (origen)"
    }),
    (0, _classvalidator.IsUUID)("all", {
        message: "ID de sección origen inválido"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "La sección de origen es obligatoria"
    }),
    _ts_metadata("design:type", String)
], PreviewPromocionDto.prototype, "seccionOrigenId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID de la sección del año nuevo (destino)"
    }),
    (0, _classvalidator.IsUUID)("all", {
        message: "ID de sección destino inválido"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "La sección destino es obligatoria"
    }),
    _ts_metadata("design:type", String)
], PreviewPromocionDto.prototype, "seccionDestinoId", void 0);
let PreviewEstudianteItemDto = class PreviewEstudianteItemDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], PreviewEstudianteItemDto.prototype, "estudianteId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], PreviewEstudianteItemDto.prototype, "nombreCompleto", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], PreviewEstudianteItemDto.prototype, "numeroDocumento", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], PreviewEstudianteItemDto.prototype, "tipoDocumento", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Motivo por el que no se procesaría"
    }),
    _ts_metadata("design:type", String)
], PreviewEstudianteItemDto.prototype, "motivo", void 0);
let PreviewSeccionInfoDto = class PreviewSeccionInfoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], PreviewSeccionInfoDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], PreviewSeccionInfoDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], PreviewSeccionInfoDto.prototype, "grado", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], PreviewSeccionInfoDto.prototype, "anio", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    _ts_metadata("design:type", Number)
], PreviewSeccionInfoDto.prototype, "totalCulminados", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    _ts_metadata("design:type", Number)
], PreviewSeccionInfoDto.prototype, "vacantesDisponibles", void 0);
let PreviewPromocionResultadoDto = class PreviewPromocionResultadoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: PreviewSeccionInfoDto
    }),
    _ts_metadata("design:type", typeof PreviewSeccionInfoDto === "undefined" ? Object : PreviewSeccionInfoDto)
], PreviewPromocionResultadoDto.prototype, "seccionOrigen", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: PreviewSeccionInfoDto
    }),
    _ts_metadata("design:type", typeof PreviewSeccionInfoDto === "undefined" ? Object : PreviewSeccionInfoDto)
], PreviewPromocionResultadoDto.prototype, "seccionDestino", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            PreviewEstudianteItemDto
        ]
    }),
    _ts_metadata("design:type", Array)
], PreviewPromocionResultadoDto.prototype, "aPromover", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            PreviewEstudianteItemDto
        ]
    }),
    _ts_metadata("design:type", Array)
], PreviewPromocionResultadoDto.prototype, "noPromovidos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 28
    }),
    _ts_metadata("design:type", Number)
], PreviewPromocionResultadoDto.prototype, "totalAPromover", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 2
    }),
    _ts_metadata("design:type", Number)
], PreviewPromocionResultadoDto.prototype, "totalNoPromovidos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Estudiantes que no entrarían por falta de vacantes",
        example: 0
    }),
    _ts_metadata("design:type", Number)
], PreviewPromocionResultadoDto.prototype, "sinVacantes", void 0);
let PreviewEgresoDto = class PreviewEgresoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID de la sección de 5.° grado a revisar para egreso"
    }),
    (0, _classvalidator.IsUUID)("all", {
        message: "ID de sección inválido"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "La sección es obligatoria"
    }),
    _ts_metadata("design:type", String)
], PreviewEgresoDto.prototype, "seccionId", void 0);
let PreviewEgresoResultadoDto = class PreviewEgresoResultadoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: PreviewSeccionInfoDto
    }),
    _ts_metadata("design:type", typeof PreviewSeccionInfoDto === "undefined" ? Object : PreviewSeccionInfoDto)
], PreviewEgresoResultadoDto.prototype, "seccion", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            PreviewEstudianteItemDto
        ]
    }),
    _ts_metadata("design:type", Array)
], PreviewEgresoResultadoDto.prototype, "aEgresar", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            PreviewEstudianteItemDto
        ]
    }),
    _ts_metadata("design:type", Array)
], PreviewEgresoResultadoDto.prototype, "noEgresables", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 25
    }),
    _ts_metadata("design:type", Number)
], PreviewEgresoResultadoDto.prototype, "totalAEgresar", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 1
    }),
    _ts_metadata("design:type", Number)
], PreviewEgresoResultadoDto.prototype, "totalNoEgresables", void 0);
let EgresarSeccionDto = class EgresarSeccionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID de la sección de 5.° grado a egresar"
    }),
    (0, _classvalidator.IsUUID)("all", {
        message: "ID de sección inválido"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "La sección es obligatoria"
    }),
    _ts_metadata("design:type", String)
], EgresarSeccionDto.prototype, "seccionId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Lista opcional de IDs de estudiantes a egresar. Si se omite, se egresan todos los culminados activos.",
        type: [
            String
        ]
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)({
        message: "estudianteIds debe ser un arreglo de UUIDs"
    }),
    (0, _classvalidator.ArrayNotEmpty)({
        message: "Si especifica estudianteIds, debe incluir al menos uno"
    }),
    (0, _classvalidator.IsUUID)("all", {
        each: true,
        message: "Cada elemento debe ser un UUID válido"
    }),
    _ts_metadata("design:type", Array)
], EgresarSeccionDto.prototype, "estudianteIds", void 0);
let EgresadoItemDto = class EgresadoItemDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EgresadoItemDto.prototype, "estudianteId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EgresadoItemDto.prototype, "nombreCompleto", void 0);
let NoEgresadoItemDto = class NoEgresadoItemDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], NoEgresadoItemDto.prototype, "estudianteId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], NoEgresadoItemDto.prototype, "nombreCompleto", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], NoEgresadoItemDto.prototype, "motivo", void 0);
let EgresarSeccionResultadoDto = class EgresarSeccionResultadoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Se egresaron 25 estudiantes de 5.° A. 0 no fueron procesados."
    }),
    _ts_metadata("design:type", String)
], EgresarSeccionResultadoDto.prototype, "message", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 25
    }),
    _ts_metadata("design:type", Number)
], EgresarSeccionResultadoDto.prototype, "totalEgresados", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 0
    }),
    _ts_metadata("design:type", Number)
], EgresarSeccionResultadoDto.prototype, "totalNoEgresados", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            EgresadoItemDto
        ]
    }),
    _ts_metadata("design:type", Array)
], EgresarSeccionResultadoDto.prototype, "egresados", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            NoEgresadoItemDto
        ]
    }),
    _ts_metadata("design:type", Array)
], EgresarSeccionResultadoDto.prototype, "noEgresados", void 0);
let ResumenPromocionQueryDto = class ResumenPromocionQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID del año académico que cierra (origen)"
    }),
    (0, _classvalidator.IsUUID)("all", {
        message: "ID de año origen inválido"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El año de origen es obligatorio"
    }),
    _ts_metadata("design:type", String)
], ResumenPromocionQueryDto.prototype, "anioOrigenId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "ID del año académico nuevo (destino)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("all", {
        message: "ID de año destino inválido"
    }),
    _ts_metadata("design:type", String)
], ResumenPromocionQueryDto.prototype, "anioDestinoId", void 0);
let ResumenSeccionPromocionItemDto = class ResumenSeccionPromocionItemDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ResumenSeccionPromocionItemDto.prototype, "seccionId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], ResumenSeccionPromocionItemDto.prototype, "gradoNumero", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ResumenSeccionPromocionItemDto.prototype, "gradoNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ResumenSeccionPromocionItemDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 28
    }),
    _ts_metadata("design:type", Number)
], ResumenSeccionPromocionItemDto.prototype, "totalCulminados", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 26
    }),
    _ts_metadata("design:type", Number)
], ResumenSeccionPromocionItemDto.prototype, "yaMatriculadosDestino", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 0
    }),
    _ts_metadata("design:type", Number)
], ResumenSeccionPromocionItemDto.prototype, "yaEgresados", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 2
    }),
    _ts_metadata("design:type", Number)
], ResumenSeccionPromocionItemDto.prototype, "pendientes", void 0);
let ResumenPromocionResultadoDto = class ResumenPromocionResultadoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ResumenPromocionResultadoDto.prototype, "anioOrigenId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], ResumenPromocionResultadoDto.prototype, "anioDestinoId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 420
    }),
    _ts_metadata("design:type", Number)
], ResumenPromocionResultadoDto.prototype, "totalCulminados", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 310
    }),
    _ts_metadata("design:type", Number)
], ResumenPromocionResultadoDto.prototype, "totalMatriculadosDestino", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 80
    }),
    _ts_metadata("design:type", Number)
], ResumenPromocionResultadoDto.prototype, "totalEgresados", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 30
    }),
    _ts_metadata("design:type", Number)
], ResumenPromocionResultadoDto.prototype, "totalPendientes", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            ResumenSeccionPromocionItemDto
        ]
    }),
    _ts_metadata("design:type", Array)
], ResumenPromocionResultadoDto.prototype, "secciones", void 0);

//# sourceMappingURL=promocion.dto.js.map