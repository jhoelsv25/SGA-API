"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SearchPersonaResultDto", {
    enumerable: true,
    get: function() {
        return SearchPersonaResultDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _personaresponsedto = require("./persona-response.dto");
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
let SearchPersonaResultDto = class SearchPersonaResultDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: true
    }),
    _ts_metadata("design:type", Boolean)
], SearchPersonaResultDto.prototype, "encontrada", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: _personaresponsedto.PersonaResponseDto
    }),
    _ts_metadata("design:type", Object)
], SearchPersonaResultDto.prototype, "persona", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Esta persona ya está registrada. Se usarán sus datos."
    }),
    _ts_metadata("design:type", String)
], SearchPersonaResultDto.prototype, "mensaje", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: false,
        description: "True si la persona ya tiene la ficha indicada en destinoFicha"
    }),
    _ts_metadata("design:type", Boolean)
], SearchPersonaResultDto.prototype, "yaTieneFicha", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "estudiante",
        description: "Ficha académica vigente que debe darse de baja para registrar a la persona en destinoFicha"
    }),
    _ts_metadata("design:type", String)
], SearchPersonaResultDto.prototype, "requiereBajaDe", void 0);

//# sourceMappingURL=persona-search.dto.js.map