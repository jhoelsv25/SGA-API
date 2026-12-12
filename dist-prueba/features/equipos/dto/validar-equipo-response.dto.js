"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ValidarEquipoResponseDto", {
    enumerable: true,
    get: function() {
        return ValidarEquipoResponseDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _equiporesponsedto = require("./equipo-response.dto");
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
let ValidarEquipoResponseDto = class ValidarEquipoResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Indica si el equipo es válido, está autorizado y activo"
    }),
    _ts_metadata("design:type", Boolean)
], ValidarEquipoResponseDto.prototype, "valido", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Mensaje de estado"
    }),
    _ts_metadata("design:type", String)
], ValidarEquipoResponseDto.prototype, "message", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Datos públicos del equipo validado"
    }),
    _ts_metadata("design:type", typeof _equiporesponsedto.EquipoResponseDto === "undefined" ? Object : _equiporesponsedto.EquipoResponseDto)
], ValidarEquipoResponseDto.prototype, "equipo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Código de la computadora que llama"
    }),
    _ts_metadata("design:type", String)
], ValidarEquipoResponseDto.prototype, "codigo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Nombre y código de la computadora, para reconocerla"
    }),
    _ts_metadata("design:type", Object)
], ValidarEquipoResponseDto.prototype, "computadora", void 0);

//# sourceMappingURL=validar-equipo-response.dto.js.map