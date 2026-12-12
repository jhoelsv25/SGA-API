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
    get AlertaMinutosDocenteDto () {
        return AlertaMinutosDocenteDto;
    },
    get ContadorPermisosDto () {
        return ContadorPermisosDto;
    },
    get DetalleSolicitudJustificacionDto () {
        return DetalleSolicitudJustificacionDto;
    },
    get FirmaSesionResponseDto () {
        return FirmaSesionResponseDto;
    },
    get JustificacionSesionDto () {
        return JustificacionSesionDto;
    },
    get MensajeSesionResponseDto () {
        return MensajeSesionResponseDto;
    },
    get MiJornadaHoyResponseDto () {
        return MiJornadaHoyResponseDto;
    },
    get MisSesionesResponseDto () {
        return MisSesionesResponseDto;
    },
    get MotivoJustificacionDto () {
        return MotivoJustificacionDto;
    },
    get PanelSesionesResponseDto () {
        return PanelSesionesResponseDto;
    },
    get PlanificacionSesionResumenDto () {
        return PlanificacionSesionResumenDto;
    },
    get ResolucionJustificacionDto () {
        return ResolucionJustificacionDto;
    },
    get SesionPanelDto () {
        return SesionPanelDto;
    },
    get SesionResponseDto () {
        return SesionResponseDto;
    },
    get SesionesKioskoResponseDto () {
        return SesionesKioskoResponseDto;
    },
    get SolicitudJustificacionDto () {
        return SolicitudJustificacionDto;
    },
    get SugerirTemaResponseDto () {
        return SugerirTemaResponseDto;
    },
    get TemaRecienteCursoDto () {
        return TemaRecienteCursoDto;
    },
    get TotalesSesionesDto () {
        return TotalesSesionesDto;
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
let JustificacionSesionDto = class JustificacionSesionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", typeof EstadoJustificacion === "undefined" ? Object : EstadoJustificacion)
], JustificacionSesionDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], JustificacionSesionDto.prototype, "motivo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true,
        description: "Código del catálogo de motivos"
    }),
    _ts_metadata("design:type", Object)
], JustificacionSesionDto.prototype, "motivoCodigo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], JustificacionSesionDto.prototype, "documentoUrl", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true,
        description: "Archivo adjunto (RF-011 V7)"
    }),
    _ts_metadata("design:type", Object)
], JustificacionSesionDto.prototype, "archivoUrl", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], JustificacionSesionDto.prototype, "comentario", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], JustificacionSesionDto.prototype, "solicitadaEn", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], JustificacionSesionDto.prototype, "revisadaEn", void 0);
let PlanificacionSesionResumenDto = class PlanificacionSesionResumenDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], PlanificacionSesionResumenDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: [
            "borrador",
            "lista",
            "ejecutada"
        ]
    }),
    _ts_metadata("design:type", String)
], PlanificacionSesionResumenDto.prototype, "estado", void 0);
let SesionResponseDto = class SesionResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], SesionResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], SesionResponseDto.prototype, "fecha", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "08:30"
    }),
    _ts_metadata("design:type", String)
], SesionResponseDto.prototype, "horaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "10:00"
    }),
    _ts_metadata("design:type", String)
], SesionResponseDto.prototype, "horaFin", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], SesionResponseDto.prototype, "cursoNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "5.° A"
    }),
    _ts_metadata("design:type", String)
], SesionResponseDto.prototype, "seccionNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], SesionResponseDto.prototype, "docenteId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], SesionResponseDto.prototype, "docenteNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true,
        description: "Titular si hubo reemplazo"
    }),
    _ts_metadata("design:type", Object)
], SesionResponseDto.prototype, "docenteTitularNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", typeof EstadoSesion === "undefined" ? Object : EstadoSesion)
], SesionResponseDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: PlanificacionSesionResumenDto,
        nullable: true,
        description: "RF-024: planificación de la sesión; null = «Sin planificación»"
    }),
    _ts_metadata("design:type", Object)
], SesionResponseDto.prototype, "planificacion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], SesionResponseDto.prototype, "tema", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], SesionResponseDto.prototype, "horaIngreso", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], SesionResponseDto.prototype, "horaSalida", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], SesionResponseDto.prototype, "minutosRetraso", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], SesionResponseDto.prototype, "minutosPerdidos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Boolean)
], SesionResponseDto.prototype, "salidaAutomatica", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], SesionResponseDto.prototype, "observaciones", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: JustificacionSesionDto,
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], SesionResponseDto.prototype, "justificacion", void 0);
let SesionPanelDto = class SesionPanelDto extends SesionResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Pasó la tolerancia sin firma de ingreso"
    }),
    _ts_metadata("design:type", Boolean)
], SesionPanelDto.prototype, "alerta", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true,
        description: "Alerta de salida: la sesión en curso está por terminar sin firma de salida"
    }),
    _ts_metadata("design:type", Object)
], SesionPanelDto.prototype, "alertaSalida", void 0);
let AlertaMinutosDocenteDto = class AlertaMinutosDocenteDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], AlertaMinutosDocenteDto.prototype, "docenteId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], AlertaMinutosDocenteDto.prototype, "docenteNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: [
            "dia",
            "semana"
        ]
    }),
    _ts_metadata("design:type", String)
], AlertaMinutosDocenteDto.prototype, "periodo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], AlertaMinutosDocenteDto.prototype, "minutos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], AlertaMinutosDocenteDto.prototype, "umbral", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "El docente Quispe acumula 60 minutos perdidos hoy (umbral: 45)."
    }),
    _ts_metadata("design:type", String)
], AlertaMinutosDocenteDto.prototype, "mensaje", void 0);
let PanelSesionesResponseDto = class PanelSesionesResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], PanelSesionesResponseDto.prototype, "fecha", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            SesionPanelDto
        ]
    }),
    _ts_metadata("design:type", Array)
], PanelSesionesResponseDto.prototype, "sesiones", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            AlertaMinutosDocenteDto
        ]
    }),
    _ts_metadata("design:type", Array)
], PanelSesionesResponseDto.prototype, "alertasMinutos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], PanelSesionesResponseDto.prototype, "totalAlertas", void 0);
let SesionesKioskoResponseDto = class SesionesKioskoResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], SesionesKioskoResponseDto.prototype, "docenteNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            SesionResponseDto
        ]
    }),
    _ts_metadata("design:type", Array)
], SesionesKioskoResponseDto.prototype, "sesiones", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], SesionesKioskoResponseDto.prototype, "destacadaId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    _ts_metadata("design:type", String)
], SesionesKioskoResponseDto.prototype, "mensaje", void 0);
let FirmaSesionResponseDto = class FirmaSesionResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], FirmaSesionResponseDto.prototype, "mensaje", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: SesionResponseDto
    }),
    _ts_metadata("design:type", typeof SesionResponseDto === "undefined" ? Object : SesionResponseDto)
], FirmaSesionResponseDto.prototype, "sesion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Indica si se creó un borrador en Aula Virtual al firmar ingreso"
    }),
    _ts_metadata("design:type", Boolean)
], FirmaSesionResponseDto.prototype, "aulaVirtualCreada", void 0);
let SugerirTemaResponseDto = class SugerirTemaResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            String
        ],
        example: [
            "Resolución de ecuaciones cuadráticas por factorización",
            "Fórmula general en ecuaciones de segundo grado"
        ]
    }),
    _ts_metadata("design:type", Array)
], SugerirTemaResponseDto.prototype, "sugerencias", void 0);
let TotalesSesionesDto = class TotalesSesionesDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], TotalesSesionesDto.prototype, "cumplidas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], TotalesSesionesDto.prototype, "parciales", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], TotalesSesionesDto.prototype, "noCumplidas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], TotalesSesionesDto.prototype, "justificadas", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], TotalesSesionesDto.prototype, "pendientes", void 0);
let MisSesionesResponseDto = class MisSesionesResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            SesionResponseDto
        ]
    }),
    _ts_metadata("design:type", Array)
], MisSesionesResponseDto.prototype, "sesiones", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: TotalesSesionesDto
    }),
    _ts_metadata("design:type", typeof TotalesSesionesDto === "undefined" ? Object : TotalesSesionesDto)
], MisSesionesResponseDto.prototype, "totales", void 0);
let MensajeSesionResponseDto = class MensajeSesionResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], MensajeSesionResponseDto.prototype, "mensaje", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: SesionResponseDto
    }),
    _ts_metadata("design:type", typeof SesionResponseDto === "undefined" ? Object : SesionResponseDto)
], MensajeSesionResponseDto.prototype, "sesion", void 0);
let SolicitudJustificacionDto = class SolicitudJustificacionDto extends SesionResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Días hábiles desde la solicitud"
    }),
    _ts_metadata("design:type", Number)
], SolicitudJustificacionDto.prototype, "antiguedadDias", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Supera el plazo configurable sin respuesta"
    }),
    _ts_metadata("design:type", Boolean)
], SolicitudJustificacionDto.prototype, "vencida", void 0);
let ContadorPermisosDto = class ContadorPermisosDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], ContadorPermisosDto.prototype, "usados", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], ContadorPermisosDto.prototype, "tope", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Lleva 2 de 3 días de permiso personal este año."
    }),
    _ts_metadata("design:type", String)
], ContadorPermisosDto.prototype, "mensaje", void 0);
let DetalleSolicitudJustificacionDto = class DetalleSolicitudJustificacionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: SolicitudJustificacionDto
    }),
    _ts_metadata("design:type", typeof SolicitudJustificacionDto === "undefined" ? Object : SolicitudJustificacionDto)
], DetalleSolicitudJustificacionDto.prototype, "solicitud", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: ContadorPermisosDto,
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], DetalleSolicitudJustificacionDto.prototype, "permisosPersonales", void 0);
let ResolucionJustificacionDto = class ResolucionJustificacionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ResolucionJustificacionDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ResolucionJustificacionDto.prototype, "sesionId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: [
            "aprobada",
            "rechazada"
        ]
    }),
    _ts_metadata("design:type", String)
], ResolucionJustificacionDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2028-05-10",
        description: "Hora de Lima"
    }),
    _ts_metadata("design:type", String)
], ResolucionJustificacionDto.prototype, "fechaResolucion", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "14:35",
        description: "Hora de Lima"
    }),
    _ts_metadata("design:type", String)
], ResolucionJustificacionDto.prototype, "horaResolucion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], ResolucionJustificacionDto.prototype, "resueltaPor", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], ResolucionJustificacionDto.prototype, "rol", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], ResolucionJustificacionDto.prototype, "motivo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], ResolucionJustificacionDto.prototype, "motivoCodigo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], ResolucionJustificacionDto.prototype, "comentario", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], ResolucionJustificacionDto.prototype, "documentoUrl", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], ResolucionJustificacionDto.prototype, "archivoUrl", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ResolucionJustificacionDto.prototype, "docenteNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ResolucionJustificacionDto.prototype, "fechaSesion", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ResolucionJustificacionDto.prototype, "horaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ResolucionJustificacionDto.prototype, "horaFin", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ResolucionJustificacionDto.prototype, "cursoNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], ResolucionJustificacionDto.prototype, "seccionNombre", void 0);
let MotivoJustificacionDto = class MotivoJustificacionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], MotivoJustificacionDto.prototype, "codigo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], MotivoJustificacionDto.prototype, "etiqueta", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Se puede elegir hoy (RF-026)"
    }),
    _ts_metadata("design:type", Boolean)
], MotivoJustificacionDto.prototype, "disponible", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Boolean)
], MotivoJustificacionDto.prototype, "requiereDocumento", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Boolean)
], MotivoJustificacionDto.prototype, "requiereObservacion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true,
        description: "Aviso de la norma para este motivo"
    }),
    _ts_metadata("design:type", Object)
], MotivoJustificacionDto.prototype, "aviso", void 0);
let TemaRecienteCursoDto = class TemaRecienteCursoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Matemática"
    }),
    _ts_metadata("design:type", String)
], TemaRecienteCursoDto.prototype, "cursoNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "5.° A"
    }),
    _ts_metadata("design:type", String)
], TemaRecienteCursoDto.prototype, "seccionNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            String
        ],
        example: [
            "Ecuaciones cuadráticas",
            "Factorización"
        ]
    }),
    _ts_metadata("design:type", Array)
], TemaRecienteCursoDto.prototype, "temas", void 0);
let MiJornadaHoyResponseDto = class MiJornadaHoyResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2026-11-12"
    }),
    _ts_metadata("design:type", String)
], MiJornadaHoyResponseDto.prototype, "fecha", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], MiJornadaHoyResponseDto.prototype, "docenteNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], MiJornadaHoyResponseDto.prototype, "destacadaId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 10
    }),
    _ts_metadata("design:type", Number)
], MiJornadaHoyResponseDto.prototype, "minutosAntes", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Boolean)
], MiJornadaHoyResponseDto.prototype, "firmaWebHabilitada", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            SesionResponseDto
        ]
    }),
    _ts_metadata("design:type", Array)
], MiJornadaHoyResponseDto.prototype, "sesiones", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            TemaRecienteCursoDto
        ]
    }),
    _ts_metadata("design:type", Array)
], MiJornadaHoyResponseDto.prototype, "temasRecientes", void 0);

//# sourceMappingURL=sesion-response.dto.js.map