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
    get ComparacionBimestreResponseDto () {
        return ComparacionBimestreResponseDto;
    },
    get ComparacionIndicadorItemDto () {
        return ComparacionIndicadorItemDto;
    },
    get ComparacionItemPostestDto () {
        return ComparacionItemPostestDto;
    },
    get ComparacionItemPretestDto () {
        return ComparacionItemPretestDto;
    },
    get EvolucionBimestreItemDto () {
        return EvolucionBimestreItemDto;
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
let ComparacionItemPretestDto = class ComparacionItemPretestDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: true
    }),
    _ts_metadata("design:type", Boolean)
], ComparacionItemPretestDto.prototype, "registrado", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 78.5,
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], ComparacionItemPretestDto.prototype, "porcentaje", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "78.50 %"
    }),
    _ts_metadata("design:type", String)
], ComparacionItemPretestDto.prototype, "porcentajeTexto", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        required: false
    }),
    _ts_metadata("design:type", String)
], ComparacionItemPretestDto.prototype, "fuente", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        required: false
    }),
    _ts_metadata("design:type", String)
], ComparacionItemPretestDto.prototype, "periodoDescrito", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        required: false,
        example: "Registre el pretest para ver la comparación."
    }),
    _ts_metadata("design:type", String)
], ComparacionItemPretestDto.prototype, "mensaje", void 0);
let ComparacionItemPostestDto = class ComparacionItemPostestDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: true
    }),
    _ts_metadata("design:type", Boolean)
], ComparacionItemPostestDto.prototype, "medido", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 94.2,
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], ComparacionItemPostestDto.prototype, "porcentaje", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "94.20 %"
    }),
    _ts_metadata("design:type", String)
], ComparacionItemPostestDto.prototype, "porcentajeTexto", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 1,
        required: false
    }),
    _ts_metadata("design:type", Number)
], ComparacionItemPostestDto.prototype, "version", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        required: false
    }),
    _ts_metadata("design:type", String)
], ComparacionItemPostestDto.prototype, "cerradaEn", void 0);
let ComparacionIndicadorItemDto = class ComparacionIndicadorItemDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "CSP"
    }),
    _ts_metadata("design:type", typeof Indicador === "undefined" ? Object : Indicador)
], ComparacionIndicadorItemDto.prototype, "indicador", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Cumplimiento de sesiones planificadas"
    }),
    _ts_metadata("design:type", String)
], ComparacionIndicadorItemDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Prácticas pedagógicas"
    }),
    _ts_metadata("design:type", String)
], ComparacionIndicadorItemDto.prototype, "dimension", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: ComparacionItemPretestDto
    }),
    _ts_metadata("design:type", typeof ComparacionItemPretestDto === "undefined" ? Object : ComparacionItemPretestDto)
], ComparacionIndicadorItemDto.prototype, "pretest", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: ComparacionItemPostestDto
    }),
    _ts_metadata("design:type", typeof ComparacionItemPostestDto === "undefined" ? Object : ComparacionItemPostestDto)
], ComparacionIndicadorItemDto.prototype, "postest", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 15.7,
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], ComparacionIndicadorItemDto.prototype, "variacionPuntos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "+15.70 pp"
    }),
    _ts_metadata("design:type", String)
], ComparacionIndicadorItemDto.prototype, "variacionPuntosTexto", void 0);
let EvolucionBimestreItemDto = class EvolucionBimestreItemDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], EvolucionBimestreItemDto.prototype, "periodoId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "I Bimestre"
    }),
    _ts_metadata("design:type", String)
], EvolucionBimestreItemDto.prototype, "periodoNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 1
    }),
    _ts_metadata("design:type", Number)
], EvolucionBimestreItemDto.prototype, "numero", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 94.2,
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], EvolucionBimestreItemDto.prototype, "csp", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 97.1,
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], EvolucionBimestreItemDto.prototype, "isa", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 88.0,
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], EvolucionBimestreItemDto.prototype, "igm", void 0);
let ComparacionBimestreResponseDto = class ComparacionBimestreResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ComparacionBimestreResponseDto.prototype, "periodoId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ComparacionBimestreResponseDto.prototype, "periodoNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            ComparacionIndicadorItemDto
        ]
    }),
    _ts_metadata("design:type", Array)
], ComparacionBimestreResponseDto.prototype, "comparaciones", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            EvolucionBimestreItemDto
        ]
    }),
    _ts_metadata("design:type", Array)
], ComparacionBimestreResponseDto.prototype, "evolucionBimestres", void 0);

//# sourceMappingURL=comparacion-response.dto.js.map