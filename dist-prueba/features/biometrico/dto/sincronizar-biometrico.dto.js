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
    get MarcacionRelojItemDto () {
        return MarcacionRelojItemDto;
    },
    get SincronizarBiometricoDto () {
        return SincronizarBiometricoDto;
    },
    get SincronizarBiometricoResponseDto () {
        return SincronizarBiometricoResponseDto;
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
const FORMATO_FECHA_HORA_RELOJ = /^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}:\d{2}$/;
let MarcacionRelojItemDto = class MarcacionRelojItemDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "1024",
        description: "Código de usuario en el reloj biométrico"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    (0, _classvalidator.MaxLength)(50),
    _ts_metadata("design:type", String)
], MarcacionRelojItemDto.prototype, "codigoUsuario", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2026-11-29 07:45:12",
        description: "Fecha y hora local del reloj (YYYY-MM-DD HH:mm:ss)"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.Matches)(FORMATO_FECHA_HORA_RELOJ, {
        message: "fechaHora debe tener el formato YYYY-MM-DD HH:mm:ss."
    }),
    _ts_metadata("design:type", String)
], MarcacionRelojItemDto.prototype, "fechaHora", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "entrada",
        description: "Tipo reportado por el reloj (opcional)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(20),
    _ts_metadata("design:type", String)
], MarcacionRelojItemDto.prototype, "tipoReloj", void 0);
let SincronizarBiometricoDto = class SincronizarBiometricoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "ZK-2026-001",
        description: "Número de serie del reloj biométrico"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)(),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", String)
], SincronizarBiometricoDto.prototype, "relojSerie", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "PC-PORTERIA-01",
        description: "Nombre del equipo Windows que ejecuta SGA-NET-BIOMETRICO"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", String)
], SincronizarBiometricoDto.prototype, "equipo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "2026-11-29 08:05:00",
        description: "Última marca leída del reloj (YYYY-MM-DD HH:mm:ss). Si se omite, se toma la mayor del lote."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.Matches)(FORMATO_FECHA_HORA_RELOJ, {
        message: "ultimaMarca debe tener el formato YYYY-MM-DD HH:mm:ss."
    }),
    _ts_metadata("design:type", String)
], SincronizarBiometricoDto.prototype, "ultimaMarca", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            MarcacionRelojItemDto
        ],
        description: "Lote de marcaciones crudas leídas del reloj (máximo 2000 por petición)"
    }),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ArrayMaxSize)(2000),
    (0, _classvalidator.ValidateNested)({
        each: true
    }),
    (0, _classtransformer.Type)(()=>MarcacionRelojItemDto),
    _ts_metadata("design:type", Array)
], SincronizarBiometricoDto.prototype, "marcaciones", void 0);
let SincronizarBiometricoResponseDto = class SincronizarBiometricoResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "ZK-2026-001"
    }),
    _ts_metadata("design:type", String)
], SincronizarBiometricoResponseDto.prototype, "relojSerie", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 15
    }),
    _ts_metadata("design:type", Number)
], SincronizarBiometricoResponseDto.prototype, "recibidas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 12
    }),
    _ts_metadata("design:type", Number)
], SincronizarBiometricoResponseDto.prototype, "insertadas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 11
    }),
    _ts_metadata("design:type", Number)
], SincronizarBiometricoResponseDto.prototype, "procesadas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 1
    }),
    _ts_metadata("design:type", Number)
], SincronizarBiometricoResponseDto.prototype, "rechazadas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 0
    }),
    _ts_metadata("design:type", Number)
], SincronizarBiometricoResponseDto.prototype, "enEspera", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "2026-11-29 08:05:00",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], SincronizarBiometricoResponseDto.prototype, "ultimaMarca", void 0);

//# sourceMappingURL=sincronizar-biometrico.dto.js.map