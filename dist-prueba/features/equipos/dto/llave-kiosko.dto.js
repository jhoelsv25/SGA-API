"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "LlaveKioskoDto", {
    enumerable: true,
    get: function() {
        return LlaveKioskoDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classvalidator = require("class-validator");
const _firmakioskoutil = require("../utils/firma-kiosko.util");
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
let LlaveKioskoDto = class LlaveKioskoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Llave pública ECDSA P-256 generada por el navegador (base64url)"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.Matches)(_firmakioskoutil.FORMATO_LLAVE_PUBLICA_KIOSKO, {
        message: "El identificador del equipo no es válido."
    }),
    _ts_metadata("design:type", String)
], LlaveKioskoDto.prototype, "llavePublica", void 0);

//# sourceMappingURL=llave-kiosko.dto.js.map