"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ListarPorSeccionResponseDto", {
    enumerable: true,
    get: function() {
        return ListarPorSeccionResponseDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _bloquehorarioresponsedto = require("./bloque-horario-response.dto");
const _resumenhorascursodto = require("./resumen-horas-curso.dto");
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
let ListarPorSeccionResponseDto = class ListarPorSeccionResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Lista de todos los bloques que componen el horario semanal de la sección",
        type: [
            _bloquehorarioresponsedto.BloqueHorarioResponseDto
        ]
    }),
    _ts_metadata("design:type", Array)
], ListarPorSeccionResponseDto.prototype, "bloques", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Comparativa de horas asignadas vs plan de estudios para cada curso",
        type: [
            _resumenhorascursodto.ResumenHorasCursoDto
        ]
    }),
    _ts_metadata("design:type", Array)
], ListarPorSeccionResponseDto.prototype, "resumenHoras", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Advertencias de inconsistencia horaria frente al plan de estudios",
        type: [
            String
        ],
        example: [
            "Matemática tiene 5 horas en el horario y 6 en el plan de estudios."
        ]
    }),
    _ts_metadata("design:type", Array)
], ListarPorSeccionResponseDto.prototype, "advertencias", void 0);

//# sourceMappingURL=listar-por-seccion-response.dto.js.map