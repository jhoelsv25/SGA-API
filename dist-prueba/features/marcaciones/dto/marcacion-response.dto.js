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
    get GrupoPanelDto () {
        return GrupoPanelDto;
    },
    get MarcacionKioskoResponseDto () {
        return MarcacionKioskoResponseDto;
    },
    get MarcacionResponseDto () {
        return MarcacionResponseDto;
    },
    get PanelMarcacionesHoyResponseDto () {
        return PanelMarcacionesHoyResponseDto;
    },
    get PersonaPendienteDto () {
        return PersonaPendienteDto;
    },
    get ReporteMarcacionesResponseDto () {
        return ReporteMarcacionesResponseDto;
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
let MarcacionResponseDto = class MarcacionResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], MarcacionResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], MarcacionResponseDto.prototype, "personaId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], MarcacionResponseDto.prototype, "nombreCompleto", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], MarcacionResponseDto.prototype, "fotoUrl", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", typeof TipoPersonaMarcacion === "undefined" ? Object : TipoPersonaMarcacion)
], MarcacionResponseDto.prototype, "tipoPersona", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", typeof TipoMarcacion === "undefined" ? Object : TipoMarcacion)
], MarcacionResponseDto.prototype, "tipo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fecha y hora de Lima (YYYY-MM-DD HH:mm:ss)"
    }),
    _ts_metadata("design:type", String)
], MarcacionResponseDto.prototype, "fechaHora", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", typeof OrigenMarcacion === "undefined" ? Object : OrigenMarcacion)
], MarcacionResponseDto.prototype, "origen", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", typeof ResultadoMarcacion === "undefined" ? Object : ResultadoMarcacion)
], MarcacionResponseDto.prototype, "resultado", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], MarcacionResponseDto.prototype, "minutosTardanza", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Boolean)
], MarcacionResponseDto.prototype, "justificada", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], MarcacionResponseDto.prototype, "motivoJustificacion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], MarcacionResponseDto.prototype, "justificadaEn", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], MarcacionResponseDto.prototype, "observacion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true,
        description: "Código de la computadora kiosko"
    }),
    _ts_metadata("design:type", Object)
], MarcacionResponseDto.prototype, "equipoCodigo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true,
        description: "Nombre actual de esa computadora"
    }),
    _ts_metadata("design:type", Object)
], MarcacionResponseDto.prototype, "equipoNombre", void 0);
let MarcacionKioskoResponseDto = class MarcacionKioskoResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        required: false,
        description: "No se registró: falta el PIN"
    }),
    _ts_metadata("design:type", Boolean)
], MarcacionKioskoResponseDto.prototype, "requierePin", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "false si no se registró nada (ya había marcado)"
    }),
    _ts_metadata("design:type", Boolean)
], MarcacionKioskoResponseDto.prototype, "registrada", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], MarcacionKioskoResponseDto.prototype, "mensaje", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], MarcacionKioskoResponseDto.prototype, "nombreCompleto", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], MarcacionKioskoResponseDto.prototype, "fotoUrl", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        enum: [
            "entrada",
            "salida"
        ]
    }),
    _ts_metadata("design:type", typeof TipoMarcacion === "undefined" ? Object : TipoMarcacion)
], MarcacionKioskoResponseDto.prototype, "tipo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    _ts_metadata("design:type", typeof ResultadoMarcacion === "undefined" ? Object : ResultadoMarcacion)
], MarcacionKioskoResponseDto.prototype, "resultado", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    _ts_metadata("design:type", Number)
], MarcacionKioskoResponseDto.prototype, "minutosTardanza", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Hora registrada (HH:mm)"
    }),
    _ts_metadata("design:type", String)
], MarcacionKioskoResponseDto.prototype, "hora", void 0);
let ReporteMarcacionesResponseDto = class ReporteMarcacionesResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            MarcacionResponseDto
        ]
    }),
    _ts_metadata("design:type", Array)
], ReporteMarcacionesResponseDto.prototype, "data", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], ReporteMarcacionesResponseDto.prototype, "nextCursor", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Boolean)
], ReporteMarcacionesResponseDto.prototype, "hasMore", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], ReporteMarcacionesResponseDto.prototype, "limit", void 0);
let PersonaPendienteDto = class PersonaPendienteDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], PersonaPendienteDto.prototype, "personaId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], PersonaPendienteDto.prototype, "nombreCompleto", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true,
        description: "Sección o cargo"
    }),
    _ts_metadata("design:type", Object)
], PersonaPendienteDto.prototype, "detalle", void 0);
let GrupoPanelDto = class GrupoPanelDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            MarcacionResponseDto
        ]
    }),
    _ts_metadata("design:type", Array)
], GrupoPanelDto.prototype, "marcaron", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            PersonaPendienteDto
        ]
    }),
    _ts_metadata("design:type", Array)
], GrupoPanelDto.prototype, "faltan", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], GrupoPanelDto.prototype, "totalTardanzas", void 0);
let PanelMarcacionesHoyResponseDto = class PanelMarcacionesHoyResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], PanelMarcacionesHoyResponseDto.prototype, "fecha", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Boolean)
], PanelMarcacionesHoyResponseDto.prototype, "diaConClases", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: GrupoPanelDto
    }),
    _ts_metadata("design:type", typeof GrupoPanelDto === "undefined" ? Object : GrupoPanelDto)
], PanelMarcacionesHoyResponseDto.prototype, "estudiantes", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: GrupoPanelDto
    }),
    _ts_metadata("design:type", typeof GrupoPanelDto === "undefined" ? Object : GrupoPanelDto)
], PanelMarcacionesHoyResponseDto.prototype, "personal", void 0);

//# sourceMappingURL=marcacion-response.dto.js.map