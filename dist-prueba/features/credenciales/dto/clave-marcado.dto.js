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
    get AsignarClaveMarcadoDto () {
        return AsignarClaveMarcadoDto;
    },
    get ClaveGeneradaDto () {
        return ClaveGeneradaDto;
    },
    get ClaveMarcadoDto () {
        return ClaveMarcadoDto;
    },
    get GeneracionClavesResponseDto () {
        return GeneracionClavesResponseDto;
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
let AsignarClaveMarcadoDto = class AsignarClaveMarcadoDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Código de 3 o 4 cifras; vacío conserva el actual o genera uno",
        example: "4821"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(/^\d{3,4}$/, {
        message: _constants.CREDENCIAL_MESSAGES.CODIGO_INVALIDO
    }),
    _ts_metadata("design:type", String)
], AsignarClaveMarcadoDto.prototype, "codigo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Verificación de 1 o 2 caracteres sin espacios; vacío genera una",
        example: "L"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(/^\S{1,2}$/, {
        message: _constants.CREDENCIAL_MESSAGES.VERIFICACION_INVALIDA
    }),
    _ts_metadata("design:type", String)
], AsignarClaveMarcadoDto.prototype, "verificacion", void 0);
let ClaveMarcadoDto = class ClaveMarcadoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ClaveMarcadoDto.prototype, "codigo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Se muestra una sola vez"
    }),
    _ts_metadata("design:type", String)
], ClaveMarcadoDto.prototype, "verificacion", void 0);
let ClaveGeneradaDto = class ClaveGeneradaDto extends ClaveMarcadoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ClaveGeneradaDto.prototype, "personaId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ClaveGeneradaDto.prototype, "documento", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ClaveGeneradaDto.prototype, "nombreCompleto", void 0);
let GeneracionClavesResponseDto = class GeneracionClavesResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            ClaveGeneradaDto
        ]
    }),
    _ts_metadata("design:type", Array)
], GeneracionClavesResponseDto.prototype, "generadas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Personal sin carné activo, que aún no recibe código"
    }),
    _ts_metadata("design:type", Number)
], GeneracionClavesResponseDto.prototype, "sinCarne", void 0);

//# sourceMappingURL=clave-marcado.dto.js.map