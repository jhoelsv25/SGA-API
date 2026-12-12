"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AnularIncidenciaDto", {
    enumerable: true,
    get: function() {
        return AnularIncidenciaDto;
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
let AnularIncidenciaDto = class AnularIncidenciaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Motivo obligatorio de la anulación de la incidencia o registro",
        example: "Registro duplicado por error de digitación."
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)({
        message: "Indique el motivo de la anulación."
    }),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], AnularIncidenciaDto.prototype, "motivo", void 0);

//# sourceMappingURL=anular-incidencia.dto.js.map