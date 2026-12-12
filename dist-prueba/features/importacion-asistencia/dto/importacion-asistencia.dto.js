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
    get ConfirmarImportacionDto () {
        return ConfirmarImportacionDto;
    },
    get CorregirMarcasDto () {
        return CorregirMarcasDto;
    },
    get CrearImportacionDto () {
        return CrearImportacionDto;
    },
    get VincularEmpleadoDto () {
        return VincularEmpleadoDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classtransformer = require("class-transformer");
const _classvalidator = require("class-validator");
const _importacionasistenciaconstants = require("../constants/importacion-asistencia.constants");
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
let CrearImportacionDto = class CrearImportacionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2026-10",
        description: "Mes de la asistencia (AAAA-MM)"
    }),
    (0, _classvalidator.Matches)(/^\d{4}-(0[1-9]|1[0-2])$/, {
        message: _importacionasistenciaconstants.MENSAJES_IMPORTACION_FLUJO.MES_INVALIDO
    }),
    _ts_metadata("design:type", String)
], CrearImportacionDto.prototype, "mes", void 0);
let VincularEmpleadoDto = class VincularEmpleadoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Código (Employee ID) del reloj"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    (0, _classvalidator.MaxLength)(50),
    _ts_metadata("design:type", String)
], VincularEmpleadoDto.prototype, "codigo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Persona a la que corresponde; null ignora al empleado",
        nullable: true
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", Object)
], VincularEmpleadoDto.prototype, "personaId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Guardar el código como el código biométrico de la persona"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], VincularEmpleadoDto.prototype, "guardarEnPersona", void 0);
let CorregirMarcasDto = class CorregirMarcasDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    (0, _classvalidator.MaxLength)(50),
    _ts_metadata("design:type", String)
], CorregirMarcasDto.prototype, "codigo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2026-10-05"
    }),
    (0, _classvalidator.Matches)(/^\d{4}-\d{2}-\d{2}$/),
    _ts_metadata("design:type", String)
], CorregirMarcasDto.prototype, "fecha", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: [
            "07:55",
            "15:30"
        ],
        description: "Todas las marcas del día; vacío las borra"
    }),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ArrayMaxSize)(20),
    (0, _classvalidator.Matches)(/^([01]\d|2[0-3]):[0-5]\d$/, {
        each: true,
        message: _importacionasistenciaconstants.MENSAJES_IMPORTACION_FLUJO.HORA_INVALIDA
    }),
    (0, _classtransformer.Type)(()=>String),
    _ts_metadata("design:type", Array)
], CorregirMarcasDto.prototype, "marcas", void 0);
let ConfirmarImportacionDto = class ConfirmarImportacionDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Confirma que reemplaza la importación confirmada del mismo mes"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], ConfirmarImportacionDto.prototype, "reemplazar", void 0);

//# sourceMappingURL=importacion-asistencia.dto.js.map