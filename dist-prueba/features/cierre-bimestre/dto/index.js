"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AutorizarBimestreDto", {
    enumerable: true,
    get: function() {
        return AutorizarBimestreDto;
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
let AutorizarBimestreDto = class AutorizarBimestreDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID del bimestre cerrado"
    }),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], AutorizarBimestreDto.prototype, "periodoId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Corregir marcaciones de la semana 8",
        maxLength: 500
    }),
    (0, _classvalidator.IsString)({
        message: "Indique el motivo de la autorización."
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "Indique el motivo de la autorización."
    }),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], AutorizarBimestreDto.prototype, "motivo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-05-20",
        description: "Último día en que se puede modificar"
    }),
    (0, _classvalidator.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: "La fecha límite debe tener el formato AAAA-MM-DD."
    }),
    _ts_metadata("design:type", String)
], AutorizarBimestreDto.prototype, "vigenteHasta", void 0);

//# sourceMappingURL=index.js.map