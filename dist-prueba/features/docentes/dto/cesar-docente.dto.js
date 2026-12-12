"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CesarDocenteDto", {
    enumerable: true,
    get: function() {
        return CesarDocenteDto;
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
let CesarDocenteDto = class CesarDocenteDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fecha en la que concluyen sus labores docentes (YYYY-MM-DD)",
        example: "2026-12-31"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "La fecha de cese es obligatoria."
    }),
    (0, _classvalidator.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: "La fecha de cese debe tener formato YYYY-MM-DD."
    }),
    _ts_metadata("design:type", String)
], CesarDocenteDto.prototype, "fechaCese", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Motivo justificatorio del cese docente",
        example: "Término de contrato laboral"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CesarDocenteDto.prototype, "motivo", void 0);

//# sourceMappingURL=cesar-docente.dto.js.map