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
    get AvanceLecturaResponseDto () {
        return AvanceLecturaResponseDto;
    },
    get PaginatedComunicadosResponseDto () {
        return PaginatedComunicadosResponseDto;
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
let PaginatedComunicadosResponseDto = class PaginatedComunicadosResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Lista de comunicados de la página actual"
    }),
    _ts_metadata("design:type", Array)
], PaginatedComunicadosResponseDto.prototype, "data", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Cursor opaco en base64url para la siguiente página de resultados",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], PaginatedComunicadosResponseDto.prototype, "nextCursor", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Indica si existen más resultados para paginar"
    }),
    _ts_metadata("design:type", Boolean)
], PaginatedComunicadosResponseDto.prototype, "hasMore", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Límite de registros solicitados por página"
    }),
    _ts_metadata("design:type", Number)
], PaginatedComunicadosResponseDto.prototype, "limit", void 0);
let AvanceLecturaResponseDto = class AvanceLecturaResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID del comunicado"
    }),
    _ts_metadata("design:type", String)
], AvanceLecturaResponseDto.prototype, "comunicadoId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Título del comunicado"
    }),
    _ts_metadata("design:type", String)
], AvanceLecturaResponseDto.prototype, "titulo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Total de destinatarios calculados"
    }),
    _ts_metadata("design:type", Number)
], AvanceLecturaResponseDto.prototype, "totalDestinatarios", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Total de destinatarios que ya abrieron el comunicado"
    }),
    _ts_metadata("design:type", Number)
], AvanceLecturaResponseDto.prototype, "totalLeidos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Porcentaje de lectura acumulado (0 a 100)"
    }),
    _ts_metadata("design:type", Number)
], AvanceLecturaResponseDto.prototype, "porcentajeLectura", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Desglose individual de destinatarios y fecha de lectura"
    }),
    _ts_metadata("design:type", Array)
], AvanceLecturaResponseDto.prototype, "destinatarios", void 0);

//# sourceMappingURL=comunicado-response.dto.js.map