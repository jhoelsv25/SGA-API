"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AsignarDocenteDto", {
    enumerable: true,
    get: function() {
        return AsignarDocenteDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classvalidator = require("class-validator");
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
let AsignarDocenteDto = class AsignarDocenteDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "UUID del docente a asignar, o null para desasignar",
        example: "b3f07297-c88c-4a39-a9a3-568393557e4e",
        nullable: true
    }),
    (0, _classvalidator.ValidateIf)((_object, value)=>value !== null && value !== undefined),
    (0, _classvalidator.IsUUID)("4", {
        message: "El ID del docente debe ser un UUID válido."
    }),
    (0, _classvalidator.IsOptional)(),
    _ts_metadata("design:type", Object)
], AsignarDocenteDto.prototype, "docenteId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Confirmar la asignación aunque el docente supere su jornada laboral",
        example: false,
        default: false
    }),
    (0, _classvalidator.IsBoolean)({
        message: "El valor de confirmación debe ser booleano."
    }),
    (0, _classvalidator.IsOptional)(),
    _ts_metadata("design:type", Boolean)
], AsignarDocenteDto.prototype, "confirmarExceso", void 0);

//# sourceMappingURL=asignar-docente.dto.js.map