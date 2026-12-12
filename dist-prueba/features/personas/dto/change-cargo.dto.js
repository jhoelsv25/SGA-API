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
    get CargoAsignadoResponseDto () {
        return CargoAsignadoResponseDto;
    },
    get ChangeCargoDto () {
        return ChangeCargoDto;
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
let ChangeCargoDto = class ChangeCargoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID del nuevo cargo a asignar"
    }),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], ChangeCargoDto.prototype, "cargoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Fecha desde la que inicia el nuevo cargo (por defecto, hoy)",
        example: "2027-08-01"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsDateString)(),
    _ts_metadata("design:type", String)
], ChangeCargoDto.prototype, "fechaInicio", void 0);
let CargoAsignadoResponseDto = class CargoAsignadoResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre del cargo vigente"
    }),
    _ts_metadata("design:type", String)
], CargoAsignadoResponseDto.prototype, "cargoVigente", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Roles sugeridos por el nuevo cargo (IDs)",
        type: [
            String
        ]
    }),
    _ts_metadata("design:type", Array)
], CargoAsignadoResponseDto.prototype, "rolesSugeridosIds", void 0);

//# sourceMappingURL=change-cargo.dto.js.map