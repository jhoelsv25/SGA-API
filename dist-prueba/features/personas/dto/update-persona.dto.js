"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "UpdatePersonaDto", {
    enumerable: true,
    get: function() {
        return UpdatePersonaDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classvalidator = require("class-validator");
const _createpersonadto = require("./create-persona.dto");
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
let UpdatePersonaDto = class UpdatePersonaDto extends (0, _swagger.PartialType)(_createpersonadto.CreatePersonaDto) {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Corrección de apellido según partida de nacimiento",
        description: "Motivo de la corrección. Obligatorio cuando se modifican datos críticos de una persona con ficha o cuenta activa."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MinLength)(5, {
        message: "El motivo debe tener al menos 5 caracteres."
    }),
    _ts_metadata("design:type", String)
], UpdatePersonaDto.prototype, "motivo", void 0);

//# sourceMappingURL=update-persona.dto.js.map