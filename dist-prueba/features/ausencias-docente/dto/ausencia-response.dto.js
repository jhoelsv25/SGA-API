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
    get AusenciaFotoDto () {
        return AusenciaFotoDto;
    },
    get AusenciaHistorialItemDto () {
        return AusenciaHistorialItemDto;
    },
    get AusenciaResponseDto () {
        return AusenciaResponseDto;
    },
    get HistorialAusenciaResponseDto () {
        return HistorialAusenciaResponseDto;
    },
    get MensajeAusenciaResponseDto () {
        return MensajeAusenciaResponseDto;
    },
    get ResumenAusenciasSupervisorResponseDto () {
        return ResumenAusenciasSupervisorResponseDto;
    },
    get SesionResumenAusenciaDto () {
        return SesionResumenAusenciaDto;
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
let AusenciaFotoDto = class AusenciaFotoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "ev-1-uuid"
    }),
    _ts_metadata("design:type", String)
], AusenciaFotoDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "/uploads/ausencias/foto1.png"
    }),
    _ts_metadata("design:type", String)
], AusenciaFotoDto.prototype, "archivoUrl", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "2027-05-13T08:55:00.000Z",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], AusenciaFotoDto.prototype, "tomadaEn", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 1
    }),
    _ts_metadata("design:type", Number)
], AusenciaFotoDto.prototype, "orden", void 0);
let SesionResumenAusenciaDto = class SesionResumenAusenciaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "ses-mate-5a"
    }),
    _ts_metadata("design:type", String)
], SesionResumenAusenciaDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-05-13"
    }),
    _ts_metadata("design:type", String)
], SesionResumenAusenciaDto.prototype, "fecha", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "08:30"
    }),
    _ts_metadata("design:type", String)
], SesionResumenAusenciaDto.prototype, "horaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "10:00"
    }),
    _ts_metadata("design:type", String)
], SesionResumenAusenciaDto.prototype, "horaFin", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Matemática"
    }),
    _ts_metadata("design:type", String)
], SesionResumenAusenciaDto.prototype, "cursoNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "5.° A"
    }),
    _ts_metadata("design:type", String)
], SesionResumenAusenciaDto.prototype, "seccionNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "doc-quispe-uuid"
    }),
    _ts_metadata("design:type", String)
], SesionResumenAusenciaDto.prototype, "docenteId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Quispe, Juan"
    }),
    _ts_metadata("design:type", String)
], SesionResumenAusenciaDto.prototype, "docenteNombre", void 0);
let AusenciaResponseDto = class AusenciaResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "aus-1-uuid"
    }),
    _ts_metadata("design:type", String)
], AusenciaResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "aus-1-uuid"
    }),
    _ts_metadata("design:type", String)
], AusenciaResponseDto.prototype, "ausenciaRaizId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "ses-mate-5a"
    }),
    _ts_metadata("design:type", String)
], AusenciaResponseDto.prototype, "sesionClaseId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: ()=>SesionResumenAusenciaDto
    }),
    _ts_metadata("design:type", typeof SesionResumenAusenciaDto === "undefined" ? Object : SesionResumenAusenciaDto)
], AusenciaResponseDto.prototype, "sesion", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "08:50"
    }),
    _ts_metadata("design:type", String)
], AusenciaResponseDto.prototype, "horaDesde", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "09:10"
    }),
    _ts_metadata("design:type", String)
], AusenciaResponseDto.prototype, "horaHasta", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 20
    }),
    _ts_metadata("design:type", Number)
], AusenciaResponseDto.prototype, "minutos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "desayunando"
    }),
    _ts_metadata("design:type", typeof MotivoAusencia === "undefined" ? Object : MotivoAusencia)
], AusenciaResponseDto.prototype, "motivo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "En la cafetería",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], AusenciaResponseDto.prototype, "observacion", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 1
    }),
    _ts_metadata("design:type", Number)
], AusenciaResponseDto.prototype, "version", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: null,
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], AusenciaResponseDto.prototype, "motivoCambio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: true
    }),
    _ts_metadata("design:type", Boolean)
], AusenciaResponseDto.prototype, "vigente", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: false
    }),
    _ts_metadata("design:type", Boolean)
], AusenciaResponseDto.prototype, "anulada", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: null,
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], AusenciaResponseDto.prototype, "anuladaEn", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: null,
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], AusenciaResponseDto.prototype, "motivoAnulacion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: null,
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], AusenciaResponseDto.prototype, "descargo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: null,
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], AusenciaResponseDto.prototype, "descargoEn", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "2027-05-20T23:59:59.000Z",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], AusenciaResponseDto.prototype, "fechaLimiteDescargo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "20/05/2027",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], AusenciaResponseDto.prototype, "fechaLimiteDescargoFormateada", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: true
    }),
    _ts_metadata("design:type", Boolean)
], AusenciaResponseDto.prototype, "puedeDescargar", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: true
    }),
    _ts_metadata("design:type", Boolean)
], AusenciaResponseDto.prototype, "puedeCorregir", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: true
    }),
    _ts_metadata("design:type", Boolean)
], AusenciaResponseDto.prototype, "puedeAnular", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: ()=>[
                AusenciaFotoDto
            ]
    }),
    _ts_metadata("design:type", Array)
], AusenciaResponseDto.prototype, "fotos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: {
            id: "user-director-uuid",
            nombreCompleto: "Director Escolar"
        }
    }),
    _ts_metadata("design:type", Object)
], AusenciaResponseDto.prototype, "registradoPor", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-05-13T09:15:00.000Z"
    }),
    _ts_metadata("design:type", String)
], AusenciaResponseDto.prototype, "registradoEn", void 0);
let MensajeAusenciaResponseDto = class MensajeAusenciaResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Ausencia registrada: 20 minutos. Se notificó al docente."
    }),
    _ts_metadata("design:type", String)
], MensajeAusenciaResponseDto.prototype, "mensaje", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "aus-1-uuid"
    }),
    _ts_metadata("design:type", String)
], MensajeAusenciaResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: 20
    }),
    _ts_metadata("design:type", Number)
], MensajeAusenciaResponseDto.prototype, "minutos", void 0);
let AusenciaHistorialItemDto = class AusenciaHistorialItemDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 1
    }),
    _ts_metadata("design:type", Number)
], AusenciaHistorialItemDto.prototype, "version", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: true
    }),
    _ts_metadata("design:type", Boolean)
], AusenciaHistorialItemDto.prototype, "vigente", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "08:50"
    }),
    _ts_metadata("design:type", String)
], AusenciaHistorialItemDto.prototype, "horaDesde", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "09:10"
    }),
    _ts_metadata("design:type", String)
], AusenciaHistorialItemDto.prototype, "horaHasta", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 20
    }),
    _ts_metadata("design:type", Number)
], AusenciaHistorialItemDto.prototype, "minutos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "desayunando"
    }),
    _ts_metadata("design:type", String)
], AusenciaHistorialItemDto.prototype, "motivo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "En cafetería",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], AusenciaHistorialItemDto.prototype, "observacion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: null,
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], AusenciaHistorialItemDto.prototype, "motivoCambio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: {
            id: "user-director-uuid",
            nombreCompleto: "Director Escolar"
        }
    }),
    _ts_metadata("design:type", Object)
], AusenciaHistorialItemDto.prototype, "registradoPor", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-05-13T09:15:00.000Z"
    }),
    _ts_metadata("design:type", String)
], AusenciaHistorialItemDto.prototype, "registradoEn", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: ()=>[
                AusenciaFotoDto
            ]
    }),
    _ts_metadata("design:type", Array)
], AusenciaHistorialItemDto.prototype, "fotos", void 0);
let HistorialAusenciaResponseDto = class HistorialAusenciaResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "aus-1-uuid"
    }),
    _ts_metadata("design:type", String)
], HistorialAusenciaResponseDto.prototype, "ausenciaRaizId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: ()=>[
                AusenciaHistorialItemDto
            ]
    }),
    _ts_metadata("design:type", Array)
], HistorialAusenciaResponseDto.prototype, "versiones", void 0);
let ResumenAusenciasSupervisorResponseDto = class ResumenAusenciasSupervisorResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: ()=>[
                AusenciaResponseDto
            ]
    }),
    _ts_metadata("design:type", Array)
], ResumenAusenciasSupervisorResponseDto.prototype, "data", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 20,
        description: "Suma de minutos SOLO de las vigentes no anuladas"
    }),
    _ts_metadata("design:type", Number)
], ResumenAusenciasSupervisorResponseDto.prototype, "totalMinutos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 1
    }),
    _ts_metadata("design:type", Number)
], ResumenAusenciasSupervisorResponseDto.prototype, "totalAusencias", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 0
    }),
    _ts_metadata("design:type", Number)
], ResumenAusenciasSupervisorResponseDto.prototype, "totalAnuladas", void 0);

//# sourceMappingURL=ausencia-response.dto.js.map