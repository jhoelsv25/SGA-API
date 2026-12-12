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
    get CreateDocenteResponseDto () {
        return CreateDocenteResponseDto;
    },
    get CreatedCredencialDataDto () {
        return CreatedCredencialDataDto;
    },
    get DocenteCredencialSummaryDto () {
        return DocenteCredencialSummaryDto;
    },
    get DocenteResponseDto () {
        return DocenteResponseDto;
    },
    get DocenteUsuarioSummaryDto () {
        return DocenteUsuarioSummaryDto;
    },
    get PaginatedDocentesResponseDto () {
        return PaginatedDocentesResponseDto;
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
let DocenteUsuarioSummaryDto = class DocenteUsuarioSummaryDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "550e8400-e29b-41d4-a716-446655440001"
    }),
    _ts_metadata("design:type", String)
], DocenteUsuarioSummaryDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "45678912"
    }),
    _ts_metadata("design:type", String)
], DocenteUsuarioSummaryDto.prototype, "nombreUsuario", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "activo"
    }),
    _ts_metadata("design:type", String)
], DocenteUsuarioSummaryDto.prototype, "estado", void 0);
let DocenteCredencialSummaryDto = class DocenteCredencialSummaryDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "550e8400-e29b-41d4-a716-446655440002"
    }),
    _ts_metadata("design:type", String)
], DocenteCredencialSummaryDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "CR-45678912"
    }),
    _ts_metadata("design:type", String)
], DocenteCredencialSummaryDto.prototype, "codigo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: true
    }),
    _ts_metadata("design:type", Boolean)
], DocenteCredencialSummaryDto.prototype, "activa", void 0);
let DocenteResponseDto = class DocenteResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "550e8400-e29b-41d4-a716-446655440000"
    }),
    _ts_metadata("design:type", String)
], DocenteResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "DOC015"
    }),
    _ts_metadata("design:type", String)
], DocenteResponseDto.prototype, "codigo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "550e8400-e29b-41d4-a716-446655440003"
    }),
    _ts_metadata("design:type", String)
], DocenteResponseDto.prototype, "personaId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: _personaresponsedto.PersonaResponseDto
    }),
    _ts_metadata("design:type", typeof _personaresponsedto.PersonaResponseDto === "undefined" ? Object : _personaresponsedto.PersonaResponseDto)
], DocenteResponseDto.prototype, "persona", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Matemáticas y Física"
    }),
    _ts_metadata("design:type", Object)
], DocenteResponseDto.prototype, "especialidad", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Licenciado en Educación Secundaria"
    }),
    _ts_metadata("design:type", Object)
], DocenteResponseDto.prototype, "tituloProfesional", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "nombrado"
    }),
    _ts_metadata("design:type", typeof TipoContrato === "undefined" ? Object : TipoContrato)
], DocenteResponseDto.prototype, "tipoContrato", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 30
    }),
    _ts_metadata("design:type", Number)
], DocenteResponseDto.prototype, "jornadaHoras", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2026-03-01"
    }),
    _ts_metadata("design:type", String)
], DocenteResponseDto.prototype, "fechaIngreso", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "2026-12-31"
    }),
    _ts_metadata("design:type", Object)
], DocenteResponseDto.prototype, "fechaCese", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "activo"
    }),
    _ts_metadata("design:type", typeof EstadoDocente === "undefined" ? Object : EstadoDocente)
], DocenteResponseDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "https://ejemplo.com/firmas/doc015.png"
    }),
    _ts_metadata("design:type", Object)
], DocenteResponseDto.prototype, "firmaUrl", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Docente de aula"
    }),
    _ts_metadata("design:type", Object)
], DocenteResponseDto.prototype, "cargoVigente", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: DocenteUsuarioSummaryDto
    }),
    _ts_metadata("design:type", Object)
], DocenteResponseDto.prototype, "usuario", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: DocenteCredencialSummaryDto
    }),
    _ts_metadata("design:type", Object)
], DocenteResponseDto.prototype, "credencial", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2026-10-09T10:00:00Z"
    }),
    _ts_metadata("design:type", String)
], DocenteResponseDto.prototype, "creadoEn", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2026-10-09T10:00:00Z"
    }),
    _ts_metadata("design:type", String)
], DocenteResponseDto.prototype, "actualizadoEn", void 0);
let CreatedCredencialDataDto = class CreatedCredencialDataDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "CR-45678912"
    }),
    _ts_metadata("design:type", String)
], CreatedCredencialDataDto.prototype, "codigo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "1234",
        description: "PIN de marcación emitido para mostrar una sola vez"
    }),
    _ts_metadata("design:type", String)
], CreatedCredencialDataDto.prototype, "pin", void 0);
let CreateDocenteResponseDto = class CreateDocenteResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: DocenteResponseDto
    }),
    _ts_metadata("design:type", typeof DocenteResponseDto === "undefined" ? Object : DocenteResponseDto)
], CreateDocenteResponseDto.prototype, "docente", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Abcd-1234",
        description: "Contraseña temporal para la cuenta de usuario (se muestra una sola vez)"
    }),
    _ts_metadata("design:type", Object)
], CreateDocenteResponseDto.prototype, "tempPassword", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: CreatedCredencialDataDto,
        description: "Credencial de marcación y PIN emitido (se muestra una sola vez)"
    }),
    _ts_metadata("design:type", typeof CreatedCredencialDataDto === "undefined" ? Object : CreatedCredencialDataDto)
], CreateDocenteResponseDto.prototype, "credencial", void 0);
let PaginatedDocentesResponseDto = class PaginatedDocentesResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            DocenteResponseDto
        ]
    }),
    _ts_metadata("design:type", Array)
], PaginatedDocentesResponseDto.prototype, "data", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Cursor opaco en base64url para solicitar la siguiente página",
        example: "eyJhcGVsbGlkb1BhdGVybm8iOiJRdWlzcGUiLCJpZCI6IjEyMyJ9"
    }),
    _ts_metadata("design:type", Object)
], PaginatedDocentesResponseDto.prototype, "nextCursor", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: false,
        description: "Indica si existen más registros tras este cursor"
    }),
    _ts_metadata("design:type", Boolean)
], PaginatedDocentesResponseDto.prototype, "hasMore", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 10,
        description: "Cantidad de elementos solicitados por página"
    }),
    _ts_metadata("design:type", Number)
], PaginatedDocentesResponseDto.prototype, "limit", void 0);

//# sourceMappingURL=docente-response.dto.js.map