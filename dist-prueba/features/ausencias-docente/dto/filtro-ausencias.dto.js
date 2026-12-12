"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "FiltroAusenciasQueryDto", {
    enumerable: true,
    get: function() {
        return FiltroAusenciasQueryDto;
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
let FiltroAusenciasQueryDto = class FiltroAusenciasQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "UUID del periodo académico / bimestre para filtrar",
        example: "a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], FiltroAusenciasQueryDto.prototype, "periodoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "UUID del docente para filtrar",
        example: "b0eebc99-9c0b-4ef8-bb6d-6bb9bd380a22"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], FiltroAusenciasQueryDto.prototype, "docenteId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Fecha inicial de filtro en formato ISO 8601 (YYYY-MM-DD)",
        example: "2027-05-01"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsISO8601)(),
    _ts_metadata("design:type", String)
], FiltroAusenciasQueryDto.prototype, "fechaDesde", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Fecha final de filtro en formato ISO 8601 (YYYY-MM-DD)",
        example: "2027-05-31"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsISO8601)(),
    _ts_metadata("design:type", String)
], FiltroAusenciasQueryDto.prototype, "fechaHasta", void 0);

//# sourceMappingURL=filtro-ausencias.dto.js.map