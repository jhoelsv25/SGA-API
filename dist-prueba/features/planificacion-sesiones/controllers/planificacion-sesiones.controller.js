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
    get PlanificacionSesionesController () {
        return PlanificacionSesionesController;
    },
    get actorDe () {
        return actorDe;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _throttler = require("@nestjs/throttler");
const _constants = require("../../../common/constants");
const _decorators = require("../../../common/decorators");
const _marcacionreglasutil = require("../../marcaciones/utils/marcacion-reglas.util");
const _dto = require("../dto");
const _planificacioniaservice = require("../services/planificacion-ia.service");
const _planificacionsesionesservice = require("../services/planificacion-sesiones.service");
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
function _ts_param(paramIndex, decorator) {
    return function(target, key) {
        decorator(target, key, paramIndex);
    };
}
function actorDe(usuario) {
    return {
        id: usuario.id,
        roleId: usuario.roleId,
        role: usuario.role,
        personaId: usuario.personaId
    };
}
let PlanificacionSesionesController = class PlanificacionSesionesController {
    estadoIa() {
        return this.iaService.estadoIa();
    }
    asistirIa(dto, usuario) {
        return this.iaService.generarBorrador(dto, actorDe(usuario));
    }
    semana(query, usuario) {
        return this.service.semana(actorDe(usuario), query.fecha ?? (0, _marcacionreglasutil.ahoraEnColegio)().fecha);
    }
    historial(query, usuario) {
        return this.service.historial(actorDe(usuario), query);
    }
    predeterminados(query, usuario) {
        return this.service.predeterminados(actorDe(usuario), query.horarioId);
    }
    estudiantes(query, usuario) {
        return this.service.estudiantes(actorDe(usuario), query.horarioId, query.secciones?.split(",").filter(Boolean) ?? []);
    }
    cabecera(query, usuario) {
        return this.service.cabecera(actorDe(usuario), query.fecha ?? (0, _marcacionreglasutil.ahoraEnColegio)().fecha);
    }
    obtener(id, usuario) {
        return this.service.obtener(id, actorDe(usuario));
    }
    guardar(dto, usuario) {
        return this.service.guardar(dto, actorDe(usuario));
    }
    marcarLista(id, usuario) {
        return this.service.marcarLista(id, actorDe(usuario));
    }
    copiar(id, dto, usuario) {
        return this.service.copiar(id, dto, actorDe(usuario));
    }
    documento(id, usuario) {
        return this.service.documento(id, actorDe(usuario));
    }
    async documentoPdf(id, usuario, res) {
        const pdf = await this.service.documentoPdf(id, actorDe(usuario));
        res.set({
            "Content-Type": "application/pdf",
            "Content-Disposition": `attachment; filename="sesion-${id}.pdf"`
        });
        return new _common.StreamableFile(pdf);
    }
    async documentoDocx(id, usuario, res) {
        const docx = await this.service.documentoDocx(id, actorDe(usuario));
        res.set({
            "Content-Type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            "Content-Disposition": `attachment; filename="sesion-${id}.docx"`
        });
        return new _common.StreamableFile(docx);
    }
    constructor(service, iaService){
        this.service = service;
        this.iaService = iaService;
    }
};
_ts_decorate([
    (0, _common.Get)("ia/estado"),
    (0, _swagger.ApiOperation)({
        summary: "Indica si el asistente de IA para sesiones está habilitado"
    }),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", void 0)
], PlanificacionSesionesController.prototype, "estadoIa", null);
_ts_decorate([
    (0, _common.Post)("asistir-ia"),
    (0, _throttler.Throttle)({
        long: {
            limit: 10,
            ttl: 60000
        }
    }),
    (0, _swagger.ApiOperation)({
        summary: "Generar borrador completo de sesión de aprendizaje CNEB asistido por IA"
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.AsistirPlanificacionIaDto === "undefined" ? Object : _dto.AsistirPlanificacionIaDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], PlanificacionSesionesController.prototype, "asistirIa", null);
_ts_decorate([
    (0, _common.Get)("semana"),
    (0, _swagger.ApiOperation)({
        summary: "Mis bloques de lunes a viernes con el estado de su planificación"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.SemanaQueryDto === "undefined" ? Object : _dto.SemanaQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], PlanificacionSesionesController.prototype, "semana", null);
_ts_decorate([
    (0, _common.Get)("historial"),
    (0, _swagger.ApiOperation)({
        summary: "Todas mis planificaciones, pasadas y futuras, en un rango de fechas"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.HistorialQueryDto === "undefined" ? Object : _dto.HistorialQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], PlanificacionSesionesController.prototype, "historial", null);
_ts_decorate([
    (0, _common.Get)("predeterminados"),
    (0, _swagger.ApiOperation)({
        summary: "Coordinador y acuerdos de mi última sesión, para proponerlos"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.PredeterminadosQueryDto === "undefined" ? Object : _dto.PredeterminadosQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], PlanificacionSesionesController.prototype, "predeterminados", null);
_ts_decorate([
    (0, _common.Get)("estudiantes"),
    (0, _swagger.ApiOperation)({
        summary: "Matriculados de las secciones de una sesión propia"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.EstudiantesQueryDto === "undefined" ? Object : _dto.EstudiantesQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], PlanificacionSesionesController.prototype, "estudiantes", null);
_ts_decorate([
    (0, _common.Get)("cabecera"),
    (0, _swagger.ApiOperation)({
        summary: "Datos del sistema para la cabecera de una sesión, antes de guardarla"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.SemanaQueryDto === "undefined" ? Object : _dto.SemanaQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], PlanificacionSesionesController.prototype, "cabecera", null);
_ts_decorate([
    (0, _common.Get)(":id"),
    (0, _swagger.ApiOperation)({
        summary: "Una planificación propia con sus competencias, momentos y comentarios"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], PlanificacionSesionesController.prototype, "obtener", null);
_ts_decorate([
    (0, _common.Put)(),
    (0, _swagger.ApiOperation)({
        summary: "Crear o actualizar la planificación de un bloque (queda en borrador)"
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.GuardarPlanificacionDto === "undefined" ? Object : _dto.GuardarPlanificacionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], PlanificacionSesionesController.prototype, "guardar", null);
_ts_decorate([
    (0, _common.Post)(":id/lista"),
    (0, _swagger.ApiOperation)({
        summary: "Marcarla lista (valida contenido y tiempos)"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], PlanificacionSesionesController.prototype, "marcarLista", null);
_ts_decorate([
    (0, _common.Post)(":id/copiar"),
    (0, _swagger.ApiOperation)({
        summary: "Copiar a otros bloques de la misma área (cualquier grado) o a otra fecha"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.CopiarPlanificacionDto === "undefined" ? Object : _dto.CopiarPlanificacionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], PlanificacionSesionesController.prototype, "copiar", null);
_ts_decorate([
    (0, _common.Get)(":id/documento"),
    (0, _swagger.ApiOperation)({
        summary: "Vista previa del documento con el modelo estándar"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], PlanificacionSesionesController.prototype, "documento", null);
_ts_decorate([
    (0, _common.Get)(":id/documento.pdf"),
    (0, _swagger.ApiOperation)({
        summary: "Descargar la sesión en PDF"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _common.Res)({
        passthrough: true
    })),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], PlanificacionSesionesController.prototype, "documentoPdf", null);
_ts_decorate([
    (0, _common.Get)(":id/documento.docx"),
    (0, _swagger.ApiOperation)({
        summary: "Descargar la sesión en Word (.docx) con el modelo del colegio"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _common.Res)({
        passthrough: true
    })),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], PlanificacionSesionesController.prototype, "documentoDocx", null);
PlanificacionSesionesController = _ts_decorate([
    (0, _swagger.ApiTags)("Planificación de sesiones"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _common.Controller)("planificacion-sesiones"),
    (0, _decorators.MenuAccess)(_constants.MENU_PLANIFICACION_SESIONES),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _planificacionsesionesservice.PlanificacionSesionesService === "undefined" ? Object : _planificacionsesionesservice.PlanificacionSesionesService,
        typeof _planificacioniaservice.PlanificacionIaService === "undefined" ? Object : _planificacioniaservice.PlanificacionIaService
    ])
], PlanificacionSesionesController);

//# sourceMappingURL=planificacion-sesiones.controller.js.map