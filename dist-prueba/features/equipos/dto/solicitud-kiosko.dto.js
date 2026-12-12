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
    get AprobarSolicitudKioskoDto () {
        return AprobarSolicitudKioskoDto;
    },
    get EstadoSolicitudKioskoDto () {
        return EstadoSolicitudKioskoDto;
    },
    get RenombrarSolicitudKioskoDto () {
        return RenombrarSolicitudKioskoDto;
    },
    get SolicitudKioskoResponseDto () {
        return SolicitudKioskoResponseDto;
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
let AprobarSolicitudKioskoDto = class AprobarSolicitudKioskoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Kiosko al que se vincula el navegador"
    }),
    (0, _classvalidator.IsUUID)("all", {
        message: "Seleccione un equipo válido."
    }),
    _ts_metadata("design:type", String)
], AprobarSolicitudKioskoDto.prototype, "equipoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Nombre para reconocer la computadora"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(100, {
        message: "El nombre admite hasta 100 caracteres."
    }),
    _ts_metadata("design:type", String)
], AprobarSolicitudKioskoDto.prototype, "nombre", void 0);
let RenombrarSolicitudKioskoDto = class RenombrarSolicitudKioskoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre para reconocer la computadora",
        example: "PC puerta 1"
    }),
    (0, _classtransformer.Transform)(({ value })=>typeof value === "string" ? value.trim() : value),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)({
        message: "Escriba el nombre del kiosko."
    }),
    (0, _classvalidator.MaxLength)(100, {
        message: "El nombre admite hasta 100 caracteres."
    }),
    _ts_metadata("design:type", String)
], RenombrarSolicitudKioskoDto.prototype, "nombre", void 0);
let EstadoSolicitudKioskoDto = class EstadoSolicitudKioskoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Código visible del equipo",
        example: "KSK-7F3A-92BD"
    }),
    _ts_metadata("design:type", String)
], EstadoSolicitudKioskoDto.prototype, "codigo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Número del equipo, por orden de llegada («Kiosko 3»)",
        example: 3
    }),
    _ts_metadata("design:type", Number)
], EstadoSolicitudKioskoDto.prototype, "numero", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "1 pendiente, 2 aprobada, 3 rechazada, 4 revocada"
    }),
    _ts_metadata("design:type", typeof _constants.EstadoSolicitudKiosko === "undefined" ? Object : _constants.EstadoSolicitudKiosko)
], EstadoSolicitudKioskoDto.prototype, "estado", void 0);
let SolicitudKioskoResponseDto = class SolicitudKioskoResponseDto extends EstadoSolicitudKioskoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID de la solicitud (UUID)"
    }),
    _ts_metadata("design:type", String)
], SolicitudKioskoResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Kiosko vinculado"
    }),
    _ts_metadata("design:type", Object)
], SolicitudKioskoResponseDto.prototype, "equipoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Nombre del kiosko vinculado"
    }),
    _ts_metadata("design:type", Object)
], SolicitudKioskoResponseDto.prototype, "equipoNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Nombre dado a la computadora"
    }),
    _ts_metadata("design:type", Object)
], SolicitudKioskoResponseDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Hoy funciona como kiosko (no fue reemplazada ni desactivada)"
    }),
    _ts_metadata("design:type", Boolean)
], SolicitudKioskoResponseDto.prototype, "vigente", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    _ts_metadata("design:type", Object)
], SolicitudKioskoResponseDto.prototype, "ubicacion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    _ts_metadata("design:type", Object)
], SolicitudKioskoResponseDto.prototype, "proposito", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    _ts_metadata("design:type", Object)
], SolicitudKioskoResponseDto.prototype, "usuariosPermitidos", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Último uso del kiosko vinculado"
    }),
    _ts_metadata("design:type", Object)
], SolicitudKioskoResponseDto.prototype, "ultimoAcceso", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Primera solicitud (ISO-8601)"
    }),
    _ts_metadata("design:type", String)
], SolicitudKioskoResponseDto.prototype, "solicitadoEn", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Última vez que el equipo consultó (ISO-8601)"
    }),
    _ts_metadata("design:type", String)
], SolicitudKioskoResponseDto.prototype, "ultimaConsultaEn", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Fecha de resolución (ISO-8601)"
    }),
    _ts_metadata("design:type", Object)
], SolicitudKioskoResponseDto.prototype, "resueltoEn", void 0);

//# sourceMappingURL=solicitud-kiosko.dto.js.map