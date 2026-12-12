"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ResolverSolicitudRevisionDto", {
    enumerable: true,
    get: function() {
        return ResolverSolicitudRevisionDto;
    }
});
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
let ResolverSolicitudRevisionDto = class ResolverSolicitudRevisionDto {
};
_ts_decorate([
    (0, _classvalidator.IsIn)([
        "aceptar",
        "rechazar"
    ]),
    _ts_metadata("design:type", String)
], ResolverSolicitudRevisionDto.prototype, "accion", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(1000),
    _ts_metadata("design:type", String)
], ResolverSolicitudRevisionDto.prototype, "respuesta", void 0);

//# sourceMappingURL=resolver-solicitud-revision.dto.js.map