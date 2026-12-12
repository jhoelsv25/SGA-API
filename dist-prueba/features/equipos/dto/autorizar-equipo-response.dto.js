"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AutorizarEquipoResponseDto", {
    enumerable: true,
    get: function() {
        return AutorizarEquipoResponseDto;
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
let AutorizarEquipoResponseDto = class AutorizarEquipoResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Mensaje de confirmación"
    }),
    _ts_metadata("design:type", String)
], AutorizarEquipoResponseDto.prototype, "message", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Datos del equipo autorizado"
    }),
    _ts_metadata("design:type", typeof _equiporesponsedto.EquipoResponseDto === "undefined" ? Object : _equiporesponsedto.EquipoResponseDto)
], AutorizarEquipoResponseDto.prototype, "equipo", void 0);

//# sourceMappingURL=autorizar-equipo-response.dto.js.map