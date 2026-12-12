"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "UpdateGradoDto", {
    enumerable: true,
    get: function() {
        return UpdateGradoDto;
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
let UpdateGradoDto = class UpdateGradoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre visible del grado de secundaria",
        example: "5.° de secundaria",
        maxLength: 50
    }),
    (0, _classvalidator.IsString)({
        message: "El nombre del grado debe ser un texto."
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El nombre del grado no puede estar vacío."
    }),
    (0, _classvalidator.MaxLength)(50, {
        message: "El nombre no puede exceder 50 caracteres."
    }),
    _ts_metadata("design:type", String)
], UpdateGradoDto.prototype, "nombre", void 0);

//# sourceMappingURL=update-grado.dto.js.map