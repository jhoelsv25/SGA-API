"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "UpdateHorasPlanDto", {
    enumerable: true,
    get: function() {
        return UpdateHorasPlanDto;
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
let UpdateHorasPlanDto = class UpdateHorasPlanDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nuevas horas pedagógicas semanales (mayor que 0)",
        example: 7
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
], UpdateHorasPlanDto.prototype, "horasSemanales", void 0);

//# sourceMappingURL=update-horas-plan.dto.js.map