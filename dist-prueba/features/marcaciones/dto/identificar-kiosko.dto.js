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
    get IdentificacionKioskoResponseDto () {
        return IdentificacionKioskoResponseDto;
    },
    get IdentificarKioskoDto () {
        return IdentificarKioskoDto;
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
let IdentificarKioskoDto = class IdentificarKioskoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Código de marcado de 3 o 4 cifras",
        example: "4821"
    }),
    (0, _classvalidator.IsString)({
        message: _constants.MENSAJES_MARCACION.CODIGO_DE_MARCADO_INCORRECTO
    }),
    (0, _classvalidator.Matches)(/^\d{3,4}$/, {
        message: _constants.MENSAJES_MARCACION.CODIGO_DE_MARCADO_INCORRECTO
    }),
    _ts_metadata("design:type", String)
], IdentificarKioskoDto.prototype, "codigo", void 0);
let IdentificacionKioskoResponseDto = class IdentificacionKioskoResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], IdentificacionKioskoResponseDto.prototype, "nombreCompleto", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Docente o Personal"
    }),
    _ts_metadata("design:type", String)
], IdentificacionKioskoResponseDto.prototype, "funcion", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        nullable: true,
        type: String
    }),
    _ts_metadata("design:type", Object)
], IdentificacionKioskoResponseDto.prototype, "fotoUrl", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Caracteres que tiene su verificación"
    }),
    _ts_metadata("design:type", Number)
], IdentificacionKioskoResponseDto.prototype, "longitudVerificacion", void 0);

//# sourceMappingURL=identificar-kiosko.dto.js.map