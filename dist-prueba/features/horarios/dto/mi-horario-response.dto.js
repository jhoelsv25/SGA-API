"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MiHorarioResponseDto", {
    enumerable: true,
    get: function() {
        return MiHorarioResponseDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _bloquedocenteresponsedto = require("./bloque-docente-response.dto");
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
let MiHorarioResponseDto = class MiHorarioResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "UUID del docente titular del horario",
        example: "doc-quispe"
    }),
    _ts_metadata("design:type", String)
], MiHorarioResponseDto.prototype, "docenteId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Lista de bloques de horario asignados al docente durante la semana",
        type: [
            _bloquedocenteresponsedto.BloqueDocenteResponseDto
        ]
    }),
    _ts_metadata("design:type", Array)
], MiHorarioResponseDto.prototype, "bloques", void 0);

//# sourceMappingURL=mi-horario-response.dto.js.map