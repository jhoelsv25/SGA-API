"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "RetirarMatriculaDto", {
    enumerable: true,
    get: function() {
        return RetirarMatriculaDto;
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
let RetirarMatriculaDto = class RetirarMatriculaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fecha de retiro del estudiante (YYYY-MM-DD)",
        example: "2027-08-15"
    }),
    (0, _classvalidator.IsDateString)({}, {
        message: "Formato de fecha inválido (debe ser YYYY-MM-DD)"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "La fecha de retiro es obligatoria"
    }),
    _ts_metadata("design:type", String)
], RetirarMatriculaDto.prototype, "fechaRetiro", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Motivo del retiro",
        example: "Cambio de domicilio a otra región"
    }),
    (0, _classvalidator.IsString)({
        message: "El motivo debe ser una cadena de texto"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El motivo del retiro es obligatorio"
    }),
    (0, _classvalidator.MinLength)(3, {
        message: "El motivo debe tener al menos 3 caracteres"
    }),
    (0, _classvalidator.MaxLength)(255, {
        message: "El motivo no puede exceder 255 caracteres"
    }),
    _ts_metadata("design:type", String)
], RetirarMatriculaDto.prototype, "motivoRetiro", void 0);

//# sourceMappingURL=retirar-matricula.dto.js.map