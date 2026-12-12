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
    get CerrarEncuestaDto () {
        return CerrarEncuestaDto;
    },
    get CrearComentarioDto () {
        return CrearComentarioDto;
    },
    get CrearPublicacionDto () {
        return CrearPublicacionDto;
    },
    get EditarComentarioDto () {
        return EditarComentarioDto;
    },
    get EditarPublicacionDto () {
        return EditarPublicacionDto;
    },
    get EnviarMensajeChatDto () {
        return EnviarMensajeChatDto;
    },
    get FijarPublicacionDto () {
        return FijarPublicacionDto;
    },
    get OcultarContenidoDto () {
        return OcultarContenidoDto;
    },
    get RegistrarActividadDto () {
        return RegistrarActividadDto;
    },
    get VotarEncuestaDto () {
        return VotarEncuestaDto;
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
let CrearPublicacionDto = class CrearPublicacionDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Texto de la publicación.",
        example: "¿Alguien entendió el ejercicio 7?"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(3000, {
        message: "El texto no puede exceder los 3000 caracteres."
    }),
    _ts_metadata("design:type", String)
], CrearPublicacionDto.prototype, "contenido", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Enlace adjunto opcional si no es archivo subido.",
        example: "https://ejemplo.com/recurso"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(1000),
    _ts_metadata("design:type", String)
], CrearPublicacionDto.prototype, "enlaceAdjunto", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Arreglo JSON de enlaces adjuntos (ej. ['https://youtube.com/...'])."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(5000),
    _ts_metadata("design:type", String)
], CrearPublicacionDto.prototype, "enlacesAdjuntos", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Encuesta opcional en formato JSON ({ pregunta, opciones: string[] })."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(3000),
    _ts_metadata("design:type", String)
], CrearPublicacionDto.prototype, "encuesta", void 0);
let VotarEncuestaDto = class VotarEncuestaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Identificador de la opción elegida en la encuesta."
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)({
        message: "Selecciona una opción para votar."
    }),
    (0, _classvalidator.MaxLength)(64),
    _ts_metadata("design:type", String)
], VotarEncuestaDto.prototype, "opcionId", void 0);
let CerrarEncuestaDto = class CerrarEncuestaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "true para cerrar la encuesta, false para reabrirla."
    }),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], CerrarEncuestaDto.prototype, "cerrada", void 0);
let EditarPublicacionDto = class EditarPublicacionDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Nuevo texto de la publicación."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(3000, {
        message: "El texto no puede exceder los 3000 caracteres."
    }),
    _ts_metadata("design:type", String)
], EditarPublicacionDto.prototype, "contenido", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Nuevo enlace adjunto opcional."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(1000),
    _ts_metadata("design:type", String)
], EditarPublicacionDto.prototype, "enlaceAdjunto", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Arreglo JSON de nuevos enlaces adjuntos."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(5000),
    _ts_metadata("design:type", String)
], EditarPublicacionDto.prototype, "enlacesAdjuntos", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Arreglo JSON de adjuntos existentes que se conservan al editar."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(8000),
    _ts_metadata("design:type", String)
], EditarPublicacionDto.prototype, "adjuntosConservados", void 0);
let FijarPublicacionDto = class FijarPublicacionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Indica si la publicación está fijada arriba del muro.",
        example: true
    }),
    (0, _classvalidator.IsBoolean)({
        message: "El valor de fijada debe ser booleano."
    }),
    _ts_metadata("design:type", Boolean)
], FijarPublicacionDto.prototype, "fijada", void 0);
let CrearComentarioDto = class CrearComentarioDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Texto del comentario.",
        example: "Yo lo resolví factorizando."
    }),
    (0, _classvalidator.IsString)({
        message: "El comentario debe ser texto."
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "Escriba un texto o agregue un adjunto."
    }),
    (0, _classvalidator.MaxLength)(1500, {
        message: "El comentario no puede exceder los 1500 caracteres."
    }),
    _ts_metadata("design:type", String)
], CrearComentarioDto.prototype, "contenido", void 0);
let EditarComentarioDto = class EditarComentarioDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Texto actualizado del comentario."
    }),
    (0, _classvalidator.IsString)({
        message: "El comentario debe ser texto."
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "Escriba un texto o agregue un adjunto."
    }),
    (0, _classvalidator.MaxLength)(1500, {
        message: "El comentario no puede exceder los 1500 caracteres."
    }),
    _ts_metadata("design:type", String)
], EditarComentarioDto.prototype, "contenido", void 0);
let EnviarMensajeChatDto = class EnviarMensajeChatDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Texto del mensaje de chat.",
        example: "¿La tarea es para el lunes?"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(2000, {
        message: "El mensaje no puede exceder los 2000 caracteres."
    }),
    _ts_metadata("design:type", String)
], EnviarMensajeChatDto.prototype, "mensaje", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Enlace opcional."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(1000),
    _ts_metadata("design:type", String)
], EnviarMensajeChatDto.prototype, "enlaceAdjunto", void 0);
let OcultarContenidoDto = class OcultarContenidoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Motivo del ocultamiento por moderación.",
        example: "Lenguaje inapropiado"
    }),
    (0, _classvalidator.IsString)({
        message: "El motivo debe ser texto."
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "Indique el motivo para ocultar el contenido."
    }),
    (0, _classvalidator.MaxLength)(255, {
        message: "El motivo no puede exceder los 255 caracteres."
    }),
    _ts_metadata("design:type", String)
], OcultarContenidoDto.prototype, "motivo", void 0);
let RegistrarActividadDto = class RegistrarActividadDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "ID del material (si la actividad es sobre un material)."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4", {
        message: "El ID del material no es válido."
    }),
    _ts_metadata("design:type", String)
], RegistrarActividadDto.prototype, "materialId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "ID de la tarea (si la actividad es sobre una tarea)."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4", {
        message: "El ID de la tarea no es válido."
    }),
    _ts_metadata("design:type", String)
], RegistrarActividadDto.prototype, "tareaId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Acción efectuada por el estudiante.",
        enum: _constants.ACCIONES_ACTIVIDAD_AULA,
        example: "visualizo"
    }),
    (0, _classvalidator.IsIn)(_constants.ACCIONES_ACTIVIDAD_AULA, {
        message: "La acción de actividad no es válida."
    }),
    _ts_metadata("design:type", typeof AccionActividadAula === "undefined" ? Object : AccionActividadAula)
], RegistrarActividadDto.prototype, "accion", void 0);

//# sourceMappingURL=interaccion.dto.js.map