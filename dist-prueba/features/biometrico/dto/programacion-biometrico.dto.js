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
    get GuardarProgramacionDto () {
        return GuardarProgramacionDto;
    },
    get HoraProgramadaDto () {
        return HoraProgramadaDto;
    },
    get ProgramacionResponseDto () {
        return ProgramacionResponseDto;
    },
    get SincronizacionRelojResponseDto () {
        return SincronizacionRelojResponseDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classtransformer = require("class-transformer");
const _classvalidator = require("class-validator");
const _constants = require("../constants");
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
let HoraProgramadaDto = class HoraProgramadaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "07:00",
        description: "Hora de sincronización (HH:mm, 24 horas)"
    }),
    (0, _classvalidator.IsString)({
        message: _constants.MENSAJES_BIOMETRICO.HORA_INVALIDA
    }),
    (0, _classvalidator.Matches)(/^([01]\d|2[0-3]):[0-5]\d$/, {
        message: _constants.MENSAJES_BIOMETRICO.HORA_INVALIDA
    }),
    _ts_metadata("design:type", String)
], HoraProgramadaDto.prototype, "hora", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "1,2,3,4,5",
        description: "Días de la semana: 1 = lunes … 7 = domingo"
    }),
    (0, _classvalidator.IsString)({
        message: _constants.MENSAJES_BIOMETRICO.DIAS_INVALIDOS
    }),
    (0, _classvalidator.Matches)(/^[1-7](,[1-7])*$/, {
        message: _constants.MENSAJES_BIOMETRICO.DIAS_INVALIDOS
    }),
    _ts_metadata("design:type", String)
], HoraProgramadaDto.prototype, "dias", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: true
    }),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], HoraProgramadaDto.prototype, "activa", void 0);
let GuardarProgramacionDto = class GuardarProgramacionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            HoraProgramadaDto
        ],
        description: "Lista completa: reemplaza a la anterior"
    }),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ArrayMaxSize)(_constants.MAX_HORAS_PROGRAMACION),
    (0, _classvalidator.ValidateNested)({
        each: true
    }),
    (0, _classtransformer.Type)(()=>HoraProgramadaDto),
    _ts_metadata("design:type", Array)
], GuardarProgramacionDto.prototype, "horarios", void 0);
let ProgramacionResponseDto = class ProgramacionResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            HoraProgramadaDto
        ]
    }),
    _ts_metadata("design:type", Array)
], ProgramacionResponseDto.prototype, "horarios", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        nullable: true,
        type: String
    }),
    _ts_metadata("design:type", Object)
], ProgramacionResponseDto.prototype, "actualizadoEn", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ProgramacionResponseDto.prototype, "mensaje", void 0);
let SincronizacionRelojResponseDto = class SincronizacionRelojResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], SincronizacionRelojResponseDto.prototype, "relojSerie", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Última marca entregada a la base"
    }),
    _ts_metadata("design:type", String)
], SincronizacionRelojResponseDto.prototype, "ultimaMarca", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], SincronizacionRelojResponseDto.prototype, "ultimaSincronizacion", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        nullable: true,
        type: String
    }),
    _ts_metadata("design:type", Object)
], SincronizacionRelojResponseDto.prototype, "equipo", void 0);

//# sourceMappingURL=programacion-biometrico.dto.js.map