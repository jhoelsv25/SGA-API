"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CerrarMedicionDto", {
    enumerable: true,
    get: function() {
        return CerrarMedicionDto;
    }
});
const _classvalidator = require("class-validator");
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
let CerrarMedicionDto = class CerrarMedicionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "UUID del período académico cerrado a medir"
    }),
    (0, _classvalidator.IsUUID)("4", {
        message: "El ID del período debe ser un UUID válido."
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El ID del período es obligatorio."
    }),
    _ts_metadata("design:type", String)
], CerrarMedicionDto.prototype, "periodoId", void 0);

//# sourceMappingURL=cerrar-medicion.dto.js.map