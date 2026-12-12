"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ResumenHorasCursoDto", {
    enumerable: true,
    get: function() {
        return ResumenHorasCursoDto;
    }
});
const _swagger = require("@nestjs/swagger");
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
let ResumenHorasCursoDto = class ResumenHorasCursoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "UUID del curso",
        example: "curso-mat"
    }),
    _ts_metadata("design:type", String)
], ResumenHorasCursoDto.prototype, "cursoId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre del curso",
        example: "Matemática"
    }),
    _ts_metadata("design:type", String)
], ResumenHorasCursoDto.prototype, "cursoNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Total de horas pedagógicas asignadas en el horario semanal",
        example: 6
    }),
    _ts_metadata("design:type", Number)
], ResumenHorasCursoDto.prototype, "horasHorario", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Total de horas pedagógicas requeridas según el plan de estudios",
        example: 6
    }),
    _ts_metadata("design:type", Number)
], ResumenHorasCursoDto.prototype, "horasPlan", void 0);

//# sourceMappingURL=resumen-horas-curso.dto.js.map