"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CrearComunicadoDto", {
    enumerable: true,
    get: function() {
        return CrearComunicadoDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classvalidator = require("class-validator");
const _interfaces = require("../interfaces");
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
let CrearComunicadoDto = class CrearComunicadoDto {
    constructor(){
        this.prioridad = "normal";
        this.publicar = false;
    }
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Título del comunicado",
        maxLength: 150
    }),
    (0, _classvalidator.IsString)({
        message: "El título debe ser una cadena de texto"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "Ingrese el título y el contenido del comunicado."
    }),
    (0, _classvalidator.MaxLength)(150, {
        message: "El título no puede exceder los 150 caracteres"
    }),
    _ts_metadata("design:type", String)
], CrearComunicadoDto.prototype, "titulo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Cuerpo y contenido del comunicado"
    }),
    (0, _classvalidator.IsString)({
        message: "El contenido debe ser una cadena de texto"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "Ingrese el título y el contenido del comunicado."
    }),
    _ts_metadata("design:type", String)
], CrearComunicadoDto.prototype, "contenido", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Público objetivo del comunicado",
        enum: [
            "todos",
            "docentes",
            "estudiantes",
            "apoderados"
        ]
    }),
    (0, _classvalidator.IsIn)([
        "todos",
        "docentes",
        "estudiantes",
        "apoderados"
    ], {
        message: "El público objetivo debe ser todos, docentes, estudiantes o apoderados"
    }),
    _ts_metadata("design:type", typeof _interfaces.DirigidoA === "undefined" ? Object : _interfaces.DirigidoA)
], CrearComunicadoDto.prototype, "dirigidoA", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "ID del grado escolar si el alcance es por grado"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4", {
        message: "El gradoId debe ser un UUID válido"
    }),
    _ts_metadata("design:type", String)
], CrearComunicadoDto.prototype, "gradoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "ID de la sección escolar si el alcance es por sección"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4", {
        message: "El seccionId debe ser un UUID válido"
    }),
    _ts_metadata("design:type", String)
], CrearComunicadoDto.prototype, "seccionId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Prioridad del comunicado",
        enum: [
            "normal",
            "importante",
            "urgente"
        ],
        default: "normal"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)([
        "normal",
        "importante",
        "urgente"
    ], {
        message: "La prioridad debe ser normal, importante o urgente"
    }),
    _ts_metadata("design:type", typeof _interfaces.PrioridadComunicado === "undefined" ? Object : _interfaces.PrioridadComunicado)
], CrearComunicadoDto.prototype, "prioridad", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "URL del archivo adjunto (PDF o imagen)",
        maxLength: 255
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(255),
    _ts_metadata("design:type", String)
], CrearComunicadoDto.prototype, "adjuntoUrl", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Fecha de vencimiento (ISO 8601)",
        example: "2026-12-31T23:59:59Z"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsDateString)({}, {
        message: "La fecha de vencimiento debe tener formato ISO válido"
    }),
    _ts_metadata("design:type", String)
], CrearComunicadoDto.prototype, "venceEn", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Si es true, se publica inmediatamente notificando a los destinatarios. Si es false, se guarda en borrador.",
        default: false
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], CrearComunicadoDto.prototype, "publicar", void 0);

//# sourceMappingURL=crear-comunicado.dto.js.map