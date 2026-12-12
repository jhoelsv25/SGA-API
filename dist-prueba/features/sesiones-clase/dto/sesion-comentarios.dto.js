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
    get ComentarSesionDto () {
        return ComentarSesionDto;
    },
    get ComentarioSesionDto () {
        return ComentarioSesionDto;
    },
    get ComentariosSesionResponseDto () {
        return ComentariosSesionResponseDto;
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
let ComentarSesionDto = class ComentarSesionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Se vio al grupo muy participativo; revisar la ficha de la unidad."
    }),
    (0, _classvalidator.IsString)({
        message: _constants.MENSAJES_COMENTARIOS_SESION.FALTA_TEXTO
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: _constants.MENSAJES_COMENTARIOS_SESION.FALTA_TEXTO
    }),
    (0, _classvalidator.MaxLength)(2000),
    _ts_metadata("design:type", String)
], ComentarSesionDto.prototype, "texto", void 0);
let ComentarioSesionDto = class ComentarioSesionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ComentarioSesionDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ComentarioSesionDto.prototype, "usuarioId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ComentarioSesionDto.prototype, "autor", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Rol con el que comentó"
    }),
    _ts_metadata("design:type", String)
], ComentarioSesionDto.prototype, "rol", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ComentarioSesionDto.prototype, "texto", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ComentarioSesionDto.prototype, "creadoEn", void 0);
let ComentariosSesionResponseDto = class ComentariosSesionResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            ComentarioSesionDto
        ]
    }),
    _ts_metadata("design:type", Array)
], ComentariosSesionResponseDto.prototype, "comentarios", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Si el perfil activo puede dejar un comentario en esta sesión"
    }),
    _ts_metadata("design:type", Boolean)
], ComentariosSesionResponseDto.prototype, "puedeComentar", void 0);

//# sourceMappingURL=sesion-comentarios.dto.js.map