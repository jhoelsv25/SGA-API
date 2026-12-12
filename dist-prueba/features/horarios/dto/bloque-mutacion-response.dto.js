"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "BloqueMutacionResponseDto", {
    enumerable: true,
    get: function() {
        return BloqueMutacionResponseDto;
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
let BloqueMutacionResponseDto = class BloqueMutacionResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Datos del bloque de horario creado o actualizado",
        type: _bloquehorarioresponsedto.BloqueHorarioResponseDto
    }),
    _ts_metadata("design:type", typeof _bloquehorarioresponsedto.BloqueHorarioResponseDto === "undefined" ? Object : _bloquehorarioresponsedto.BloqueHorarioResponseDto)
], BloqueMutacionResponseDto.prototype, "bloque", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Lista de advertencias si las horas difieren del plan de estudios",
        type: [
            String
        ],
        example: [
            "Matemática tiene 5 horas en el horario y 6 en el plan de estudios."
        ]
    }),
    _ts_metadata("design:type", Array)
], BloqueMutacionResponseDto.prototype, "advertencias", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Mensaje informativo sobre la vigencia del horario guardado",
        example: "El horario se guardó. Los cambios rigen desde mañana."
    }),
    _ts_metadata("design:type", String)
], BloqueMutacionResponseDto.prototype, "mensaje", void 0);

//# sourceMappingURL=bloque-mutacion-response.dto.js.map