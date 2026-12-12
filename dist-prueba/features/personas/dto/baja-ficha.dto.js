"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "DarBajaFichaActualDto", {
    enumerable: true,
    get: function() {
        return DarBajaFichaActualDto;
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
let DarBajaFichaActualDto = class DarBajaFichaActualDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Motivo de la baja de la ficha vigente",
        example: "Pasa a ser estudiante del colegio"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)({
        message: "Indique el motivo de la baja."
    }),
    (0, _classvalidator.MinLength)(5, {
        message: "El motivo debe tener al menos 5 caracteres."
    }),
    (0, _classvalidator.MaxLength)(255),
    _ts_metadata("design:type", String)
], DarBajaFichaActualDto.prototype, "motivo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Fecha de la baja (YYYY-MM-DD). Si se omite se usa la fecha de hoy.",
        example: "2026-11-07"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: "La fecha de baja debe tener formato YYYY-MM-DD."
    }),
    _ts_metadata("design:type", String)
], DarBajaFichaActualDto.prototype, "fecha", void 0);

//# sourceMappingURL=baja-ficha.dto.js.map