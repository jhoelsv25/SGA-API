"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "BuscarAccesosDto", {
    enumerable: true,
    get: function() {
        return BuscarAccesosDto;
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
let BuscarAccesosDto = class BuscarAccesosDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "DNI o nombres y apellidos (mínimo 3 caracteres)"
    }),
    (0, _classtransformer.Transform)(({ value })=>typeof value === "string" ? value.trim() : value),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MinLength)(3, {
        message: "Escriba al menos 3 caracteres."
    }),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", String)
], BuscarAccesosDto.prototype, "q", void 0);

//# sourceMappingURL=accesos.dto.js.map