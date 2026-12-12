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
    get AnularCompromisoDto () {
        return AnularCompromisoDto;
    },
    get CerrarCompromisoDto () {
        return CerrarCompromisoDto;
    },
    get ListarCompromisosQueryDto () {
        return ListarCompromisosQueryDto;
    },
    get RegistrarCompromisoDto () {
        return RegistrarCompromisoDto;
    },
    get ReprogramarCompromisoDto () {
        return ReprogramarCompromisoDto;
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
const FECHA_ISO = /^\d{4}-\d{2}-\d{2}$/;
const MENSAJE_FECHA = "La fecha de revisión debe tener el formato AAAA-MM-DD.";
let RegistrarCompromisoDto = class RegistrarCompromisoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Consolidado sobre el que se registra el compromiso"
    }),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], RegistrarCompromisoDto.prototype, "consolidadoId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Firmar el ingreso dentro de la tolerancia"
    }),
    (0, _classvalidator.IsString)({
        message: _constants.MENSAJES_CONSOLIDADO.COMPROMISO_SIN_DESCRIPCION
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: _constants.MENSAJES_CONSOLIDADO.COMPROMISO_SIN_DESCRIPCION
    }),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], RegistrarCompromisoDto.prototype, "descripcion", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2026-12-15",
        description: "Hoy o posterior"
    }),
    (0, _classvalidator.Matches)(FECHA_ISO, {
        message: MENSAJE_FECHA
    }),
    _ts_metadata("design:type", String)
], RegistrarCompromisoDto.prototype, "fechaRevision", void 0);
let CerrarCompromisoDto = class CerrarCompromisoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: _constants.RESULTADOS_COMPROMISO
    }),
    (0, _classvalidator.IsIn)(_constants.RESULTADOS_COMPROMISO),
    _ts_metadata("design:type", typeof ResultadoCompromiso === "undefined" ? Object : ResultadoCompromiso)
], CerrarCompromisoDto.prototype, "resultado", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Cumplió las 3 semanas siguientes"
    }),
    (0, _classvalidator.IsString)({
        message: _constants.MENSAJES_CONSOLIDADO.COMPROMISO_CIERRE_SIN_OBSERVACION
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: _constants.MENSAJES_CONSOLIDADO.COMPROMISO_CIERRE_SIN_OBSERVACION
    }),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], CerrarCompromisoDto.prototype, "observacion", void 0);
let ReprogramarCompromisoDto = class ReprogramarCompromisoDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "2026-12-20"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(FECHA_ISO, {
        message: MENSAJE_FECHA
    }),
    _ts_metadata("design:type", String)
], ReprogramarCompromisoDto.prototype, "fechaRevision", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], ReprogramarCompromisoDto.prototype, "descripcion", void 0);
let AnularCompromisoDto = class AnularCompromisoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Registrado en el docente equivocado"
    }),
    (0, _classvalidator.IsString)({
        message: _constants.MENSAJES_CONSOLIDADO.COMPROMISO_ANULACION_SIN_MOTIVO
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: _constants.MENSAJES_CONSOLIDADO.COMPROMISO_ANULACION_SIN_MOTIVO
    }),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], AnularCompromisoDto.prototype, "motivo", void 0);
let ListarCompromisosQueryDto = class ListarCompromisosQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], ListarCompromisosQueryDto.prototype, "consolidadoId", void 0);

//# sourceMappingURL=compromiso.dto.js.map