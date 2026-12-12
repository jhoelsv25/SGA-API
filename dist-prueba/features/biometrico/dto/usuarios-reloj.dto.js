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
    get ESTADOS_USUARIO_RELOJ () {
        return ESTADOS_USUARIO_RELOJ;
    },
    get FILTROS_ESTADO_USUARIO_RELOJ () {
        return FILTROS_ESTADO_USUARIO_RELOJ;
    },
    get ListarPersonasSinCodigoQueryDto () {
        return ListarPersonasSinCodigoQueryDto;
    },
    get ListarUsuariosRelojQueryDto () {
        return ListarUsuariosRelojQueryDto;
    },
    get MAX_USUARIOS_RELOJ () {
        return MAX_USUARIOS_RELOJ;
    },
    get PersonaDelRelojDto () {
        return PersonaDelRelojDto;
    },
    get PersonaSinCodigoResponseDto () {
        return PersonaSinCodigoResponseDto;
    },
    get PersonasSinCodigoPaginadasResponseDto () {
        return PersonasSinCodigoPaginadasResponseDto;
    },
    get ResumenUsuariosRelojQueryDto () {
        return ResumenUsuariosRelojQueryDto;
    },
    get ResumenUsuariosRelojResponseDto () {
        return ResumenUsuariosRelojResponseDto;
    },
    get SincronizarUsuariosRelojDto () {
        return SincronizarUsuariosRelojDto;
    },
    get SincronizarUsuariosRelojResponseDto () {
        return SincronizarUsuariosRelojResponseDto;
    },
    get UsuarioRelojItemDto () {
        return UsuarioRelojItemDto;
    },
    get UsuarioRelojResponseDto () {
        return UsuarioRelojResponseDto;
    },
    get UsuariosRelojPaginadosResponseDto () {
        return UsuariosRelojPaginadosResponseDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classtransformer = require("class-transformer");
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
const MAX_USUARIOS_RELOJ = 5000;
const ESTADOS_USUARIO_RELOJ = [
    "coincide",
    "sin_persona",
    "no_coincide",
    "deshabilitado",
    "fuera_del_reloj"
];
const FILTROS_ESTADO_USUARIO_RELOJ = [
    "todos",
    "sin_persona",
    "persona_sin_reloj",
    "no_coincide",
    "deshabilitado",
    "fuera_del_reloj"
];
let UsuarioRelojItemDto = class UsuarioRelojItemDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "1024",
        description: "ID del usuario en el reloj (se recorta a 50)"
    }),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UsuarioRelojItemDto.prototype, "codigo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "JUAN PEREZ",
        description: "Se recorta a 100 caracteres"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], UsuarioRelojItemDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: 0,
        description: "0 usuario, 3 administrador del reloj"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.Min)(0),
    (0, _classvalidator.Max)(255),
    _ts_metadata("design:type", Number)
], UsuarioRelojItemDto.prototype, "privilegio", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: true,
        default: true
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], UsuarioRelojItemDto.prototype, "habilitado", void 0);
let SincronizarUsuariosRelojDto = class SincronizarUsuariosRelojDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "ZK-2026-001",
        description: "Número de serie del reloj"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", String)
], SincronizarUsuariosRelojDto.prototype, "relojSerie", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            UsuarioRelojItemDto
        ],
        description: `Foto completa del reloj (máximo ${MAX_USUARIOS_RELOJ}). Si llega vacía no se marca a nadie.`
    }),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ArrayMaxSize)(MAX_USUARIOS_RELOJ),
    (0, _classvalidator.ValidateNested)({
        each: true
    }),
    (0, _classtransformer.Type)(()=>UsuarioRelojItemDto),
    _ts_metadata("design:type", Array)
], SincronizarUsuariosRelojDto.prototype, "usuarios", void 0);
let SincronizarUsuariosRelojResponseDto = class SincronizarUsuariosRelojResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Usuarios válidos recibidos (sin vacíos ni repetidos)"
    }),
    _ts_metadata("design:type", Number)
], SincronizarUsuariosRelojResponseDto.prototype, "recibidos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], SincronizarUsuariosRelojResponseDto.prototype, "nuevos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], SincronizarUsuariosRelojResponseDto.prototype, "actualizados", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Usuarios que estaban y ya no vinieron (quedan guardados)"
    }),
    _ts_metadata("design:type", Number)
], SincronizarUsuariosRelojResponseDto.prototype, "yaNoEstan", void 0);
let ListarUsuariosRelojQueryDto = class ListarUsuariosRelojQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Número de serie del reloj"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", String)
], ListarUsuariosRelojQueryDto.prototype, "relojSerie", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        enum: FILTROS_ESTADO_USUARIO_RELOJ,
        default: "todos"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)(FILTROS_ESTADO_USUARIO_RELOJ),
    _ts_metadata("design:type", Object)
], ListarUsuariosRelojQueryDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Código, nombre del reloj, nombre o documento de la persona"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Transform)(({ value })=>typeof value === "string" ? value.trim() : value),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", String)
], ListarUsuariosRelojQueryDto.prototype, "busqueda", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        default: 1,
        minimum: 1
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Type)(()=>Number),
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.Min)(1),
    _ts_metadata("design:type", Number)
], ListarUsuariosRelojQueryDto.prototype, "pagina", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        default: 25,
        maximum: 100
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Type)(()=>Number),
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.Min)(1),
    (0, _classvalidator.Max)(100),
    _ts_metadata("design:type", Number)
], ListarUsuariosRelojQueryDto.prototype, "limite", void 0);
let ResumenUsuariosRelojQueryDto = class ResumenUsuariosRelojQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Número de serie del reloj"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", String)
], ResumenUsuariosRelojQueryDto.prototype, "relojSerie", void 0);
let PersonaDelRelojDto = class PersonaDelRelojDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], PersonaDelRelojDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], PersonaDelRelojDto.prototype, "nombreCompleto", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: [
            "docente",
            "administrativo",
            "otro"
        ]
    }),
    _ts_metadata("design:type", String)
], PersonaDelRelojDto.prototype, "tipo", void 0);
let UsuarioRelojResponseDto = class UsuarioRelojResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        nullable: true,
        type: String,
        description: "Nulo si la fila viene solo del SGA"
    }),
    _ts_metadata("design:type", Object)
], UsuarioRelojResponseDto.prototype, "relojSerie", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], UsuarioRelojResponseDto.prototype, "codigo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        nullable: true,
        type: String
    }),
    _ts_metadata("design:type", Object)
], UsuarioRelojResponseDto.prototype, "nombreReloj", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], UsuarioRelojResponseDto.prototype, "privilegio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Boolean)
], UsuarioRelojResponseDto.prototype, "habilitado", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Boolean)
], UsuarioRelojResponseDto.prototype, "enReloj", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        nullable: true,
        type: String
    }),
    _ts_metadata("design:type", Object)
], UsuarioRelojResponseDto.prototype, "vistoEn", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        nullable: true,
        type: PersonaDelRelojDto
    }),
    _ts_metadata("design:type", Object)
], UsuarioRelojResponseDto.prototype, "persona", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        nullable: true,
        type: Number,
        description: "0 a 1; nulo si falta alguno de los dos nombres"
    }),
    _ts_metadata("design:type", Object)
], UsuarioRelojResponseDto.prototype, "puntajeNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: [
            ...ESTADOS_USUARIO_RELOJ,
            "persona_sin_reloj"
        ]
    }),
    _ts_metadata("design:type", String)
], UsuarioRelojResponseDto.prototype, "estado", void 0);
let UsuariosRelojPaginadosResponseDto = class UsuariosRelojPaginadosResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            UsuarioRelojResponseDto
        ]
    }),
    _ts_metadata("design:type", Array)
], UsuariosRelojPaginadosResponseDto.prototype, "datos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], UsuariosRelojPaginadosResponseDto.prototype, "total", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], UsuariosRelojPaginadosResponseDto.prototype, "pagina", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], UsuariosRelojPaginadosResponseDto.prototype, "limite", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], UsuariosRelojPaginadosResponseDto.prototype, "totalPaginas", void 0);
let ResumenUsuariosRelojResponseDto = class ResumenUsuariosRelojResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Usuarios guardados de la foto del reloj"
    }),
    _ts_metadata("design:type", Number)
], ResumenUsuariosRelojResponseDto.prototype, "totalUsuarios", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], ResumenUsuariosRelojResponseDto.prototype, "coinciden", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], ResumenUsuariosRelojResponseDto.prototype, "sinPersona", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], ResumenUsuariosRelojResponseDto.prototype, "noCoinciden", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], ResumenUsuariosRelojResponseDto.prototype, "deshabilitados", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], ResumenUsuariosRelojResponseDto.prototype, "fueraDelReloj", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Personas con código que no están en el reloj"
    }),
    _ts_metadata("design:type", Number)
], ResumenUsuariosRelojResponseDto.prototype, "personasSinReloj", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Personal vigente sin código biométrico"
    }),
    _ts_metadata("design:type", Number)
], ResumenUsuariosRelojResponseDto.prototype, "personasSinCodigo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        nullable: true,
        type: String,
        description: "Última foto recibida"
    }),
    _ts_metadata("design:type", Object)
], ResumenUsuariosRelojResponseDto.prototype, "ultimaLectura", void 0);
let ListarPersonasSinCodigoQueryDto = class ListarPersonasSinCodigoQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Nombre o documento"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Transform)(({ value })=>typeof value === "string" ? value.trim() : value),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", String)
], ListarPersonasSinCodigoQueryDto.prototype, "busqueda", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        default: 1,
        minimum: 1
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Type)(()=>Number),
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.Min)(1),
    _ts_metadata("design:type", Number)
], ListarPersonasSinCodigoQueryDto.prototype, "pagina", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        default: 25,
        maximum: 100
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Type)(()=>Number),
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.Min)(1),
    (0, _classvalidator.Max)(100),
    _ts_metadata("design:type", Number)
], ListarPersonasSinCodigoQueryDto.prototype, "limite", void 0);
let PersonaSinCodigoResponseDto = class PersonaSinCodigoResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], PersonaSinCodigoResponseDto.prototype, "personaId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], PersonaSinCodigoResponseDto.prototype, "nombreCompleto", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], PersonaSinCodigoResponseDto.prototype, "documento", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: [
            "docente",
            "administrativo"
        ]
    }),
    _ts_metadata("design:type", String)
], PersonaSinCodigoResponseDto.prototype, "tipo", void 0);
let PersonasSinCodigoPaginadasResponseDto = class PersonasSinCodigoPaginadasResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            PersonaSinCodigoResponseDto
        ]
    }),
    _ts_metadata("design:type", Array)
], PersonasSinCodigoPaginadasResponseDto.prototype, "datos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], PersonasSinCodigoPaginadasResponseDto.prototype, "total", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], PersonasSinCodigoPaginadasResponseDto.prototype, "pagina", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], PersonasSinCodigoPaginadasResponseDto.prototype, "limite", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], PersonasSinCodigoPaginadasResponseDto.prototype, "totalPaginas", void 0);

//# sourceMappingURL=usuarios-reloj.dto.js.map