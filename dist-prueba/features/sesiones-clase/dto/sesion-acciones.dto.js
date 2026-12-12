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
    get AprobarJustificacionDto () {
        return AprobarJustificacionDto;
    },
    get FiltrosBandejaJustificacionesDto () {
        return FiltrosBandejaJustificacionesDto;
    },
    get FiltrosHistorialJustificacionesDto () {
        return FiltrosHistorialJustificacionesDto;
    },
    get FirmaContingenciaDto () {
        return FirmaContingenciaDto;
    },
    get RangoSesionesQueryDto () {
        return RangoSesionesQueryDto;
    },
    get RechazarJustificacionDto () {
        return RechazarJustificacionDto;
    },
    get ReemplazoSesionDto () {
        return ReemplazoSesionDto;
    },
    get SalidaRealDto () {
        return SalidaRealDto;
    },
    get SolicitarJustificacionDto () {
        return SolicitarJustificacionDto;
    },
    get SugerirTemaDto () {
        return SugerirTemaDto;
    },
    get TemaSesionDto () {
        return TemaSesionDto;
    }
});
const _swagger = require("@nestjs/swagger");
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
let ReemplazoSesionDto = class ReemplazoSesionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Docente que dictará la sesión"
    }),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], ReemplazoSesionDto.prototype, "docenteId", void 0);
let FirmaContingenciaDto = class FirmaContingenciaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: [
            "ingreso",
            "salida"
        ]
    }),
    (0, _classvalidator.IsIn)([
        "ingreso",
        "salida"
    ], {
        message: "Indique si firma el ingreso o la salida."
    }),
    _ts_metadata("design:type", String)
], FirmaContingenciaDto.prototype, "tipo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Tema de la sesión; solo al firmar el ingreso"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], FirmaContingenciaDto.prototype, "tema", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "El kiosko del pabellón no enciende"
    }),
    (0, _classvalidator.IsString)({
        message: _constants.MENSAJES_CONTINGENCIA.FALTA_MOTIVO
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: _constants.MENSAJES_CONTINGENCIA.FALTA_MOTIVO
    }),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], FirmaContingenciaDto.prototype, "motivo", void 0);
let SalidaRealDto = class SalidaRealDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "13:25",
        description: "Hora en que el docente salió del aula"
    }),
    (0, _classvalidator.Matches)(/^([01]\d|2[0-3]):[0-5]\d$/, {
        message: _constants.MENSAJES_SALIDA_REAL.HORA_INVALIDA
    }),
    _ts_metadata("design:type", String)
], SalidaRealDto.prototype, "hora", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "El portero confirma que salió al terminar la clase"
    }),
    (0, _classvalidator.IsString)({
        message: _constants.MENSAJES_SALIDA_REAL.FALTA_SUSTENTO
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: _constants.MENSAJES_SALIDA_REAL.FALTA_SUSTENTO
    }),
    (0, _classvalidator.MaxLength)(_constants.SUSTENTO_SALIDA_MAXIMO),
    _ts_metadata("design:type", String)
], SalidaRealDto.prototype, "sustento", void 0);
let TemaSesionDto = class TemaSesionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Ecuaciones cuadráticas"
    }),
    (0, _classvalidator.IsString)({
        message: _constants.MENSAJES_SESION.FALTA_TEMA
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: _constants.MENSAJES_SESION.FALTA_TEMA
    }),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], TemaSesionDto.prototype, "tema", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Si es true, crea una unidad en borrador en Aula Virtual con el tema",
        default: false
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], TemaSesionDto.prototype, "crearEnAulaVirtual", void 0);
let SugerirTemaDto = class SugerirTemaDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "ec cuadraticas",
        description: "Borrador corto o palabras clave del docente para pulir con IA"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(200),
    _ts_metadata("design:type", String)
], SugerirTemaDto.prototype, "borrador", void 0);
let SolicitarJustificacionDto = class SolicitarJustificacionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "descanso_medico"
    }),
    (0, _classvalidator.IsString)({
        message: _constants.MENSAJES_SESION.JUSTIFICACION_SIN_MOTIVO
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: _constants.MENSAJES_SESION.JUSTIFICACION_SIN_MOTIVO
    }),
    (0, _classvalidator.MaxLength)(30),
    _ts_metadata("design:type", typeof MotivoJustificacion === "undefined" ? Object : MotivoJustificacion)
], SolicitarJustificacionDto.prototype, "motivo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Obligatoria solo con el motivo «Otro»"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], SolicitarJustificacionDto.prototype, "observacion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Enlace del documento (certificado, constancia)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(255),
    _ts_metadata("design:type", String)
], SolicitarJustificacionDto.prototype, "documentoUrl", void 0);
let AprobarJustificacionDto = class AprobarJustificacionDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Confirma la aprobación aunque supere el tope de permisos personales del año"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], AprobarJustificacionDto.prototype, "confirmarTope", void 0);
let FiltrosBandejaJustificacionesDto = class FiltrosBandejaJustificacionesDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({}),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(30),
    _ts_metadata("design:type", typeof MotivoJustificacion === "undefined" ? Object : MotivoJustificacion)
], FiltrosBandejaJustificacionesDto.prototype, "motivo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "true para ver solo las solicitudes vencidas"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(/^(true|false)$/, {
        message: "Use true o false."
    }),
    _ts_metadata("design:type", String)
], FiltrosBandejaJustificacionesDto.prototype, "vencidas", void 0);
let FiltrosHistorialJustificacionesDto = class FiltrosHistorialJustificacionesDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "2028-05-01",
        description: "Fecha de resolución, desde"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: "La fecha debe tener el formato AAAA-MM-DD."
    }),
    _ts_metadata("design:type", String)
], FiltrosHistorialJustificacionesDto.prototype, "desde", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "2028-05-31",
        description: "Fecha de resolución, hasta"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: "La fecha debe tener el formato AAAA-MM-DD."
    }),
    _ts_metadata("design:type", String)
], FiltrosHistorialJustificacionesDto.prototype, "hasta", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        enum: [
            "aprobada",
            "rechazada"
        ]
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)([
        "aprobada",
        "rechazada"
    ]),
    _ts_metadata("design:type", String)
], FiltrosHistorialJustificacionesDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({}),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(30),
    _ts_metadata("design:type", typeof MotivoJustificacion === "undefined" ? Object : MotivoJustificacion)
], FiltrosHistorialJustificacionesDto.prototype, "motivo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], FiltrosHistorialJustificacionesDto.prototype, "docenteId", void 0);
let RechazarJustificacionDto = class RechazarJustificacionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "No presentó documento"
    }),
    (0, _classvalidator.IsString)({
        message: _constants.MENSAJES_SESION.RECHAZO_SIN_COMENTARIO
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: _constants.MENSAJES_SESION.RECHAZO_SIN_COMENTARIO
    }),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], RechazarJustificacionDto.prototype, "comentario", void 0);
let RangoSesionesQueryDto = class RangoSesionesQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2028-05-10"
    }),
    (0, _classvalidator.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: "La fecha debe tener el formato AAAA-MM-DD."
    }),
    _ts_metadata("design:type", String)
], RangoSesionesQueryDto.prototype, "desde", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2028-07-16"
    }),
    (0, _classvalidator.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: "La fecha debe tener el formato AAAA-MM-DD."
    }),
    _ts_metadata("design:type", String)
], RangoSesionesQueryDto.prototype, "hasta", void 0);

//# sourceMappingURL=sesion-acciones.dto.js.map