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
    get CredencialEmitidaDto () {
        return CredencialEmitidaDto;
    },
    get EjecutarImportacionResponseDto () {
        return EjecutarImportacionResponseDto;
    },
    get EstadoImportacionJobDto () {
        return EstadoImportacionJobDto;
    },
    get FilaPrevisualizadaDto () {
        return FilaPrevisualizadaDto;
    },
    get IniciarImportacionResponseDto () {
        return IniciarImportacionResponseDto;
    },
    get VistaPreviaResponseDto () {
        return VistaPreviaResponseDto;
    }
});
const _swagger = require("@nestjs/swagger");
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
let FilaPrevisualizadaDto = class FilaPrevisualizadaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Número de fila en el archivo Excel",
        example: 2
    }),
    _ts_metadata("design:type", Number)
], FilaPrevisualizadaDto.prototype, "numeroFila", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Datos leídos de la fila"
    }),
    _ts_metadata("design:type", typeof Record === "undefined" ? Object : Record)
], FilaPrevisualizadaDto.prototype, "datos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Estado de la fila: valida, ya_registrada o error",
        enum: [
            "valida",
            "ya_registrada",
            "error"
        ],
        example: "valida"
    }),
    _ts_metadata("design:type", String)
], FilaPrevisualizadaDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Acción prevista si se confirma",
        enum: [
            "crear",
            "reutilizar",
            "omitir"
        ],
        example: "crear"
    }),
    _ts_metadata("design:type", String)
], FilaPrevisualizadaDto.prototype, "accion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Mensaje explicativo o descripción del error encontrado",
        example: "Esta persona ya está registrada como estudiante."
    }),
    _ts_metadata("design:type", String)
], FilaPrevisualizadaDto.prototype, "mensaje", void 0);
let VistaPreviaResponseDto = class VistaPreviaResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Identificador temporal del lote previsualizado para confirmar la importación",
        example: "550e8400-e29b-41d4-a716-446655440000"
    }),
    _ts_metadata("design:type", String)
], VistaPreviaResponseDto.prototype, "loteId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Total de filas leídas del archivo",
        example: 120
    }),
    _ts_metadata("design:type", Number)
], VistaPreviaResponseDto.prototype, "totalFilas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Cantidad de filas válidas listas para importar",
        example: 115
    }),
    _ts_metadata("design:type", Number)
], VistaPreviaResponseDto.prototype, "validasCount", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Cantidad de filas que ya están registradas (se omitirán)",
        example: 2
    }),
    _ts_metadata("design:type", Number)
], VistaPreviaResponseDto.prototype, "omitidasCount", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Cantidad de filas con errores de formato o validación",
        example: 3
    }),
    _ts_metadata("design:type", Number)
], VistaPreviaResponseDto.prototype, "erroresCount", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Lista detallada de filas analizadas",
        type: [
            FilaPrevisualizadaDto
        ]
    }),
    _ts_metadata("design:type", Array)
], VistaPreviaResponseDto.prototype, "filas", void 0);
let CredencialEmitidaDto = class CredencialEmitidaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombres y apellidos completos"
    }),
    _ts_metadata("design:type", String)
], CredencialEmitidaDto.prototype, "nombreCompleto", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Número de documento"
    }),
    _ts_metadata("design:type", String)
], CredencialEmitidaDto.prototype, "numeroDocumento", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Rol asignado",
        example: "Estudiante"
    }),
    _ts_metadata("design:type", String)
], CredencialEmitidaDto.prototype, "tipoRol", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Nombre de usuario para aula virtual",
        example: "12345678"
    }),
    _ts_metadata("design:type", String)
], CredencialEmitidaDto.prototype, "nombreUsuario", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Contraseña temporal de acceso (mostrada una sola vez)"
    }),
    _ts_metadata("design:type", String)
], CredencialEmitidaDto.prototype, "tempPassword", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Código de credencial de marcación",
        example: "CR-12345678"
    }),
    _ts_metadata("design:type", String)
], CredencialEmitidaDto.prototype, "codigoCredencial", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "PIN numérico de marcación (mostrado una sola vez)",
        example: "4589"
    }),
    _ts_metadata("design:type", String)
], CredencialEmitidaDto.prototype, "pin", void 0);
let EjecutarImportacionResponseDto = class EjecutarImportacionResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Total de registros importados exitosamente",
        example: 115
    }),
    _ts_metadata("design:type", Number)
], EjecutarImportacionResponseDto.prototype, "importadosCount", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Total de registros omitidos",
        example: 5
    }),
    _ts_metadata("design:type", Number)
], EjecutarImportacionResponseDto.prototype, "omitidosCount", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Mensaje resumen del resultado",
        example: "Se importaron 115 estudiantes. 5 filas se omitieron; descargue el resumen."
    }),
    _ts_metadata("design:type", String)
], EjecutarImportacionResponseDto.prototype, "mensaje", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Listado de credenciales y cuentas emitidas para descargar",
        type: [
            CredencialEmitidaDto
        ]
    }),
    _ts_metadata("design:type", Array)
], EjecutarImportacionResponseDto.prototype, "credenciales", void 0);
let IniciarImportacionResponseDto = class IniciarImportacionResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Identificador del trabajo en cola",
        example: "import-job-12345"
    }),
    _ts_metadata("design:type", String)
], IniciarImportacionResponseDto.prototype, "jobId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Estado inicial del trabajo",
        enum: [
            "en_cola",
            "procesando",
            "completado"
        ],
        example: "en_cola"
    }),
    _ts_metadata("design:type", String)
], IniciarImportacionResponseDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Mensaje informativo",
        example: "Importación masiva iniciada en segundo plano con BullMQ."
    }),
    _ts_metadata("design:type", String)
], IniciarImportacionResponseDto.prototype, "mensaje", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Resultado directo si se procesó de forma síncrona",
        type: EjecutarImportacionResponseDto
    }),
    _ts_metadata("design:type", typeof EjecutarImportacionResponseDto === "undefined" ? Object : EjecutarImportacionResponseDto)
], IniciarImportacionResponseDto.prototype, "resultado", void 0);
let EstadoImportacionJobDto = class EstadoImportacionJobDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Identificador del trabajo",
        example: "import-job-12345"
    }),
    _ts_metadata("design:type", String)
], EstadoImportacionJobDto.prototype, "jobId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Estado actual del trabajo",
        enum: [
            "en_cola",
            "procesando",
            "completado",
            "fallido"
        ],
        example: "completado"
    }),
    _ts_metadata("design:type", String)
], EstadoImportacionJobDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Porcentaje de avance (0 a 100)",
        example: 100
    }),
    _ts_metadata("design:type", Number)
], EstadoImportacionJobDto.prototype, "progreso", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Mensaje descriptivo del estado o progreso actual",
        example: "Procesando registros (45%)..."
    }),
    _ts_metadata("design:type", String)
], EstadoImportacionJobDto.prototype, "mensaje", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Resultado final de la importación",
        type: EjecutarImportacionResponseDto
    }),
    _ts_metadata("design:type", typeof EjecutarImportacionResponseDto === "undefined" ? Object : EjecutarImportacionResponseDto)
], EstadoImportacionJobDto.prototype, "resultado", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Mensaje de error si el trabajo falló",
        example: "Error al procesar el archivo."
    }),
    _ts_metadata("design:type", String)
], EstadoImportacionJobDto.prototype, "error", void 0);

//# sourceMappingURL=resultado-importacion.dto.js.map