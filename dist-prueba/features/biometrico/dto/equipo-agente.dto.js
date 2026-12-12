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
    get EstadoEquipoAgenteQueryDto () {
        return EstadoEquipoAgenteQueryDto;
    },
    get EstadoEquipoAgenteResponseDto () {
        return EstadoEquipoAgenteResponseDto;
    },
    get SolicitarEquipoAgenteDto () {
        return SolicitarEquipoAgenteDto;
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
let SolicitarEquipoAgenteDto = class SolicitarEquipoAgenteDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "biometrico",
        description: "Nombre de usuario (cuenta de servicio)"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)({
        message: "La cuenta es obligatoria."
    }),
    (0, _classvalidator.MaxLength)(50),
    _ts_metadata("design:type", String)
], SolicitarEquipoAgenteDto.prototype, "cuenta", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Huella única del equipo (hash)",
        maxLength: 128
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)({
        message: "equipoHash es obligatorio."
    }),
    (0, _classvalidator.MaxLength)(128),
    _ts_metadata("design:type", String)
], SolicitarEquipoAgenteDto.prototype, "equipoHash", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "PC-RELOJ-SECRETARIA",
        description: "Nombre del equipo"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)({
        message: "El nombre del equipo es obligatorio."
    }),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", String)
], SolicitarEquipoAgenteDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Windows",
        description: "Plataforma que reporta el programa (informativa)"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)({
        message: "La plataforma es obligatoria."
    }),
    (0, _classvalidator.MaxLength)(50),
    _ts_metadata("design:type", String)
], SolicitarEquipoAgenteDto.prototype, "plataforma", void 0);
let EstadoEquipoAgenteQueryDto = class EstadoEquipoAgenteQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "biometrico"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)({
        message: "La cuenta es obligatoria."
    }),
    (0, _classvalidator.MaxLength)(50),
    _ts_metadata("design:type", String)
], EstadoEquipoAgenteQueryDto.prototype, "cuenta", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        maxLength: 128
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)({
        message: "equipoHash es obligatorio."
    }),
    (0, _classvalidator.MaxLength)(128),
    _ts_metadata("design:type", String)
], EstadoEquipoAgenteQueryDto.prototype, "equipoHash", void 0);
let EstadoEquipoAgenteResponseDto = class EstadoEquipoAgenteResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: [
            "pendiente",
            "aprobado",
            "rechazado",
            "revocado"
        ]
    }),
    _ts_metadata("design:type", String)
], EstadoEquipoAgenteResponseDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        nullable: true,
        type: String,
        description: "Fecha límite de la aprobación (ISO-8601 UTC) o null si no vence"
    }),
    _ts_metadata("design:type", Object)
], EstadoEquipoAgenteResponseDto.prototype, "vigenteHasta", void 0);

//# sourceMappingURL=equipo-agente.dto.js.map