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
    get ControlDiarioQueryDto () {
        return ControlDiarioQueryDto;
    },
    get ControlDiarioResponseDto () {
        return ControlDiarioResponseDto;
    },
    get ControlMensualQueryDto () {
        return ControlMensualQueryDto;
    },
    get ControlMensualResponseDto () {
        return ControlMensualResponseDto;
    },
    get DiaDePersonaDto () {
        return DiaDePersonaDto;
    },
    get HorarioEsperadoDto () {
        return HorarioEsperadoDto;
    },
    get PersonaControlDto () {
        return PersonaControlDto;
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
let ControlDiarioQueryDto = class ControlDiarioQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Fecha YYYY-MM-DD; por defecto, hoy"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: "La fecha debe tener el formato AAAA-MM-DD."
    }),
    (0, _classvalidator.IsDateString)({
        strict: true
    }, {
        message: "La fecha no es válida."
    }),
    _ts_metadata("design:type", String)
], ControlDiarioQueryDto.prototype, "fecha", void 0);
let ControlMensualQueryDto = class ControlMensualQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Mes YYYY-MM; por defecto, el actual"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(/^\d{4}-(0[1-9]|1[0-2])$/, {
        message: "El mes debe tener el formato AAAA-MM."
    }),
    _ts_metadata("design:type", String)
], ControlMensualQueryDto.prototype, "mes", void 0);
let HorarioEsperadoDto = class HorarioEsperadoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: [
            "clases",
            "turno"
        ]
    }),
    _ts_metadata("design:type", String)
], HorarioEsperadoDto.prototype, "fuente", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], HorarioEsperadoDto.prototype, "entrada", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], HorarioEsperadoDto.prototype, "salida", void 0);
let DiaDePersonaDto = class DiaDePersonaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], DiaDePersonaDto.prototype, "fecha", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", typeof EstadoDia === "undefined" ? Object : EstadoDia)
], DiaDePersonaDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: HorarioEsperadoDto,
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], DiaDePersonaDto.prototype, "horario", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], DiaDePersonaDto.prototype, "entrada", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], DiaDePersonaDto.prototype, "salida", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        isArray: true
    }),
    _ts_metadata("design:type", Array)
], DiaDePersonaDto.prototype, "sesiones", void 0);
let PersonaControlDto = class PersonaControlDto extends DiaDePersonaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], PersonaControlDto.prototype, "personaId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], PersonaControlDto.prototype, "nombreCompleto", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], PersonaControlDto.prototype, "fotoUrl", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: [
            "docentes",
            "administrativos"
        ]
    }),
    _ts_metadata("design:type", String)
], PersonaControlDto.prototype, "tipoPersona", void 0);
let ControlDiarioResponseDto = class ControlDiarioResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ControlDiarioResponseDto.prototype, "fecha", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Boolean)
], ControlDiarioResponseDto.prototype, "esHoy", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "El calendario suspende las clases ese día"
    }),
    _ts_metadata("design:type", Boolean)
], ControlDiarioResponseDto.prototype, "sinClases", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Sin clases, pero el personal trabaja"
    }),
    _ts_metadata("design:type", Boolean)
], ControlDiarioResponseDto.prototype, "personalLabora", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            PersonaControlDto
        ]
    }),
    _ts_metadata("design:type", Array)
], ControlDiarioResponseDto.prototype, "personas", void 0);
let ControlMensualResponseDto = class ControlMensualResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ControlMensualResponseDto.prototype, "mes", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ControlMensualResponseDto.prototype, "personaId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ControlMensualResponseDto.prototype, "nombreCompleto", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: [
            "docentes",
            "administrativos"
        ]
    }),
    _ts_metadata("design:type", String)
], ControlMensualResponseDto.prototype, "tipoPersona", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            DiaDePersonaDto
        ]
    }),
    _ts_metadata("design:type", Array)
], ControlMensualResponseDto.prototype, "dias", void 0);

//# sourceMappingURL=control-diario.dto.js.map