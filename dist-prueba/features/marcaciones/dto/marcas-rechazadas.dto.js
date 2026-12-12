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
    get CodigoResumenDto () {
        return CodigoResumenDto;
    },
    get DescartarMarcasDto () {
        return DescartarMarcasDto;
    },
    get DescartarMarcasResponseDto () {
        return DescartarMarcasResponseDto;
    },
    get ListarMarcasRechazadasQueryDto () {
        return ListarMarcasRechazadasQueryDto;
    },
    get MarcaRechazadaResponseDto () {
        return MarcaRechazadaResponseDto;
    },
    get MarcasRechazadasPaginadasResponseDto () {
        return MarcasRechazadasPaginadasResponseDto;
    },
    get MarcasRechazadasRangoQueryDto () {
        return MarcasRechazadasRangoQueryDto;
    },
    get MotivoResumenDto () {
        return MotivoResumenDto;
    },
    get ReprocesarMarcasDto () {
        return ReprocesarMarcasDto;
    },
    get ReprocesarMarcasResponseDto () {
        return ReprocesarMarcasResponseDto;
    },
    get ResumenMarcasRechazadasResponseDto () {
        return ResumenMarcasRechazadasResponseDto;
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
const FECHA = /^\d{4}-\d{2}-\d{2}$/;
const MENSAJE_FECHA = "La fecha debe tener el formato AAAA-MM-DD.";
let MarcasRechazadasRangoQueryDto = class MarcasRechazadasRangoQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "2026-11-25",
        description: "Por defecto, hace 6 días (7 días)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(FECHA, {
        message: MENSAJE_FECHA
    }),
    _ts_metadata("design:type", String)
], MarcasRechazadasRangoQueryDto.prototype, "desde", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "2026-12-01",
        description: "Por defecto, hoy"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(FECHA, {
        message: MENSAJE_FECHA
    }),
    _ts_metadata("design:type", String)
], MarcasRechazadasRangoQueryDto.prototype, "hasta", void 0);
let ListarMarcasRechazadasQueryDto = class ListarMarcasRechazadasQueryDto extends MarcasRechazadasRangoQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Texto contenido en el motivo del rechazo"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(255),
    _ts_metadata("design:type", String)
], ListarMarcasRechazadasQueryDto.prototype, "motivo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Código de usuario del reloj (contiene)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(50),
    _ts_metadata("design:type", String)
], ListarMarcasRechazadasQueryDto.prototype, "codigo", void 0);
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
], ListarMarcasRechazadasQueryDto.prototype, "pagina", void 0);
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
], ListarMarcasRechazadasQueryDto.prototype, "limite", void 0);
let MarcaRechazadaResponseDto = class MarcaRechazadaResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], MarcaRechazadaResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], MarcaRechazadaResponseDto.prototype, "relojSerie", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], MarcaRechazadaResponseDto.prototype, "codigoUsuario", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Hora local del reloj (YYYY-MM-DD HH:mm:ss)"
    }),
    _ts_metadata("design:type", String)
], MarcaRechazadaResponseDto.prototype, "fechaHora", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        nullable: true,
        type: String
    }),
    _ts_metadata("design:type", Object)
], MarcaRechazadaResponseDto.prototype, "motivo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        nullable: true,
        type: String,
        description: "Equipo de la última sincronización de ese reloj, si se conoce"
    }),
    _ts_metadata("design:type", Object)
], MarcaRechazadaResponseDto.prototype, "equipo", void 0);
let MarcasRechazadasPaginadasResponseDto = class MarcasRechazadasPaginadasResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            MarcaRechazadaResponseDto
        ]
    }),
    _ts_metadata("design:type", Array)
], MarcasRechazadasPaginadasResponseDto.prototype, "datos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], MarcasRechazadasPaginadasResponseDto.prototype, "total", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], MarcasRechazadasPaginadasResponseDto.prototype, "pagina", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], MarcasRechazadasPaginadasResponseDto.prototype, "limite", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], MarcasRechazadasPaginadasResponseDto.prototype, "totalPaginas", void 0);
let MotivoResumenDto = class MotivoResumenDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        nullable: true,
        type: String
    }),
    _ts_metadata("design:type", Object)
], MotivoResumenDto.prototype, "motivo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], MotivoResumenDto.prototype, "total", void 0);
let CodigoResumenDto = class CodigoResumenDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], CodigoResumenDto.prototype, "codigoUsuario", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], CodigoResumenDto.prototype, "total", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Cuántas se rechazaron por «sin persona» (código sin asignar)"
    }),
    _ts_metadata("design:type", Number)
], CodigoResumenDto.prototype, "sinPersona", void 0);
let ResumenMarcasRechazadasResponseDto = class ResumenMarcasRechazadasResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ResumenMarcasRechazadasResponseDto.prototype, "desde", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ResumenMarcasRechazadasResponseDto.prototype, "hasta", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], ResumenMarcasRechazadasResponseDto.prototype, "total", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            MotivoResumenDto
        ]
    }),
    _ts_metadata("design:type", Array)
], ResumenMarcasRechazadasResponseDto.prototype, "porMotivo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            CodigoResumenDto
        ],
        description: "Los códigos con más rechazos primero"
    }),
    _ts_metadata("design:type", Array)
], ResumenMarcasRechazadasResponseDto.prototype, "porCodigo", void 0);
let ReprocesarMarcasDto = class ReprocesarMarcasDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "1024"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)({
        message: "El código es obligatorio."
    }),
    (0, _classvalidator.MaxLength)(50),
    _ts_metadata("design:type", String)
], ReprocesarMarcasDto.prototype, "codigoUsuario", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Limita a un reloj"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", String)
], ReprocesarMarcasDto.prototype, "relojSerie", void 0);
let ReprocesarMarcasResponseDto = class ReprocesarMarcasResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Marcas «sin persona» que volvieron a pendiente"
    }),
    _ts_metadata("design:type", Number)
], ReprocesarMarcasResponseDto.prototype, "reabiertas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], ReprocesarMarcasResponseDto.prototype, "procesadas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], ReprocesarMarcasResponseDto.prototype, "rechazadas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], ReprocesarMarcasResponseDto.prototype, "enEspera", void 0);
let DescartarMarcasDto = class DescartarMarcasDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            String
        ]
    }),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ArrayMinSize)(1, {
        message: "Elija al menos una marca."
    }),
    (0, _classvalidator.ArrayMaxSize)(500, {
        message: "Puede descartar hasta 500 marcas a la vez."
    }),
    (0, _classvalidator.IsUUID)("all", {
        each: true
    }),
    _ts_metadata("design:type", Array)
], DescartarMarcasDto.prototype, "ids", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Marcas de prueba (SIM-###)"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)({
        message: "El motivo es obligatorio."
    }),
    (0, _classvalidator.MaxLength)(255),
    _ts_metadata("design:type", String)
], DescartarMarcasDto.prototype, "motivo", void 0);
let DescartarMarcasResponseDto = class DescartarMarcasResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Marcas descartadas (solo las que seguían rechazadas)"
    }),
    _ts_metadata("design:type", Number)
], DescartarMarcasResponseDto.prototype, "descartadas", void 0);

//# sourceMappingURL=marcas-rechazadas.dto.js.map