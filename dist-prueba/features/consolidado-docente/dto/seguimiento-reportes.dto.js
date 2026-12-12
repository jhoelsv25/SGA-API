"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: Object.getOwnPropertyDescriptor(all, name).get
    });
}
_export(exports, {
    get InformeMensualQueryDto () {
        return InformeMensualQueryDto;
    },
    get PendientesQueryDto () {
        return PendientesQueryDto;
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
let PendientesQueryDto = class PendientesQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Filtra por bimestre"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], PendientesQueryDto.prototype, "periodoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Filtra por docente"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], PendientesQueryDto.prototype, "docenteId", void 0);
let InformeMensualQueryDto = class InformeMensualQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2026-11",
        description: "Mes calendario AAAA-MM"
    }),
    (0, _classvalidator.Matches)(/^\d{4}-(0[1-9]|1[0-2])$/, {
        message: "El mes debe tener el formato AAAA-MM."
    }),
    _ts_metadata("design:type", String)
], InformeMensualQueryDto.prototype, "mes", void 0);

//# sourceMappingURL=seguimiento-reportes.dto.js.map