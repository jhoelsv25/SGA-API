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
    get CredencialesKioskoDto () {
        return CredencialesKioskoDto;
    },
    get FirmarIngresoDto () {
        return FirmarIngresoDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classvalidator = require("class-validator");
const _constants = require("../../marcaciones/constants");
const _constants1 = require("../constants");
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
let CredencialesKioskoDto = class CredencialesKioskoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Código del carné (QR) o DNI",
        example: "CR-70123456"
    }),
    (0, _classvalidator.IsString)({
        message: _constants.MENSAJES_MARCACION.CODIGO_O_PIN_INCORRECTO
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: _constants.MENSAJES_MARCACION.CODIGO_O_PIN_INCORRECTO
    }),
    (0, _classvalidator.MaxLength)(50, {
        message: _constants.MENSAJES_MARCACION.CODIGO_O_PIN_INCORRECTO
    }),
    _ts_metadata("design:type", String)
], CredencialesKioskoDto.prototype, "codigo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "PIN de 4 dígitos o verificación del código de marcado",
        example: "1234"
    }),
    (0, _classvalidator.IsString)({
        message: _constants.MENSAJES_MARCACION.CODIGO_O_PIN_INCORRECTO
    }),
    (0, _classvalidator.Matches)(/^\S{1,4}$/, {
        message: _constants.MENSAJES_MARCACION.CODIGO_O_PIN_INCORRECTO
    }),
    _ts_metadata("design:type", String)
], CredencialesKioskoDto.prototype, "pin", void 0);
let FirmarIngresoDto = class FirmarIngresoDto extends CredencialesKioskoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Tema de la sesión",
        example: "Ecuaciones cuadráticas"
    }),
    (0, _classvalidator.IsString)({
        message: _constants1.MENSAJES_SESION.FALTA_TEMA
    }),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], FirmarIngresoDto.prototype, "tema", void 0);

//# sourceMappingURL=kiosko-sesiones.dto.js.map