"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "HorarioEstudianteResponseDto", {
    enumerable: true,
    get: function() {
        return HorarioEstudianteResponseDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _bloquehorarioresponsedto = require("./bloque-horario-response.dto");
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
let HorarioEstudianteResponseDto = class HorarioEstudianteResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "UUID de la sección escolar asignada al estudiante",
        example: "sec-5a"
    }),
    _ts_metadata("design:type", String)
], HorarioEstudianteResponseDto.prototype, "seccionId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Lista de bloques del horario semanal de la sección escolar",
        type: [
            _bloquehorarioresponsedto.BloqueHorarioResponseDto
        ]
    }),
    _ts_metadata("design:type", Array)
], HorarioEstudianteResponseDto.prototype, "bloques", void 0);

//# sourceMappingURL=horario-estudiante-response.dto.js.map