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
    get BloquesLoteResponseDto () {
        return BloquesLoteResponseDto;
    },
    get CrearBloquesLoteDto () {
        return CrearBloquesLoteDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classtransformer = require("class-transformer");
const _classvalidator = require("class-validator");
const _bloquehorarioresponsedto = require("./bloque-horario-response.dto");
const _createbloquehorariodto = require("./create-bloque-horario.dto");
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
let CrearBloquesLoteDto = class CrearBloquesLoteDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            _createbloquehorariodto.CreateBloqueHorarioDto
        ],
        description: "Lista de bloques de horario a registrar en lote"
    }),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ArrayMinSize)(1, {
        message: "Debe enviar al menos un bloque de horario."
    }),
    (0, _classvalidator.ValidateNested)({
        each: true
    }),
    (0, _classtransformer.Type)(()=>_createbloquehorariodto.CreateBloqueHorarioDto),
    _ts_metadata("design:type", Array)
], CrearBloquesLoteDto.prototype, "bloques", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        default: false,
        description: "Si es true, reemplaza los bloques actuales de la sección siempre que no tengan sesiones registradas."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], CrearBloquesLoteDto.prototype, "reemplazarExistentes", void 0);
let BloquesLoteResponseDto = class BloquesLoteResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            _bloquehorarioresponsedto.BloqueHorarioResponseDto
        ]
    }),
    _ts_metadata("design:type", Array)
], BloquesLoteResponseDto.prototype, "bloques", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 30
    }),
    _ts_metadata("design:type", Number)
], BloquesLoteResponseDto.prototype, "totalCreados", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            String
        ]
    }),
    _ts_metadata("design:type", Array)
], BloquesLoteResponseDto.prototype, "advertencias", void 0);

//# sourceMappingURL=crear-bloques-lote.dto.js.map