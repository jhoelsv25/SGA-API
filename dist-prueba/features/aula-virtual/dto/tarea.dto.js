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
    get ActualizarTareaDto () {
        return ActualizarTareaDto;
    },
    get AdjuntoTareaDto () {
        return AdjuntoTareaDto;
    },
    get CalificarDirectoDto () {
        return CalificarDirectoDto;
    },
    get CalificarEntregaDto () {
        return CalificarEntregaDto;
    },
    get CerrarTareaDto () {
        return CerrarTareaDto;
    },
    get CrearEntregaDto () {
        return CrearEntregaDto;
    },
    get CrearPreguntaDto () {
        return CrearPreguntaDto;
    },
    get CrearTareaDto () {
        return CrearTareaDto;
    },
    get ListarTareasQueryDto () {
        return ListarTareasQueryDto;
    },
    get OpcionPreguntaDto () {
        return OpcionPreguntaDto;
    },
    get ProgresoIntentoDto () {
        return ProgresoIntentoDto;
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
let AdjuntoTareaDto = class AdjuntoTareaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: [
            "archivo",
            "enlace"
        ]
    }),
    (0, _classvalidator.IsIn)([
        "archivo",
        "enlace"
    ]),
    _ts_metadata("design:type", String)
], AdjuntoTareaDto.prototype, "tipo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], AdjuntoTareaDto.prototype, "url", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(255),
    _ts_metadata("design:type", Object)
], AdjuntoTareaDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsNumber)(),
    _ts_metadata("design:type", Object)
], AdjuntoTareaDto.prototype, "tamanoBytes", void 0);
let OpcionPreguntaDto = class OpcionPreguntaDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], OpcionPreguntaDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "París"
    }),
    (0, _classvalidator.IsString)({
        message: "El texto de la opción es obligatorio."
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El texto de la opción no puede estar vacío."
    }),
    (0, _classvalidator.MaxLength)(255),
    _ts_metadata("design:type", String)
], OpcionPreguntaDto.prototype, "texto", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        default: false
    }),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], OpcionPreguntaDto.prototype, "esCorrecta", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        default: 1
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsInt)(),
    _ts_metadata("design:type", Number)
], OpcionPreguntaDto.prototype, "orden", void 0);
let CrearPreguntaDto = class CrearPreguntaDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CrearPreguntaDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "¿Cuál es la capital de Francia?"
    }),
    (0, _classvalidator.IsString)({
        message: "El enunciado de la pregunta es obligatorio."
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El enunciado de la pregunta no puede estar vacío."
    }),
    (0, _classvalidator.MaxLength)(1000),
    _ts_metadata("design:type", String)
], CrearPreguntaDto.prototype, "enunciado", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: _constants.TIPOS_PREGUNTA
    }),
    (0, _classvalidator.IsIn)(_constants.TIPOS_PREGUNTA, {
        message: "Tipo de pregunta inválido."
    }),
    _ts_metadata("design:type", typeof TipoPregunta === "undefined" ? Object : TipoPregunta)
], CrearPreguntaDto.prototype, "tipo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        default: 2
    }),
    (0, _classvalidator.IsNumber)({}, {
        message: "El puntaje debe ser numérico."
    }),
    (0, _classvalidator.Min)(0.1, {
        message: "El puntaje debe ser mayor a 0."
    }),
    (0, _classvalidator.Max)(20, {
        message: "El puntaje no puede superar 20."
    }),
    _ts_metadata("design:type", Number)
], CrearPreguntaDto.prototype, "puntaje", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        default: 1
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsInt)(),
    _ts_metadata("design:type", Number)
], CrearPreguntaDto.prototype, "orden", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: ()=>[
                OpcionPreguntaDto
            ]
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ValidateNested)({
        each: true
    }),
    (0, _classtransformer.Type)(()=>OpcionPreguntaDto),
    _ts_metadata("design:type", Array)
], CrearPreguntaDto.prototype, "opciones", void 0);
let CrearTareaDto = class CrearTareaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        maxLength: 150,
        example: "Resolver 10 ecuaciones cuadráticas"
    }),
    (0, _classvalidator.IsString)({
        message: "El título de la tarea es obligatorio."
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "Ingrese el título de la tarea."
    }),
    (0, _classvalidator.MaxLength)(150, {
        message: "El título no puede exceder los 150 caracteres."
    }),
    _ts_metadata("design:type", String)
], CrearTareaDto.prototype, "titulo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        maxLength: 2000
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(2000),
    _ts_metadata("design:type", String)
], CrearTareaDto.prototype, "instrucciones", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: ()=>[
                AdjuntoTareaDto
            ]
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ValidateNested)({
        each: true
    }),
    (0, _classtransformer.Type)(()=>AdjuntoTareaDto),
    _ts_metadata("design:type", Array)
], CrearTareaDto.prototype, "adjuntos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: _constants.TIPOS_TAREA
    }),
    (0, _classvalidator.IsIn)(_constants.TIPOS_TAREA, {
        message: "Seleccione un tipo de tarea válido."
    }),
    _ts_metadata("design:type", typeof TipoTarea === "undefined" ? Object : TipoTarea)
], CrearTareaDto.prototype, "tipo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Unidad de aprendizaje a la que pertenece."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4", {
        message: "La unidad no es válida."
    }),
    _ts_metadata("design:type", String)
], CrearTareaDto.prototype, "unidadId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Sesión de clase que refuerza."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4", {
        message: "La sesión de clase no es válida."
    }),
    _ts_metadata("design:type", String)
], CrearTareaDto.prototype, "sesionClaseId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Bimestre o periodo académico."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4", {
        message: "El periodo académico no es válido."
    }),
    _ts_metadata("design:type", String)
], CrearTareaDto.prototype, "periodoId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-05-20T23:59:00Z",
        description: "Fecha y hora límite de entrega."
    }),
    (0, _classvalidator.IsDateString)({}, {
        message: "La fecha límite no es válida."
    }),
    _ts_metadata("design:type", String)
], CrearTareaDto.prototype, "fechaLimite", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        default: false
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], CrearTareaDto.prototype, "permiteEntregaTardia", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        default: 1
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.Min)(1),
    (0, _classvalidator.Max)(10),
    _ts_metadata("design:type", Number)
], CrearTareaDto.prototype, "intentosMaximos", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Límite de tiempo en minutos para examen."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.Min)(1),
    (0, _classvalidator.Max)(300),
    _ts_metadata("design:type", Number)
], CrearTareaDto.prototype, "limiteTiempoMinutos", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        enum: _constants.CALCULOS_NOTA_INTENTOS,
        default: "mas_alta"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)(_constants.CALCULOS_NOTA_INTENTOS),
    _ts_metadata("design:type", typeof CalculoNotaIntentos === "undefined" ? Object : CalculoNotaIntentos)
], CrearTareaDto.prototype, "calculoNotaIntentos", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        enum: _constants.REVELAR_RESPUESTAS,
        default: "al_terminar_intentos"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)(_constants.REVELAR_RESPUESTAS),
    _ts_metadata("design:type", typeof RevelarRespuestas === "undefined" ? Object : RevelarRespuestas)
], CrearTareaDto.prototype, "revelarRespuestas", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "pdf, imagen, docx"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", String)
], CrearTareaDto.prototype, "tiposArchivo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        default: false,
        description: "Publicar inmediatamente."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], CrearTareaDto.prototype, "publicar", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: ()=>[
                CrearPreguntaDto
            ]
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ValidateNested)({
        each: true
    }),
    (0, _classtransformer.Type)(()=>CrearPreguntaDto),
    _ts_metadata("design:type", Array)
], CrearTareaDto.prototype, "preguntas", void 0);
let ActualizarTareaDto = class ActualizarTareaDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        maxLength: 150
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)({
        message: "El título no puede estar vacío."
    }),
    (0, _classvalidator.MaxLength)(150),
    _ts_metadata("design:type", String)
], ActualizarTareaDto.prototype, "titulo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        maxLength: 2000
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(2000),
    _ts_metadata("design:type", String)
], ActualizarTareaDto.prototype, "instrucciones", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: ()=>[
                AdjuntoTareaDto
            ]
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ValidateNested)({
        each: true
    }),
    (0, _classtransformer.Type)(()=>AdjuntoTareaDto),
    _ts_metadata("design:type", Array)
], ActualizarTareaDto.prototype, "adjuntos", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        enum: _constants.TIPOS_TAREA
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)(_constants.TIPOS_TAREA, {
        message: "Seleccione un tipo de tarea válido."
    }),
    _ts_metadata("design:type", typeof TipoTarea === "undefined" ? Object : TipoTarea)
], ActualizarTareaDto.prototype, "tipo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Unidad de aprendizaje a la que pertenece."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4", {
        message: "La unidad no es válida."
    }),
    _ts_metadata("design:type", Object)
], ActualizarTareaDto.prototype, "unidadId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsDateString)(),
    _ts_metadata("design:type", String)
], ActualizarTareaDto.prototype, "fechaLimite", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], ActualizarTareaDto.prototype, "permiteEntregaTardia", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.Min)(1),
    (0, _classvalidator.Max)(10),
    _ts_metadata("design:type", Number)
], ActualizarTareaDto.prototype, "intentosMaximos", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.Min)(1),
    _ts_metadata("design:type", Number)
], ActualizarTareaDto.prototype, "limiteTiempoMinutos", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        enum: _constants.CALCULOS_NOTA_INTENTOS
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)(_constants.CALCULOS_NOTA_INTENTOS),
    _ts_metadata("design:type", typeof CalculoNotaIntentos === "undefined" ? Object : CalculoNotaIntentos)
], ActualizarTareaDto.prototype, "calculoNotaIntentos", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        enum: _constants.REVELAR_RESPUESTAS
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)(_constants.REVELAR_RESPUESTAS),
    _ts_metadata("design:type", typeof RevelarRespuestas === "undefined" ? Object : RevelarRespuestas)
], ActualizarTareaDto.prototype, "revelarRespuestas", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", String)
], ActualizarTareaDto.prototype, "tiposArchivo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Publicar inmediatamente al guardar cambios."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], ActualizarTareaDto.prototype, "publicar", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: ()=>[
                CrearPreguntaDto
            ]
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ValidateNested)({
        each: true
    }),
    (0, _classtransformer.Type)(()=>CrearPreguntaDto),
    _ts_metadata("design:type", Array)
], ActualizarTareaDto.prototype, "preguntas", void 0);
let CrearEntregaDto = class CrearEntregaDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Enlace http:// o https://. El archivo se envía aparte."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(1000),
    _ts_metadata("design:type", String)
], CrearEntregaDto.prototype, "enlaceUrl", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], CrearEntregaDto.prototype, "texto", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Respuestas marcadas para cuestionario o examen."
    }),
    (0, _classvalidator.IsOptional)(),
    _ts_metadata("design:type", typeof Record === "undefined" ? Object : Record)
], CrearEntregaDto.prototype, "respuestas", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        default: false,
        description: "Si es verdadero, guarda como borrador/en progreso sin enviar formalmente."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], CrearEntregaDto.prototype, "esBorrador", void 0);
let CalificarEntregaDto = class CalificarEntregaDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: 15.5,
        description: "Nota numérica de 0 a 20 con hasta 2 decimales."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsNumber)({}, {
        message: "La nota debe ser un número."
    }),
    (0, _classvalidator.Min)(0, {
        message: "La nota debe estar entre 0 y 20."
    }),
    (0, _classvalidator.Max)(20, {
        message: "La nota debe estar entre 0 y 20."
    }),
    _ts_metadata("design:type", Number)
], CalificarEntregaDto.prototype, "nota", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        maxLength: 2000
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(2000),
    _ts_metadata("design:type", String)
], CalificarEntregaDto.prototype, "retroalimentacion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Calificación puntual de preguntas abiertas por su ID."
    }),
    (0, _classvalidator.IsOptional)(),
    _ts_metadata("design:type", typeof Record === "undefined" ? Object : Record)
], CalificarEntregaDto.prototype, "calificacionesPreguntas", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        default: false,
        description: "Devolver la entrega al estudiante para que la corrija."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], CalificarEntregaDto.prototype, "devolver", void 0);
let ProgresoIntentoDto = class ProgresoIntentoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Respuestas temporales marcadas por el estudiante."
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "Las respuestas no pueden estar vacías."
    }),
    _ts_metadata("design:type", typeof Record === "undefined" ? Object : Record)
], ProgresoIntentoDto.prototype, "respuestas", void 0);
let ListarTareasQueryDto = class ListarTareasQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "UUID del periodo académico o bimestre."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4"),
    _ts_metadata("design:type", String)
], ListarTareasQueryDto.prototype, "periodoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "UUID del estudiante o su persona (para consulta del apoderado)."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4"),
    _ts_metadata("design:type", String)
], ListarTareasQueryDto.prototype, "estudianteId", void 0);
let CerrarTareaDto = class CerrarTareaDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        default: false,
        description: "Si es verdadero, asigna 0 a los estudiantes sin entrega cuando venció el plazo."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], CerrarTareaDto.prototype, "asignarCeroSinEntrega", void 0);
let CalificarDirectoDto = class CalificarDirectoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d",
        description: "UUID de la matrícula del estudiante en la sección."
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "La matrícula es requerida."
    }),
    (0, _classvalidator.IsUUID)("4", {
        message: "La matrícula debe ser un UUID válido."
    }),
    _ts_metadata("design:type", String)
], CalificarDirectoDto.prototype, "matriculaId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 16.5,
        description: "Nota numérica vigesimal de 0 a 20."
    }),
    (0, _classvalidator.IsNumber)({}, {
        message: "La nota debe ser un número."
    }),
    (0, _classvalidator.Min)(0, {
        message: "La nota debe estar entre 0 y 20."
    }),
    (0, _classvalidator.Max)(20, {
        message: "La nota debe estar entre 0 y 20."
    }),
    _ts_metadata("design:type", Number)
], CalificarDirectoDto.prototype, "nota", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Excelente trabajo presentado en clase.",
        maxLength: 2000
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(2000),
    _ts_metadata("design:type", String)
], CalificarDirectoDto.prototype, "retroalimentacion", void 0);

//# sourceMappingURL=tarea.dto.js.map