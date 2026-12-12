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
    get AsignarCodigoBiometricoDto () {
        return AsignarCodigoBiometricoDto;
    },
    get CodigoBiometricoResponseDto () {
        return CodigoBiometricoResponseDto;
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
let AsignarCodigoBiometricoDto = class AsignarCodigoBiometricoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID de la persona en el reloj",
        example: "152"
    }),
    (0, _classvalidator.IsString)({
        message: _constants.MENSAJES_BIOMETRICO.CODIGO_INVALIDO
    }),
    (0, _classvalidator.Matches)(/^[A-Za-z0-9]{1,20}$/, {
        message: _constants.MENSAJES_BIOMETRICO.CODIGO_INVALIDO
    }),
    _ts_metadata("design:type", String)
], AsignarCodigoBiometricoDto.prototype, "codigo", void 0);
let CodigoBiometricoResponseDto = class CodigoBiometricoResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], CodigoBiometricoResponseDto.prototype, "personaId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], CodigoBiometricoResponseDto.prototype, "nombreCompleto", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        nullable: true,
        type: String
    }),
    _ts_metadata("design:type", Object)
], CodigoBiometricoResponseDto.prototype, "codigoBiometrico", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], CodigoBiometricoResponseDto.prototype, "mensaje", void 0);

//# sourceMappingURL=codigo-biometrico.dto.js.map