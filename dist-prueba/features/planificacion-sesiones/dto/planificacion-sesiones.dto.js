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
    get ActivoCurricularDto () {
        return ActivoCurricularDto;
    },
    get ComentarioPlanificacionDto () {
        return ComentarioPlanificacionDto;
    },
    get CompetenciaPlanDto () {
        return CompetenciaPlanDto;
    },
    get CompetenciasQueryDto () {
        return CompetenciasQueryDto;
    },
    get ConceptoMapaDto () {
        return ConceptoMapaDto;
    },
    get CopiarPlanificacionDto () {
        return CopiarPlanificacionDto;
    },
    get CrearCompetenciaDto () {
        return CrearCompetenciaDto;
    },
    get CrearDesempenoDto () {
        return CrearDesempenoDto;
    },
    get DesempenoPlanDto () {
        return DesempenoPlanDto;
    },
    get DesempenosQueryDto () {
        return DesempenosQueryDto;
    },
    get DestinoCopiaDto () {
        return DestinoCopiaDto;
    },
    get EditarDesempenoDto () {
        return EditarDesempenoDto;
    },
    get EnfoquePlanDto () {
        return EnfoquePlanDto;
    },
    get EstudiantesQueryDto () {
        return EstudiantesQueryDto;
    },
    get GuardarPlanificacionDto () {
        return GuardarPlanificacionDto;
    },
    get HistorialQueryDto () {
        return HistorialQueryDto;
    },
    get HistorialSupervisionQueryDto () {
        return HistorialSupervisionQueryDto;
    },
    get MaterialesPlanDto () {
        return MaterialesPlanDto;
    },
    get MomentoPlanDto () {
        return MomentoPlanDto;
    },
    get NombreCapacidadDto () {
        return NombreCapacidadDto;
    },
    get NombreCurricularDto () {
        return NombreCurricularDto;
    },
    get PredeterminadosQueryDto () {
        return PredeterminadosQueryDto;
    },
    get SemanaQueryDto () {
        return SemanaQueryDto;
    },
    get SupervisionQueryDto () {
        return SupervisionQueryDto;
    },
    get TransversalPlanDto () {
        return TransversalPlanDto;
    },
    get VerificacionAulaDto () {
        return VerificacionAulaDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classtransformer = require("class-transformer");
const _classvalidator = require("class-validator");
const _constants = require("../constants");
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
const HORA = /^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/;
const MSG_FECHA = "La fecha debe tener el formato AAAA-MM-DD.";
const MSG_HORA = "La hora debe tener el formato HH:MM.";
let DesempenoPlanDto = class DesempenoPlanDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Desempeño del catálogo del que parte; vacío si es propio"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], DesempenoPlanDto.prototype, "desempenoId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Desempeño precisado (texto que el docente redacta para su sesión)"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MinLength)(1),
    (0, _classvalidator.MaxLength)(2000),
    _ts_metadata("design:type", String)
], DesempenoPlanDto.prototype, "texto", void 0);
let CompetenciaPlanDto = class CompetenciaPlanDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], CompetenciaPlanDto.prototype, "competenciaId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            String
        ]
    }),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ArrayMaxSize)(20),
    (0, _classvalidator.IsString)({
        each: true
    }),
    _ts_metadata("design:type", Array)
], CompetenciaPlanDto.prototype, "capacidades", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            DesempenoPlanDto
        ]
    }),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ArrayMaxSize)(20),
    (0, _classvalidator.ValidateNested)({
        each: true
    }),
    (0, _classtransformer.Type)(()=>DesempenoPlanDto),
    _ts_metadata("design:type", Array)
], CompetenciaPlanDto.prototype, "desempenos", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(1000),
    _ts_metadata("design:type", String)
], CompetenciaPlanDto.prototype, "campoTematico", void 0);
let TransversalPlanDto = class TransversalPlanDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], TransversalPlanDto.prototype, "competenciaId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            String
        ]
    }),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.IsString)({
        each: true
    }),
    _ts_metadata("design:type", Array)
], TransversalPlanDto.prototype, "capacidades", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(2000),
    _ts_metadata("design:type", String)
], TransversalPlanDto.prototype, "desempeno", void 0);
let EnfoquePlanDto = class EnfoquePlanDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], EnfoquePlanDto.prototype, "enfoqueId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            String
        ]
    }),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.IsString)({
        each: true
    }),
    _ts_metadata("design:type", Array)
], EnfoquePlanDto.prototype, "valores", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            String
        ]
    }),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.IsString)({
        each: true
    }),
    _ts_metadata("design:type", Array)
], EnfoquePlanDto.prototype, "acciones", void 0);
let MaterialesPlanDto = class MaterialesPlanDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: [
            String
        ]
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.IsString)({
        each: true
    }),
    _ts_metadata("design:type", Array)
], MaterialesPlanDto.prototype, "impresos", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: [
            String
        ]
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.IsString)({
        each: true
    }),
    _ts_metadata("design:type", Array)
], MaterialesPlanDto.prototype, "manipulativos", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: [
            String
        ]
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.IsString)({
        each: true
    }),
    _ts_metadata("design:type", Array)
], MaterialesPlanDto.prototype, "digitales", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: [
            String
        ],
        description: "Materiales y recursos del MINEDU"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ArrayMaxSize)(30),
    (0, _classvalidator.IsString)({
        each: true
    }),
    _ts_metadata("design:type", Array)
], MaterialesPlanDto.prototype, "recursos", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: [
            String
        ],
        description: "Espacios de interacción con sabios, familias y comunidad"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ArrayMaxSize)(30),
    (0, _classvalidator.IsString)({
        each: true
    }),
    _ts_metadata("design:type", Array)
], MaterialesPlanDto.prototype, "comunidad", void 0);
let ConceptoMapaDto = class ConceptoMapaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", String)
], ConceptoMapaDto.prototype, "concepto", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], ConceptoMapaDto.prototype, "definicion", void 0);
let MomentoPlanDto = class MomentoPlanDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: _constants.MOMENTOS
    }),
    (0, _classvalidator.IsIn)(_constants.MOMENTOS),
    _ts_metadata("design:type", typeof Momento === "undefined" ? Object : Momento)
], MomentoPlanDto.prototype, "momento", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(8000),
    _ts_metadata("design:type", String)
], MomentoPlanDto.prototype, "actividades", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: 15
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.Min)(0),
    (0, _classvalidator.Max)(600),
    _ts_metadata("design:type", Number)
], MomentoPlanDto.prototype, "minutos", void 0);
let GuardarPlanificacionDto = class GuardarPlanificacionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Bloque del horario del docente que se planifica"
    }),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], GuardarPlanificacionDto.prototype, "horarioId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-03-18"
    }),
    (0, _classvalidator.Matches)(FECHA, {
        message: MSG_FECHA
    }),
    _ts_metadata("design:type", String)
], GuardarPlanificacionDto.prototype, "fecha", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.Min)(1),
    (0, _classvalidator.Max)(200),
    _ts_metadata("design:type", Number)
], GuardarPlanificacionDto.prototype, "numero", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "U7"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(50),
    _ts_metadata("design:type", String)
], GuardarPlanificacionDto.prototype, "unidad", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MinLength)(1),
    (0, _classvalidator.MaxLength)(250),
    _ts_metadata("design:type", String)
], GuardarPlanificacionDto.prototype, "titulo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(2000),
    _ts_metadata("design:type", String)
], GuardarPlanificacionDto.prototype, "proposito", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(4000),
    _ts_metadata("design:type", String)
], GuardarPlanificacionDto.prototype, "evidencia", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: [
            String
        ]
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ArrayMaxSize)(20),
    (0, _classvalidator.IsString)({
        each: true
    }),
    _ts_metadata("design:type", Array)
], GuardarPlanificacionDto.prototype, "criterios", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: [
            String
        ],
        description: "Descripción de cada indicador de la lista de cotejo, en el orden de `criterios`"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ArrayMaxSize)(20),
    (0, _classvalidator.IsString)({
        each: true
    }),
    (0, _classvalidator.MaxLength)(500, {
        each: true
    }),
    _ts_metadata("design:type", Array)
], GuardarPlanificacionDto.prototype, "criteriosDescripcion", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Finalidad de la lista de cotejo"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(1000),
    _ts_metadata("design:type", String)
], GuardarPlanificacionDto.prototype, "finalidad", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Código de `catalogo_sesion_opciones` (tipo instrumento_evaluacion)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(60),
    _ts_metadata("design:type", String)
], GuardarPlanificacionDto.prototype, "instrumentoCodigo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: [
            CompetenciaPlanDto
        ]
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ArrayMaxSize)(6),
    (0, _classvalidator.ValidateNested)({
        each: true
    }),
    (0, _classtransformer.Type)(()=>CompetenciaPlanDto),
    _ts_metadata("design:type", Array)
], GuardarPlanificacionDto.prototype, "competencias", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: [
            TransversalPlanDto
        ]
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ValidateNested)({
        each: true
    }),
    (0, _classtransformer.Type)(()=>TransversalPlanDto),
    _ts_metadata("design:type", Array)
], GuardarPlanificacionDto.prototype, "competenciasTransversales", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: [
            EnfoquePlanDto
        ]
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ValidateNested)({
        each: true
    }),
    (0, _classtransformer.Type)(()=>EnfoquePlanDto),
    _ts_metadata("design:type", Array)
], GuardarPlanificacionDto.prototype, "enfoques", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: MaterialesPlanDto
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.ValidateNested)(),
    (0, _classtransformer.Type)(()=>MaterialesPlanDto),
    _ts_metadata("design:type", typeof MaterialesPlanDto === "undefined" ? Object : MaterialesPlanDto)
], GuardarPlanificacionDto.prototype, "materiales", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: [
            String
        ]
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ArrayMaxSize)(30),
    (0, _classvalidator.IsString)({
        each: true
    }),
    _ts_metadata("design:type", Array)
], GuardarPlanificacionDto.prototype, "referencias", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Producto de la sesión"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(2000),
    _ts_metadata("design:type", String)
], GuardarPlanificacionDto.prototype, "producto", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Coordinador(a) que firma el documento"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(150),
    _ts_metadata("design:type", String)
], GuardarPlanificacionDto.prototype, "coordinador", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: [
            String
        ],
        description: "Acuerdos de convivencia"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ArrayMaxSize)(20),
    (0, _classvalidator.IsString)({
        each: true
    }),
    (0, _classvalidator.MaxLength)(300, {
        each: true
    }),
    _ts_metadata("design:type", Array)
], GuardarPlanificacionDto.prototype, "acuerdos", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: [
            ConceptoMapaDto
        ],
        description: "Mapa visual del desarrollo"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ArrayMaxSize)(6),
    (0, _classvalidator.ValidateNested)({
        each: true
    }),
    (0, _classtransformer.Type)(()=>ConceptoMapaDto),
    _ts_metadata("design:type", Array)
], GuardarPlanificacionDto.prototype, "mapaVisual", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Título del mapa visual; vacío usa «Conceptos clave»"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(150),
    _ts_metadata("design:type", String)
], GuardarPlanificacionDto.prototype, "mapaVisualTitulo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Si el editor guarda solo esta sesión; por defecto, sí"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], GuardarPlanificacionDto.prototype, "autoguardado", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: [
            String
        ],
        description: "Otras secciones del mismo curso y grado que usan esta sesión"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ArrayMaxSize)(20),
    (0, _classvalidator.IsUUID)("all", {
        each: true
    }),
    _ts_metadata("design:type", Array)
], GuardarPlanificacionDto.prototype, "seccionesAdicionales", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: [
            MomentoPlanDto
        ]
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ArrayMaxSize)(3),
    (0, _classvalidator.ValidateNested)({
        each: true
    }),
    (0, _classtransformer.Type)(()=>MomentoPlanDto),
    _ts_metadata("design:type", Array)
], GuardarPlanificacionDto.prototype, "momentos", void 0);
let DestinoCopiaDto = class DestinoCopiaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], DestinoCopiaDto.prototype, "horarioId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-03-25"
    }),
    (0, _classvalidator.Matches)(FECHA, {
        message: MSG_FECHA
    }),
    _ts_metadata("design:type", String)
], DestinoCopiaDto.prototype, "fecha", void 0);
let CopiarPlanificacionDto = class CopiarPlanificacionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            DestinoCopiaDto
        ]
    }),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ArrayMaxSize)(30),
    (0, _classvalidator.ValidateNested)({
        each: true
    }),
    (0, _classtransformer.Type)(()=>DestinoCopiaDto),
    _ts_metadata("design:type", Array)
], CopiarPlanificacionDto.prototype, "destinos", void 0);
let PredeterminadosQueryDto = class PredeterminadosQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Bloque que se planifica, para proponer el número"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("all"),
    _ts_metadata("design:type", String)
], PredeterminadosQueryDto.prototype, "horarioId", void 0);
let EstudiantesQueryDto = class EstudiantesQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Bloque de la sesión"
    }),
    (0, _classvalidator.IsUUID)("all"),
    _ts_metadata("design:type", String)
], EstudiantesQueryDto.prototype, "horarioId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Otras secciones, separadas por comas"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(/^[0-9a-f-]{36}(,[0-9a-f-]{36}){0,19}$/i, {
        message: "Secciones no válidas"
    }),
    _ts_metadata("design:type", String)
], EstudiantesQueryDto.prototype, "secciones", void 0);
let SemanaQueryDto = class SemanaQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "2027-03-15",
        description: "Cualquier fecha de la semana; por defecto, hoy"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(FECHA, {
        message: MSG_FECHA
    }),
    _ts_metadata("design:type", String)
], SemanaQueryDto.prototype, "fecha", void 0);
let ComentarioPlanificacionDto = class ComentarioPlanificacionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MinLength)(1),
    (0, _classvalidator.MaxLength)(2000),
    _ts_metadata("design:type", String)
], ComentarioPlanificacionDto.prototype, "texto", void 0);
let VerificacionAulaDto = class VerificacionAulaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "true = estuvo en el aula; false = no estuvo"
    }),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], VerificacionAulaDto.prototype, "enAula", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "08:10"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(HORA, {
        message: MSG_HORA
    }),
    _ts_metadata("design:type", String)
], VerificacionAulaDto.prototype, "horaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "09:00"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(HORA, {
        message: MSG_HORA
    }),
    _ts_metadata("design:type", String)
], VerificacionAulaDto.prototype, "horaFin", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], VerificacionAulaDto.prototype, "observacion", void 0);
let SupervisionQueryDto = class SupervisionQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "2027-03-18"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(FECHA, {
        message: MSG_FECHA
    }),
    _ts_metadata("design:type", String)
], SupervisionQueryDto.prototype, "fecha", void 0);
let CrearDesempenoDto = class CrearDesempenoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], CrearDesempenoDto.prototype, "competenciaId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        minimum: 1,
        maximum: 5
    }),
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.Min)(1),
    (0, _classvalidator.Max)(5),
    _ts_metadata("design:type", Number)
], CrearDesempenoDto.prototype, "grado", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MinLength)(1),
    (0, _classvalidator.MaxLength)(2000),
    _ts_metadata("design:type", String)
], CrearDesempenoDto.prototype, "texto", void 0);
let EditarDesempenoDto = class EditarDesempenoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MinLength)(1),
    (0, _classvalidator.MaxLength)(2000),
    _ts_metadata("design:type", String)
], EditarDesempenoDto.prototype, "texto", void 0);
let DesempenosQueryDto = class DesempenosQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        minimum: 1,
        maximum: 5
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Type)(()=>Number),
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.Min)(1),
    (0, _classvalidator.Max)(5),
    _ts_metadata("design:type", Number)
], DesempenosQueryDto.prototype, "grado", void 0);
let CompetenciasQueryDto = class CompetenciasQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Código del área (p. ej. educacion_fisica)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(30),
    _ts_metadata("design:type", String)
], CompetenciasQueryDto.prototype, "area", void 0);
let HistorialQueryDto = class HistorialQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "2026-09-01",
        description: "Por defecto, 60 días atrás"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(FECHA, {
        message: MSG_FECHA
    }),
    _ts_metadata("design:type", String)
], HistorialQueryDto.prototype, "desde", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "2026-12-19",
        description: "Por defecto, 30 días adelante"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.Matches)(FECHA, {
        message: MSG_FECHA
    }),
    _ts_metadata("design:type", String)
], HistorialQueryDto.prototype, "hasta", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        enum: _constants.ESTADOS_PLANIFICACION
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)(_constants.ESTADOS_PLANIFICACION),
    _ts_metadata("design:type", typeof EstadoPlanificacion === "undefined" ? Object : EstadoPlanificacion)
], HistorialQueryDto.prototype, "estado", void 0);
let HistorialSupervisionQueryDto = class HistorialSupervisionQueryDto extends HistorialQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Solo las planificaciones de este docente"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], HistorialSupervisionQueryDto.prototype, "docenteId", void 0);
let NombreCurricularDto = class NombreCurricularDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        maxLength: 150
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.Matches)(/\S/, {
        message: "Escriba el nombre."
    }),
    (0, _classvalidator.MaxLength)(150),
    _ts_metadata("design:type", String)
], NombreCurricularDto.prototype, "nombre", void 0);
let NombreCapacidadDto = class NombreCapacidadDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        maxLength: 500
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.Matches)(/\S/, {
        message: "Escriba el nombre."
    }),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], NombreCapacidadDto.prototype, "nombre", void 0);
let CrearCompetenciaDto = class CrearCompetenciaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        maxLength: 500
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.Matches)(/\S/, {
        message: "Escriba el nombre."
    }),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], CrearCompetenciaDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Código del área; vacío si es transversal"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(60),
    _ts_metadata("design:type", String)
], CrearCompetenciaDto.prototype, "areaCodigo", void 0);
let ActivoCurricularDto = class ActivoCurricularDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], ActivoCurricularDto.prototype, "activo", void 0);

//# sourceMappingURL=planificacion-sesiones.dto.js.map