"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ReabrirAnioDto", {
    enumerable: true,
    get: function() {
        return ReabrirAnioDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classvalidator = require("class-validator");
const _constants = require("../constants");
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
let ReabrirAnioDto = class ReabrirAnioDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Corrección de libretas",
        maxLength: 500
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)({
        message: _constants.MENSAJES.reaperturaIncompleta
    }),
    (0, _classvalidator.MaxLength)(500, {
        message: _constants.MENSAJES.reaperturaIncompleta
    }),
    _ts_metadata("design:type", String)
], ReabrirAnioDto.prototype, "motivo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-01-15",
        description: "Último día en que el año permanece reabierto"
    }),
    (0, _classvalidator.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: _constants.MENSAJES.reaperturaIncompleta
    }),
    _ts_metadata("design:type", String)
], ReabrirAnioDto.prototype, "fechaLimite", void 0);

//# sourceMappingURL=reabrir-anio.dto.js.map