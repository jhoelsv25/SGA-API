"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AddCursoPlanDto", {
    enumerable: true,
    get: function() {
        return AddCursoPlanDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classtransformer = require("class-transformer");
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
let AddCursoPlanDto = class AddCursoPlanDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID del curso a incorporar al plan de estudios",
        example: "b2d2f7a1-5c74-4b52-9b21-4f129a0c7e2b"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El ID del curso es obligatorio."
    }),
    (0, _classvalidator.IsUUID)("4", {
        message: "El ID del curso debe ser un UUID válido."
    }),
    _ts_metadata("design:type", String)
], AddCursoPlanDto.prototype, "cursoId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Horas pedagógicas semanales (mayor que 0)",
        example: 6
    }),
    (0, _classtransformer.Transform)(({ value })=>value !== undefined && value !== null ? Number(value) : value),
    (0, _classvalidator.IsNotEmpty)({
        message: "Las horas semanales son obligatorias."
    }),
    (0, _classvalidator.IsInt)({
        message: "Las horas semanales deben ser un número entero."
    }),
    (0, _classvalidator.Min)(1, {
        message: "Las horas semanales deben ser mayores que 0."
    }),
    _ts_metadata("design:type", Number)
], AddCursoPlanDto.prototype, "horasSemanales", void 0);

//# sourceMappingURL=add-curso-plan.dto.js.map