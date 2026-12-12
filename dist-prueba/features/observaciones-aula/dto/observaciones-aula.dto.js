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
    get AgregarCompromisoDto () {
        return AgregarCompromisoDto;
    },
    get AnioQueryDto () {
        return AnioQueryDto;
    },
    get CalificarDesempenoDto () {
        return CalificarDesempenoDto;
    },
    get CancelarObservacionDto () {
        return CancelarObservacionDto;
    },
    get CerrarCompromisoObsDto () {
        return CerrarCompromisoObsDto;
    },
    get CerrarNotasDto () {
        return CerrarNotasDto;
    },
    get CerrarRetroalimentacionDto () {
        return CerrarRetroalimentacionDto;
    },
    get ComentarioDocenteDto () {
        return ComentarioDocenteDto;
    },
    get CorregirCalificacionDto () {
        return CorregirCalificacionDto;
    },
    get CorregirCompromisoDto () {
        return CorregirCompromisoDto;
    },
    get CrearInstrumentoDto () {
        return CrearInstrumentoDto;
    },
    get DesempenoInstrumentoDto () {
        return DesempenoInstrumentoDto;
    },
    get EditarNotaDto () {
        return EditarNotaDto;
    },
    get FiltroObservacionesQueryDto () {
        return FiltroObservacionesQueryDto;
    },
    get IniciarObservacionDto () {
        return IniciarObservacionDto;
    },
    get MatrizQueryDto () {
        return MatrizQueryDto;
    },
    get NivelInstrumentoDto () {
        return NivelInstrumentoDto;
    },
    get ProgramarObservacionDto () {
        return ProgramarObservacionDto;
    },
    get RegistrarNotaDto () {
        return RegistrarNotaDto;
    },
    get RegistrarReunionDto () {
        return RegistrarReunionDto;
    },
    get ReobservacionDto () {
        return ReobservacionDto;
    },
    get ReprogramarObservacionDto () {
        return ReprogramarObservacionDto;
    },
    get ResumenConsolidadoQueryDto () {
        return ResumenConsolidadoQueryDto;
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
const FECHA = /^\d{4}-\d{2}-\d{2}$/;
const HORA = /^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/;
const MSG_FECHA = "La fecha debe tener el formato AAAA-MM-DD.";
const MSG_HORA = "La hora debe tener el formato HH:MM.";
const MOTIVO = {
    message: _constants.MENSAJES_OBSERVACION.SIN_MOTIVO
};
let ProgramarObservacionDto = class ProgramarObservacionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], ProgramarObservacionDto.prototype, "docenteId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Curso en la sección (carga académica) que se observa"
    }),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], ProgramarObservacionDto.prototype, "cursoSeccionId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-03-18"
    }),
    (0, _classvalidator.Matches)(FECHA, {
        message: MSG_FECHA
    }),
    _ts_metadata("design:type", String)
], ProgramarObservacionDto.prototype, "fecha", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "08:30",
        description: "Solo si el docente dicta el curso en varios bloques ese día"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(HORA, {
        message: MSG_HORA
    }),
    _ts_metadata("design:type", String)
], ProgramarObservacionDto.prototype, "horaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Usuario observador; por defecto, quien programa"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], ProgramarObservacionDto.prototype, "observadorUsuarioId", void 0);
let ReprogramarObservacionDto = class ReprogramarObservacionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    (0, _classvalidator.Matches)(FECHA, {
        message: MSG_FECHA
    }),
    _ts_metadata("design:type", String)
], ReprogramarObservacionDto.prototype, "fecha", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(HORA, {
        message: MSG_HORA
    }),
    _ts_metadata("design:type", String)
], ReprogramarObservacionDto.prototype, "horaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    (0, _classvalidator.IsString)(MOTIVO),
    (0, _classvalidator.IsNotEmpty)(MOTIVO),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], ReprogramarObservacionDto.prototype, "motivo", void 0);
let CancelarObservacionDto = class CancelarObservacionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    (0, _classvalidator.IsString)(MOTIVO),
    (0, _classvalidator.IsNotEmpty)(MOTIVO),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], CancelarObservacionDto.prototype, "motivo", void 0);
let IniciarObservacionDto = class IniciarObservacionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "08:32"
    }),
    (0, _classvalidator.Matches)(HORA, {
        message: MSG_HORA
    }),
    _ts_metadata("design:type", String)
], IniciarObservacionDto.prototype, "horaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 16
    }),
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.Min)(0),
    (0, _classvalidator.Max)(200),
    _ts_metadata("design:type", Number)
], IniciarObservacionDto.prototype, "estudiantesPresentes", void 0);
let RegistrarNotaDto = class RegistrarNotaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        minimum: 1,
        maximum: 5
    }),
    (0, _classvalidator.IsInt)({
        message: _constants.MENSAJES_OBSERVACION.DESEMPENO_INVALIDO
    }),
    (0, _classvalidator.Min)(1, {
        message: _constants.MENSAJES_OBSERVACION.DESEMPENO_INVALIDO
    }),
    (0, _classvalidator.Max)(5, {
        message: _constants.MENSAJES_OBSERVACION.DESEMPENO_INVALIDO
    }),
    _ts_metadata("design:type", Number)
], RegistrarNotaDto.prototype, "desempeno", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(150),
    _ts_metadata("design:type", String)
], RegistrarNotaDto.prototype, "aspecto", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Conducta observable (no una calificación)"
    }),
    (0, _classvalidator.IsString)({
        message: _constants.MENSAJES_OBSERVACION.NOTA_VACIA
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: _constants.MENSAJES_OBSERVACION.NOTA_VACIA
    }),
    (0, _classvalidator.MaxLength)(1000),
    _ts_metadata("design:type", String)
], RegistrarNotaDto.prototype, "texto", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "08:45"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(HORA, {
        message: MSG_HORA
    }),
    _ts_metadata("design:type", String)
], RegistrarNotaDto.prototype, "horaAproximada", void 0);
let EditarNotaDto = class EditarNotaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    (0, _classvalidator.IsString)({
        message: _constants.MENSAJES_OBSERVACION.NOTA_VACIA
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: _constants.MENSAJES_OBSERVACION.NOTA_VACIA
    }),
    (0, _classvalidator.MaxLength)(1000),
    _ts_metadata("design:type", String)
], EditarNotaDto.prototype, "texto", void 0);
let CerrarNotasDto = class CerrarNotasDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "09:25"
    }),
    (0, _classvalidator.Matches)(HORA, {
        message: MSG_HORA
    }),
    _ts_metadata("design:type", String)
], CerrarNotasDto.prototype, "horaFin", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Confirma guardar aunque la duración quede fuera de 45 a 90 minutos"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], CerrarNotasDto.prototype, "confirmarDuracion", void 0);
let CalificarDesempenoDto = class CalificarDesempenoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        minimum: 1,
        maximum: 4,
        description: "1 = I … 4 = IV"
    }),
    (0, _classvalidator.IsInt)({
        message: _constants.MENSAJES_OBSERVACION.NIVEL_INVALIDO
    }),
    (0, _classvalidator.Min)(1, {
        message: _constants.MENSAJES_OBSERVACION.NIVEL_INVALIDO
    }),
    (0, _classvalidator.Max)(4, {
        message: _constants.MENSAJES_OBSERVACION.NIVEL_INVALIDO
    }),
    _ts_metadata("design:type", Number)
], CalificarDesempenoDto.prototype, "nivel", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    (0, _classvalidator.IsString)({
        message: _constants.MENSAJES_OBSERVACION.FUNDAMENTO
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: _constants.MENSAJES_OBSERVACION.FUNDAMENTO
    }),
    (0, _classvalidator.MaxLength)(1000),
    _ts_metadata("design:type", String)
], CalificarDesempenoDto.prototype, "fundamento", void 0);
let CorregirCalificacionDto = class CorregirCalificacionDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        minimum: 1,
        maximum: 4
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsInt)({
        message: _constants.MENSAJES_OBSERVACION.NIVEL_INVALIDO
    }),
    (0, _classvalidator.Min)(1, {
        message: _constants.MENSAJES_OBSERVACION.NIVEL_INVALIDO
    }),
    (0, _classvalidator.Max)(4, {
        message: _constants.MENSAJES_OBSERVACION.NIVEL_INVALIDO
    }),
    _ts_metadata("design:type", Number)
], CorregirCalificacionDto.prototype, "nivel", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(1000),
    _ts_metadata("design:type", String)
], CorregirCalificacionDto.prototype, "fundamento", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    (0, _classvalidator.IsString)({
        message: _constants.MENSAJES_OBSERVACION.MOTIVO_CAMBIO
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: _constants.MENSAJES_OBSERVACION.MOTIVO_CAMBIO
    }),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], CorregirCalificacionDto.prototype, "motivo", void 0);
let RegistrarReunionDto = class RegistrarReunionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-03-19"
    }),
    (0, _classvalidator.Matches)(FECHA, {
        message: MSG_FECHA
    }),
    _ts_metadata("design:type", String)
], RegistrarReunionDto.prototype, "fecha", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "10:00"
    }),
    (0, _classvalidator.Matches)(HORA, {
        message: MSG_HORA
    }),
    _ts_metadata("design:type", String)
], RegistrarReunionDto.prototype, "horaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "10:30"
    }),
    (0, _classvalidator.Matches)(HORA, {
        message: MSG_HORA
    }),
    _ts_metadata("design:type", String)
], RegistrarReunionDto.prototype, "horaFin", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    (0, _classvalidator.MaxLength)(2000),
    _ts_metadata("design:type", String)
], RegistrarReunionDto.prototype, "resumen", void 0);
let AgregarCompromisoDto = class AgregarCompromisoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        minimum: 1,
        maximum: 5
    }),
    (0, _classvalidator.IsInt)({
        message: _constants.MENSAJES_OBSERVACION.COMPROMISO_INCOMPLETO
    }),
    (0, _classvalidator.Min)(1, {
        message: _constants.MENSAJES_OBSERVACION.COMPROMISO_INCOMPLETO
    }),
    (0, _classvalidator.Max)(5, {
        message: _constants.MENSAJES_OBSERVACION.COMPROMISO_INCOMPLETO
    }),
    _ts_metadata("design:type", Number)
], AgregarCompromisoDto.prototype, "desempeno", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    (0, _classvalidator.IsString)({
        message: _constants.MENSAJES_OBSERVACION.COMPROMISO_INCOMPLETO
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: _constants.MENSAJES_OBSERVACION.COMPROMISO_INCOMPLETO
    }),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], AgregarCompromisoDto.prototype, "descripcion", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-04-30"
    }),
    (0, _classvalidator.Matches)(FECHA, {
        message: _constants.MENSAJES_OBSERVACION.COMPROMISO_INCOMPLETO
    }),
    _ts_metadata("design:type", String)
], AgregarCompromisoDto.prototype, "fechaRevision", void 0);
let CorregirCompromisoDto = class CorregirCompromisoDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], CorregirCompromisoDto.prototype, "descripcion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(FECHA, {
        message: MSG_FECHA
    }),
    _ts_metadata("design:type", String)
], CorregirCompromisoDto.prototype, "fechaRevision", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Obligatorio cuando la observación ya está retroalimentada"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], CorregirCompromisoDto.prototype, "motivo", void 0);
let CerrarRetroalimentacionDto = class CerrarRetroalimentacionDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Confirma que no hace falta ningún compromiso (todos en nivel IV)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], CerrarRetroalimentacionDto.prototype, "sinCompromisos", void 0);
let CerrarCompromisoObsDto = class CerrarCompromisoObsDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: _constants.RESULTADOS_COMPROMISO_OBS
    }),
    (0, _classvalidator.IsIn)(_constants.RESULTADOS_COMPROMISO_OBS),
    _ts_metadata("design:type", typeof ResultadoCompromisoObs === "undefined" ? Object : ResultadoCompromisoObs)
], CerrarCompromisoObsDto.prototype, "resultado", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], CerrarCompromisoObsDto.prototype, "observacion", void 0);
let ReobservacionDto = class ReobservacionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    (0, _classvalidator.Matches)(FECHA, {
        message: MSG_FECHA
    }),
    _ts_metadata("design:type", String)
], ReobservacionDto.prototype, "fecha", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(HORA, {
        message: MSG_HORA
    }),
    _ts_metadata("design:type", String)
], ReobservacionDto.prototype, "horaInicio", void 0);
let ComentarioDocenteDto = class ComentarioDocenteDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    (0, _classvalidator.IsString)({
        message: _constants.MENSAJES_OBSERVACION.COMENTARIO_VACIO
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: _constants.MENSAJES_OBSERVACION.COMENTARIO_VACIO
    }),
    (0, _classvalidator.MaxLength)(1000),
    _ts_metadata("design:type", String)
], ComentarioDocenteDto.prototype, "texto", void 0);
let FiltroObservacionesQueryDto = class FiltroObservacionesQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], FiltroObservacionesQueryDto.prototype, "docenteId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        enum: _constants.ESTADOS_OBSERVACION
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)(_constants.ESTADOS_OBSERVACION),
    _ts_metadata("design:type", typeof EstadoObservacion === "undefined" ? Object : EstadoObservacion)
], FiltroObservacionesQueryDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], FiltroObservacionesQueryDto.prototype, "periodoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], FiltroObservacionesQueryDto.prototype, "anioAcademicoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(FECHA, {
        message: MSG_FECHA
    }),
    _ts_metadata("design:type", String)
], FiltroObservacionesQueryDto.prototype, "desde", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(FECHA, {
        message: MSG_FECHA
    }),
    _ts_metadata("design:type", String)
], FiltroObservacionesQueryDto.prototype, "hasta", void 0);
let AnioQueryDto = class AnioQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Por defecto, el año lectivo de trabajo"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], AnioQueryDto.prototype, "anioAcademicoId", void 0);
let MatrizQueryDto = class MatrizQueryDto extends AnioQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        minimum: 1,
        maximum: 4,
        description: "Filtra por nivel (1 a 4)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Type)(()=>Number),
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.Min)(1),
    (0, _classvalidator.Max)(4),
    _ts_metadata("design:type", Number)
], MatrizQueryDto.prototype, "nivel", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        minimum: 1,
        maximum: 5,
        description: "Filtra por desempeño"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Type)(()=>Number),
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.Min)(1),
    (0, _classvalidator.Max)(5),
    _ts_metadata("design:type", Number)
], MatrizQueryDto.prototype, "desempeno", void 0);
let ResumenConsolidadoQueryDto = class ResumenConsolidadoQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], ResumenConsolidadoQueryDto.prototype, "docenteId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], ResumenConsolidadoQueryDto.prototype, "periodoId", void 0);
let NivelInstrumentoDto = class NivelInstrumentoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        minimum: 1,
        maximum: 4
    }),
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.Min)(1),
    (0, _classvalidator.Max)(4),
    _ts_metadata("design:type", Number)
], NivelInstrumentoDto.prototype, "nivel", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(1500),
    _ts_metadata("design:type", String)
], NivelInstrumentoDto.prototype, "descripcion", void 0);
let DesempenoInstrumentoDto = class DesempenoInstrumentoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        minimum: 1,
        maximum: 5
    }),
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.Min)(1),
    (0, _classvalidator.Max)(5),
    _ts_metadata("design:type", Number)
], DesempenoInstrumentoDto.prototype, "numero", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    (0, _classvalidator.MaxLength)(250),
    _ts_metadata("design:type", String)
], DesempenoInstrumentoDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            String
        ]
    }),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ArrayMaxSize)(20),
    (0, _classvalidator.IsString)({
        each: true
    }),
    _ts_metadata("design:type", Array)
], DesempenoInstrumentoDto.prototype, "aspectos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            NivelInstrumentoDto
        ]
    }),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ValidateNested)({
        each: true
    }),
    (0, _classtransformer.Type)(()=>NivelInstrumentoDto),
    _ts_metadata("design:type", Array)
], DesempenoInstrumentoDto.prototype, "niveles", void 0);
let CrearInstrumentoDto = class CrearInstrumentoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "instructivo-2025"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    (0, _classvalidator.MaxLength)(60),
    _ts_metadata("design:type", String)
], CrearInstrumentoDto.prototype, "codigo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Instructivo 2025 (Informe 00545-2025-MINEDU)"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    (0, _classvalidator.MaxLength)(150),
    _ts_metadata("design:type", String)
], CrearInstrumentoDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(250),
    _ts_metadata("design:type", String)
], CrearInstrumentoDto.prototype, "fuente", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            DesempenoInstrumentoDto
        ]
    }),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ValidateNested)({
        each: true
    }),
    (0, _classtransformer.Type)(()=>DesempenoInstrumentoDto),
    _ts_metadata("design:type", Array)
], CrearInstrumentoDto.prototype, "desempenos", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Marcarla como la vigente para observaciones nuevas"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], CrearInstrumentoDto.prototype, "vigente", void 0);

//# sourceMappingURL=observaciones-aula.dto.js.map