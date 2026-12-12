"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "NuevaVersionMedicionDto", {
    enumerable: true,
    get: function() {
        return NuevaVersionMedicionDto;
    }
});
const _classvalidator = require("class-validator");
const _swagger = require("@nestjs/swagger");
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
let NuevaVersionMedicionDto = class NuevaVersionMedicionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Justificaciones aprobadas tarde",
        description: "Motivo obligatorio para recalcular y congelar una nueva versión"
    }),
    (0, _classvalidator.IsString)({
        message: "El motivo debe ser texto."
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: _constants.MENSAJES_INDICADORES.NUEVA_VERSION_SIN_MOTIVO
    }),
    (0, _classvalidator.MaxLength)(500, {
        message: "El motivo no puede superar los 500 caracteres."
    }),
    _ts_metadata("design:type", String)
], NuevaVersionMedicionDto.prototype, "motivoCambio", void 0);

//# sourceMappingURL=nueva-version-medicion.dto.js.map