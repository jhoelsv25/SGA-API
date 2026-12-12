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
    get ClonarSeccionesDto () {
        return ClonarSeccionesDto;
    },
    get ClonarSeccionesResultadoDto () {
        return ClonarSeccionesResultadoDto;
    },
    get SeccionClonadaDetalleDto () {
        return SeccionClonadaDetalleDto;
    },
    get SeccionOmitidaDetalleDto () {
        return SeccionOmitidaDetalleDto;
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
let ClonarSeccionesDto = class ClonarSeccionesDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "UUID del año escolar origen del cual se copiará la estructura de secciones",
        example: "a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11"
    }),
    (0, _classvalidator.IsUUID)("4", {
        message: "El ID del año académico de origen debe ser un UUID válido."
    }),
    _ts_metadata("design:type", String)
], ClonarSeccionesDto.prototype, "anioOrigenId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Indica si se intentará asignar el mismo tutor si sigue activo y disponible",
        default: false
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], ClonarSeccionesDto.prototype, "copiarTutores", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Indica si se conservará el nombre/código del aula física",
        default: true
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], ClonarSeccionesDto.prototype, "copiarAulas", void 0);
let SeccionClonadaDetalleDto = class SeccionClonadaDetalleDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], SeccionClonadaDetalleDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], SeccionClonadaDetalleDto.prototype, "gradoNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], SeccionClonadaDetalleDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Object)
], SeccionClonadaDetalleDto.prototype, "aula", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], SeccionClonadaDetalleDto.prototype, "vacantes", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Boolean)
], SeccionClonadaDetalleDto.prototype, "tutorAsignado", void 0);
let SeccionOmitidaDetalleDto = class SeccionOmitidaDetalleDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], SeccionOmitidaDetalleDto.prototype, "gradoNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], SeccionOmitidaDetalleDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], SeccionOmitidaDetalleDto.prototype, "motivo", void 0);
let ClonarSeccionesResultadoDto = class ClonarSeccionesResultadoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ClonarSeccionesResultadoDto.prototype, "mensaje", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], ClonarSeccionesResultadoDto.prototype, "totalClonadas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], ClonarSeccionesResultadoDto.prototype, "totalOmitidas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            SeccionClonadaDetalleDto
        ]
    }),
    _ts_metadata("design:type", Array)
], ClonarSeccionesResultadoDto.prototype, "clonadas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            SeccionOmitidaDetalleDto
        ]
    }),
    _ts_metadata("design:type", Array)
], ClonarSeccionesResultadoDto.prototype, "omitidas", void 0);

//# sourceMappingURL=clonar-secciones.dto.js.map