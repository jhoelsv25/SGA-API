"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "UpdateApoderadoDto", {
    enumerable: true,
    get: function() {
        return UpdateApoderadoDto;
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
let UpdateApoderadoDto = class UpdateApoderadoDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Ocupación o profesión del apoderado",
        example: "Contador Público"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", String)
], UpdateApoderadoDto.prototype, "ocupacion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Empresa o centro laboral",
        example: "Estudio Contable Ramos & Asociados"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(150),
    _ts_metadata("design:type", String)
], UpdateApoderadoDto.prototype, "centroLaboral", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Teléfono laboral",
        example: "014567890"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(20),
    _ts_metadata("design:type", String)
], UpdateApoderadoDto.prototype, "telefonoLaboral", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Grado de instrucción",
        example: "universitaria"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)({
        message: "El grado de instrucción no es válido."
    }),
    (0, _classvalidator.MaxLength)(30),
    _ts_metadata("design:type", typeof GradoInstruccion === "undefined" ? Object : GradoInstruccion)
], UpdateApoderadoDto.prototype, "gradoInstruccion", void 0);

//# sourceMappingURL=update-apoderado.dto.js.map