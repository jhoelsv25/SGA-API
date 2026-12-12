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
    get DetalleFotoAsignadaDto () {
        return DetalleFotoAsignadaDto;
    },
    get DetalleFotoOmitidaDto () {
        return DetalleFotoOmitidaDto;
    },
    get EstadoFotosJobDto () {
        return EstadoFotosJobDto;
    },
    get IniciarFotosJobResponseDto () {
        return IniciarFotosJobResponseDto;
    },
    get ResultadoFotosDto () {
        return ResultadoFotosDto;
    },
    get SubirFotosMasivasDto () {
        return SubirFotosMasivasDto;
    },
    get TIPOS_FOTOS_PERMITIDOS () {
        return TIPOS_FOTOS_PERMITIDOS;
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
const TIPOS_FOTOS_PERMITIDOS = [
    "estudiantes",
    "docentes"
];
let SubirFotosMasivasDto = class SubirFotosMasivasDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Tipo de entidad al que pertenecen las fotos",
        enum: TIPOS_FOTOS_PERMITIDOS,
        example: "estudiantes"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El tipo de fotos es obligatorio (estudiantes o docentes)."
    }),
    (0, _classvalidator.IsString)({
        message: "El tipo debe ser una cadena de texto."
    }),
    (0, _classvalidator.IsIn)(TIPOS_FOTOS_PERMITIDOS, {
        message: "El tipo debe ser 'estudiantes' o 'docentes'."
    }),
    _ts_metadata("design:type", typeof TipoFotosPermitido === "undefined" ? Object : TipoFotosPermitido)
], SubirFotosMasivasDto.prototype, "tipo", void 0);
let IniciarFotosJobResponseDto = class IniciarFotosJobResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID del trabajo en BullMQ para seguimiento"
    }),
    _ts_metadata("design:type", String)
], IniciarFotosJobResponseDto.prototype, "jobId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Mensaje informativo"
    }),
    _ts_metadata("design:type", String)
], IniciarFotosJobResponseDto.prototype, "mensaje", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Cantidad total de fotos válidas extraídas del paquete"
    }),
    _ts_metadata("design:type", Number)
], IniciarFotosJobResponseDto.prototype, "totalArchivos", void 0);
let DetalleFotoOmitidaDto = class DetalleFotoOmitidaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre original del archivo"
    }),
    _ts_metadata("design:type", String)
], DetalleFotoOmitidaDto.prototype, "archivo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Motivo por el cual fue omitido o no encontrado"
    }),
    _ts_metadata("design:type", String)
], DetalleFotoOmitidaDto.prototype, "motivo", void 0);
let DetalleFotoAsignadaDto = class DetalleFotoAsignadaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre del archivo procesado"
    }),
    _ts_metadata("design:type", String)
], DetalleFotoAsignadaDto.prototype, "archivo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID de la persona a la que se le asignó"
    }),
    _ts_metadata("design:type", String)
], DetalleFotoAsignadaDto.prototype, "personaId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre completo de la persona"
    }),
    _ts_metadata("design:type", String)
], DetalleFotoAsignadaDto.prototype, "nombreCompleto", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "URL final de la foto guardada"
    }),
    _ts_metadata("design:type", String)
], DetalleFotoAsignadaDto.prototype, "fotoUrl", void 0);
let ResultadoFotosDto = class ResultadoFotosDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Total de archivos analizados"
    }),
    _ts_metadata("design:type", Number)
], ResultadoFotosDto.prototype, "total", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Cantidad de fotos asignadas exitosamente"
    }),
    _ts_metadata("design:type", Number)
], ResultadoFotosDto.prototype, "exitosos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Cantidad de fotos no emparejadas u omitidas"
    }),
    _ts_metadata("design:type", Number)
], ResultadoFotosDto.prototype, "omitidos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Detalle de fotos asignadas",
        type: [
            DetalleFotoAsignadaDto
        ]
    }),
    _ts_metadata("design:type", Array)
], ResultadoFotosDto.prototype, "asignados", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Detalle de fotos no encontradas o con error",
        type: [
            DetalleFotoOmitidaDto
        ]
    }),
    _ts_metadata("design:type", Array)
], ResultadoFotosDto.prototype, "detallesOmitidos", void 0);
let EstadoFotosJobDto = class EstadoFotosJobDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID del trabajo"
    }),
    _ts_metadata("design:type", String)
], EstadoFotosJobDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Estado del trabajo",
        enum: [
            "esperando",
            "procesando",
            "completado",
            "fallido"
        ]
    }),
    _ts_metadata("design:type", String)
], EstadoFotosJobDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Porcentaje de avance (0 a 100)"
    }),
    _ts_metadata("design:type", Number)
], EstadoFotosJobDto.prototype, "progreso", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Resultado de la asignación de fotos",
        type: ResultadoFotosDto
    }),
    _ts_metadata("design:type", typeof ResultadoFotosDto === "undefined" ? Object : ResultadoFotosDto)
], EstadoFotosJobDto.prototype, "resultado", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Mensaje de error en caso de fallo crítico"
    }),
    _ts_metadata("design:type", String)
], EstadoFotosJobDto.prototype, "error", void 0);

//# sourceMappingURL=fotos-masivas.dto.js.map