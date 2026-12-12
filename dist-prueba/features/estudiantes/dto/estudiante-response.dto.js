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
    get CreateEstudianteResponseDto () {
        return CreateEstudianteResponseDto;
    },
    get CreatedEstudianteCredencialDto () {
        return CreatedEstudianteCredencialDto;
    },
    get EstudianteCredencialSummaryDto () {
        return EstudianteCredencialSummaryDto;
    },
    get EstudianteResponseDto () {
        return EstudianteResponseDto;
    },
    get EstudianteUsuarioSummaryDto () {
        return EstudianteUsuarioSummaryDto;
    },
    get PaginatedEstudiantesResponseDto () {
        return PaginatedEstudiantesResponseDto;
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
let EstudianteUsuarioSummaryDto = class EstudianteUsuarioSummaryDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "550e8400-e29b-41d4-a716-446655440001"
    }),
    _ts_metadata("design:type", String)
], EstudianteUsuarioSummaryDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "20261234567890"
    }),
    _ts_metadata("design:type", String)
], EstudianteUsuarioSummaryDto.prototype, "nombreUsuario", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "activo"
    }),
    _ts_metadata("design:type", String)
], EstudianteUsuarioSummaryDto.prototype, "estado", void 0);
let EstudianteCredencialSummaryDto = class EstudianteCredencialSummaryDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "550e8400-e29b-41d4-a716-446655440002"
    }),
    _ts_metadata("design:type", String)
], EstudianteCredencialSummaryDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "CR-2026123456"
    }),
    _ts_metadata("design:type", String)
], EstudianteCredencialSummaryDto.prototype, "codigo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: true
    }),
    _ts_metadata("design:type", Boolean)
], EstudianteCredencialSummaryDto.prototype, "activa", void 0);
let EstudianteResponseDto = class EstudianteResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "550e8400-e29b-41d4-a716-446655440000"
    }),
    _ts_metadata("design:type", String)
], EstudianteResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "20261234567890",
        description: "Código SIAGIE único del estudiante"
    }),
    _ts_metadata("design:type", String)
], EstudianteResponseDto.prototype, "codigo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "550e8400-e29b-41d4-a716-446655440003"
    }),
    _ts_metadata("design:type", String)
], EstudianteResponseDto.prototype, "personaId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: _personaresponsedto.PersonaResponseDto
    }),
    _ts_metadata("design:type", typeof _personaresponsedto.PersonaResponseDto === "undefined" ? Object : _personaresponsedto.PersonaResponseDto)
], EstudianteResponseDto.prototype, "persona", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2026-03-01"
    }),
    _ts_metadata("design:type", String)
], EstudianteResponseDto.prototype, "fechaIngreso", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Castellano"
    }),
    _ts_metadata("design:type", Object)
], EstudianteResponseDto.prototype, "lenguaMaterna", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Católica"
    }),
    _ts_metadata("design:type", Object)
], EstudianteResponseDto.prototype, "religion", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: false
    }),
    _ts_metadata("design:type", Boolean)
], EstudianteResponseDto.prototype, "tieneDiscapacidad", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: null
    }),
    _ts_metadata("design:type", Object)
], EstudianteResponseDto.prototype, "detalleDiscapacidad", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "O+"
    }),
    _ts_metadata("design:type", Object)
], EstudianteResponseDto.prototype, "grupoSanguineo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Penicilina"
    }),
    _ts_metadata("design:type", Object)
], EstudianteResponseDto.prototype, "alergias", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Asma leve controlada"
    }),
    _ts_metadata("design:type", Object)
], EstudianteResponseDto.prototype, "condicionesMedicas", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "SIS"
    }),
    _ts_metadata("design:type", Object)
], EstudianteResponseDto.prototype, "seguroSalud", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "activo"
    }),
    _ts_metadata("design:type", typeof EstadoEstudiante === "undefined" ? Object : EstadoEstudiante)
], EstudianteResponseDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Estudiante"
    }),
    _ts_metadata("design:type", Object)
], EstudianteResponseDto.prototype, "cargoVigente", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: EstudianteUsuarioSummaryDto
    }),
    _ts_metadata("design:type", Object)
], EstudianteResponseDto.prototype, "usuario", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: EstudianteCredencialSummaryDto
    }),
    _ts_metadata("design:type", Object)
], EstudianteResponseDto.prototype, "credencial", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2026-10-09T10:00:00Z"
    }),
    _ts_metadata("design:type", String)
], EstudianteResponseDto.prototype, "creadoEn", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2026-10-09T10:00:00Z"
    }),
    _ts_metadata("design:type", String)
], EstudianteResponseDto.prototype, "actualizadoEn", void 0);
let CreatedEstudianteCredencialDto = class CreatedEstudianteCredencialDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "CR-2026123456"
    }),
    _ts_metadata("design:type", String)
], CreatedEstudianteCredencialDto.prototype, "codigo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "1234",
        description: "PIN de marcación emitido para mostrar una sola vez"
    }),
    _ts_metadata("design:type", String)
], CreatedEstudianteCredencialDto.prototype, "pin", void 0);
let CreateEstudianteResponseDto = class CreateEstudianteResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: EstudianteResponseDto
    }),
    _ts_metadata("design:type", typeof EstudianteResponseDto === "undefined" ? Object : EstudianteResponseDto)
], CreateEstudianteResponseDto.prototype, "estudiante", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Abcd-1234",
        description: "Contraseña temporal para la cuenta de usuario (se muestra una sola vez)"
    }),
    _ts_metadata("design:type", Object)
], CreateEstudianteResponseDto.prototype, "tempPassword", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: CreatedEstudianteCredencialDto,
        description: "Credencial de marcación y PIN emitido (se muestra una sola vez)"
    }),
    _ts_metadata("design:type", typeof CreatedEstudianteCredencialDto === "undefined" ? Object : CreatedEstudianteCredencialDto)
], CreateEstudianteResponseDto.prototype, "credencial", void 0);
let PaginatedEstudiantesResponseDto = class PaginatedEstudiantesResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            EstudianteResponseDto
        ]
    }),
    _ts_metadata("design:type", Array)
], PaginatedEstudiantesResponseDto.prototype, "data", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Cursor opaco en base64url para solicitar la siguiente página",
        example: "eyJhcGVsbGlkb1BhdGVybm8iOiJRdWlzcGUiLCJpZCI6IjEyMyJ9"
    }),
    _ts_metadata("design:type", Object)
], PaginatedEstudiantesResponseDto.prototype, "nextCursor", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: false,
        description: "Indica si existen más registros tras este cursor"
    }),
    _ts_metadata("design:type", Boolean)
], PaginatedEstudiantesResponseDto.prototype, "hasMore", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 10,
        description: "Cantidad de elementos solicitados por página"
    }),
    _ts_metadata("design:type", Number)
], PaginatedEstudiantesResponseDto.prototype, "limit", void 0);

//# sourceMappingURL=estudiante-response.dto.js.map