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
    get ApoderadoResponseDto () {
        return ApoderadoResponseDto;
    },
    get ApoderadoUsuarioDto () {
        return ApoderadoUsuarioDto;
    },
    get CreateApoderadoResponseDto () {
        return CreateApoderadoResponseDto;
    },
    get EstudianteVinculadoDto () {
        return EstudianteVinculadoDto;
    },
    get PaginatedApoderadosResponseDto () {
        return PaginatedApoderadosResponseDto;
    },
    get VinculoFamiliarResponseDto () {
        return VinculoFamiliarResponseDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _personaresponsedto = require("../../personas/dto/persona-response.dto");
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
let EstudianteVinculadoDto = class EstudianteVinculadoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "UUID del estudiante"
    }),
    _ts_metadata("design:type", String)
], EstudianteVinculadoDto.prototype, "estudianteId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Código SIAGIE del estudiante"
    }),
    _ts_metadata("design:type", String)
], EstudianteVinculadoDto.prototype, "codigoSiagie", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre completo del estudiante"
    }),
    _ts_metadata("design:type", String)
], EstudianteVinculadoDto.prototype, "nombreCompleto", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Parentesco registrado"
    }),
    _ts_metadata("design:type", String)
], EstudianteVinculadoDto.prototype, "parentesco", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Indica si es el apoderado principal"
    }),
    _ts_metadata("design:type", Boolean)
], EstudianteVinculadoDto.prototype, "esPrincipal", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Indica si convive con el estudiante"
    }),
    _ts_metadata("design:type", Boolean)
], EstudianteVinculadoDto.prototype, "viveConEstudiante", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Indica si está autorizado para recoger"
    }),
    _ts_metadata("design:type", Boolean)
], EstudianteVinculadoDto.prototype, "autorizadoRecoger", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Indica si es contacto de emergencia"
    }),
    _ts_metadata("design:type", Boolean)
], EstudianteVinculadoDto.prototype, "contactoEmergencia", void 0);
let ApoderadoUsuarioDto = class ApoderadoUsuarioDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "UUID de usuario"
    }),
    _ts_metadata("design:type", String)
], ApoderadoUsuarioDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre de usuario de acceso"
    }),
    _ts_metadata("design:type", String)
], ApoderadoUsuarioDto.prototype, "nombreUsuario", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Estado de la cuenta"
    }),
    _ts_metadata("design:type", String)
], ApoderadoUsuarioDto.prototype, "estado", void 0);
let ApoderadoResponseDto = class ApoderadoResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "UUID único del registro de apoderado"
    }),
    _ts_metadata("design:type", String)
], ApoderadoResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "UUID de la persona asociada"
    }),
    _ts_metadata("design:type", String)
], ApoderadoResponseDto.prototype, "personaId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Ocupación o profesión"
    }),
    _ts_metadata("design:type", Object)
], ApoderadoResponseDto.prototype, "ocupacion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Centro laboral o empresa"
    }),
    _ts_metadata("design:type", Object)
], ApoderadoResponseDto.prototype, "centroLaboral", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Teléfono laboral"
    }),
    _ts_metadata("design:type", Object)
], ApoderadoResponseDto.prototype, "telefonoLaboral", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Grado de instrucción"
    }),
    _ts_metadata("design:type", Object)
], ApoderadoResponseDto.prototype, "gradoInstruccion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Cargo vigente en la institución"
    }),
    _ts_metadata("design:type", Object)
], ApoderadoResponseDto.prototype, "cargoVigente", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Cuenta de usuario asignada"
    }),
    _ts_metadata("design:type", Object)
], ApoderadoResponseDto.prototype, "usuario", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Lista de estudiantes vinculados",
        type: [
            EstudianteVinculadoDto
        ]
    }),
    _ts_metadata("design:type", Array)
], ApoderadoResponseDto.prototype, "estudiantes", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fecha de registro de la ficha"
    }),
    _ts_metadata("design:type", String)
], ApoderadoResponseDto.prototype, "creadoEn", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fecha de última modificación"
    }),
    _ts_metadata("design:type", String)
], ApoderadoResponseDto.prototype, "actualizadoEn", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Datos personales del padrón único",
        type: _personaresponsedto.PersonaResponseDto
    }),
    _ts_metadata("design:type", typeof _personaresponsedto.PersonaResponseDto === "undefined" ? Object : _personaresponsedto.PersonaResponseDto)
], ApoderadoResponseDto.prototype, "persona", void 0);
let VinculoFamiliarResponseDto = class VinculoFamiliarResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "UUID del estudiante"
    }),
    _ts_metadata("design:type", String)
], VinculoFamiliarResponseDto.prototype, "estudianteId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "UUID del apoderado"
    }),
    _ts_metadata("design:type", String)
], VinculoFamiliarResponseDto.prototype, "apoderadoId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Parentesco"
    }),
    _ts_metadata("design:type", String)
], VinculoFamiliarResponseDto.prototype, "parentesco", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Indica si es el apoderado principal"
    }),
    _ts_metadata("design:type", Boolean)
], VinculoFamiliarResponseDto.prototype, "esPrincipal", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Indica si vive con el estudiante"
    }),
    _ts_metadata("design:type", Boolean)
], VinculoFamiliarResponseDto.prototype, "viveConEstudiante", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Indica si está autorizado para recoger"
    }),
    _ts_metadata("design:type", Boolean)
], VinculoFamiliarResponseDto.prototype, "autorizadoRecoger", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Indica si es contacto de emergencia"
    }),
    _ts_metadata("design:type", Boolean)
], VinculoFamiliarResponseDto.prototype, "contactoEmergencia", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fecha de creación del vínculo"
    }),
    _ts_metadata("design:type", String)
], VinculoFamiliarResponseDto.prototype, "creadoEn", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Ficha del estudiante vinculado"
    }),
    _ts_metadata("design:type", typeof EstudianteResponseDto === "undefined" ? Object : EstudianteResponseDto)
], VinculoFamiliarResponseDto.prototype, "estudiante", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Ficha del apoderado vinculado"
    }),
    _ts_metadata("design:type", typeof ApoderadoResponseDto === "undefined" ? Object : ApoderadoResponseDto)
], VinculoFamiliarResponseDto.prototype, "apoderado", void 0);
let CreateApoderadoResponseDto = class CreateApoderadoResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Ficha de apoderado creada",
        type: ApoderadoResponseDto
    }),
    _ts_metadata("design:type", typeof ApoderadoResponseDto === "undefined" ? Object : ApoderadoResponseDto)
], CreateApoderadoResponseDto.prototype, "apoderado", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Contraseña temporal si se generó una cuenta nueva",
        example: "Temp*8842"
    }),
    _ts_metadata("design:type", Object)
], CreateApoderadoResponseDto.prototype, "tempPassword", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Vínculo familiar si se indicó estudianteId",
        type: VinculoFamiliarResponseDto
    }),
    _ts_metadata("design:type", Object)
], CreateApoderadoResponseDto.prototype, "vinculo", void 0);
let PaginatedApoderadosResponseDto = class PaginatedApoderadosResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            ApoderadoResponseDto
        ]
    }),
    _ts_metadata("design:type", Array)
], PaginatedApoderadosResponseDto.prototype, "data", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Cursor para solicitar la siguiente página (null si es la última)"
    }),
    _ts_metadata("design:type", Object)
], PaginatedApoderadosResponseDto.prototype, "nextCursor", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Indica si existen registros adicionales"
    }),
    _ts_metadata("design:type", Boolean)
], PaginatedApoderadosResponseDto.prototype, "hasMore", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Límite de registros solicitados"
    }),
    _ts_metadata("design:type", Number)
], PaginatedApoderadosResponseDto.prototype, "limit", void 0);

//# sourceMappingURL=apoderado-response.dto.js.map