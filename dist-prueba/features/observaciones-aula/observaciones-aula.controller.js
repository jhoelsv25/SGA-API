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
    get ObservacionesAulaController () {
        return ObservacionesAulaController;
    },
    get actorDe () {
        return _controllers.actorDe;
    }
});
const _common = require("@nestjs/common");
const _platformexpress = require("@nestjs/platform-express");
const _swagger = require("@nestjs/swagger");
const _constants = require("../../common/constants");
const _decorators = require("../../common/decorators");
const _reporteexcelbuilder = require("../../common/excel/reporte-excel.builder");
const _dto = require("./dto");
const _controllers = require("./controllers");
const _services = require("./services");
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
const XLSX = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
const LIMITE_DURO_SUBIDA_BYTES = 20 * 1024 * 1024;
let ObservacionesAulaController = class ObservacionesAulaController {
    // ---------------------------------------------------------------- rutas fijas (antes de :id)
    cronograma(query) {
        return this.programacion.cronograma(query.anioAcademicoId);
    }
    seguimientos() {
        return this.ejecucion.seguimientosPorRevisar();
    }
    matriz(query) {
        return this.reportes.matriz(query);
    }
    async matrizExcel(query, usuario, res) {
        const buffer = await this.reportes.matrizExcel(query, usuario.username);
        res.set({
            "Content-Type": XLSX,
            "Content-Disposition": `attachment; filename="${(0, _reporteexcelbuilder.nombreArchivoReporte)("observaciones-aula")}"`,
            "Content-Length": buffer.length
        });
        return new _common.StreamableFile(buffer);
    }
    resumenConsolidado(query, usuario) {
        return this.reportes.resumenParaConsolidado(query.docenteId, query.periodoId, (0, _controllers.actorDe)(usuario));
    }
    historial(docenteId, query, usuario) {
        return this.reportes.historialDocente(docenteId, (0, _controllers.actorDe)(usuario), query.anioAcademicoId);
    }
    cerrarCompromiso(compromisoId, dto, usuario) {
        return this.ejecucion.cerrarCompromiso(compromisoId, dto, (0, _controllers.actorDe)(usuario));
    }
    // ---------------------------------------------------------------- cronograma
    programar(dto, usuario) {
        return this.programacion.programar(dto, (0, _controllers.actorDe)(usuario));
    }
    listar(query) {
        return this.programacion.listar(query);
    }
    detalle(id, usuario) {
        return this.ejecucion.detalle(id, (0, _controllers.actorDe)(usuario));
    }
    reprogramar(id, dto, usuario) {
        return this.programacion.reprogramar(id, dto, (0, _controllers.actorDe)(usuario));
    }
    cancelar(id, dto, usuario) {
        return this.programacion.cancelar(id, dto, (0, _controllers.actorDe)(usuario));
    }
    reobservacion(id, dto, usuario) {
        return this.programacion.programarReobservacion(id, dto, (0, _controllers.actorDe)(usuario));
    }
    // ---------------------------------------------------------------- ficha de notas
    iniciar(id, dto, usuario) {
        return this.ejecucion.iniciar(id, dto, (0, _controllers.actorDe)(usuario));
    }
    registrarNota(id, dto, usuario) {
        return this.ejecucion.registrarNota(id, dto, (0, _controllers.actorDe)(usuario));
    }
    editarNota(id, notaId, dto, usuario) {
        return this.ejecucion.editarNota(id, notaId, dto, (0, _controllers.actorDe)(usuario));
    }
    cerrarNotas(id, dto, usuario) {
        return this.ejecucion.cerrarNotas(id, dto, (0, _controllers.actorDe)(usuario));
    }
    // ---------------------------------------------------------------- calificación
    ficha(id, usuario) {
        return this.ejecucion.fichaCalificacion(id, (0, _controllers.actorDe)(usuario));
    }
    calificar(id, desempeno, dto, usuario) {
        return this.ejecucion.calificar(id, desempeno, dto, (0, _controllers.actorDe)(usuario));
    }
    cerrarCalificacion(id, usuario) {
        return this.ejecucion.cerrarCalificacion(id, (0, _controllers.actorDe)(usuario));
    }
    corregirCalificacion(id, desempeno, dto, usuario) {
        return this.ejecucion.corregirCalificacion(id, desempeno, dto, (0, _controllers.actorDe)(usuario));
    }
    // ---------------------------------------------------------------- retroalimentación
    reunion(id, dto, usuario) {
        return this.ejecucion.registrarReunion(id, dto, (0, _controllers.actorDe)(usuario));
    }
    agregarCompromiso(id, dto, usuario) {
        return this.ejecucion.agregarCompromiso(id, dto, (0, _controllers.actorDe)(usuario));
    }
    corregirCompromiso(id, compromisoId, dto, usuario) {
        return this.ejecucion.corregirCompromiso(id, compromisoId, dto, (0, _controllers.actorDe)(usuario));
    }
    cerrarRetroalimentacion(id, dto, usuario) {
        return this.ejecucion.cerrarRetroalimentacion(id, dto, (0, _controllers.actorDe)(usuario));
    }
    async protocolo(id, usuario, res) {
        const buffer = await this.reportes.protocoloPdf(id, (0, _controllers.actorDe)(usuario));
        res.set({
            "Content-Type": "application/pdf",
            "Content-Disposition": `attachment; filename="protocolo-retroalimentacion-${id.slice(0, 8)}.pdf"`,
            "Content-Length": buffer.length
        });
        return new _common.StreamableFile(buffer);
    }
    subirArchivo(id, archivo, usuario) {
        return this.ejecucion.subirArchivoFirmado(id, archivo, (0, _controllers.actorDe)(usuario));
    }
    constructor(programacion, ejecucion, reportes){
        this.programacion = programacion;
        this.ejecucion = ejecucion;
        this.reportes = reportes;
    }
};
_ts_decorate([
    (0, _common.Get)("cronograma"),
    (0, _decorators.MenuAccess)(_constants.MENU_OBSERVACIONES_AULA),
    (0, _swagger.ApiOperation)({
        summary: "Cobertura por docente: realizadas, programadas y meta del año"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.AnioQueryDto === "undefined" ? Object : _dto.AnioQueryDto
    ]),
    _ts_metadata("design:returntype", void 0)
], ObservacionesAulaController.prototype, "cronograma", null);
_ts_decorate([
    (0, _common.Get)("seguimientos"),
    (0, _decorators.MenuAccess)(_constants.MENU_OBSERVACIONES_AULA),
    (0, _swagger.ApiOperation)({
        summary: "Seguimientos por revisar: compromisos pendientes cuya fecha llegó"
    }),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", void 0)
], ObservacionesAulaController.prototype, "seguimientos", null);
_ts_decorate([
    (0, _common.Get)("reporte/matriz"),
    (0, _decorators.MenuAccess)(_constants.MENU_OBSERVACIONES_AULA),
    (0, _swagger.ApiOperation)({
        summary: "Matriz docente por desempeño (último nivel vigente) y cobertura"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.MatrizQueryDto === "undefined" ? Object : _dto.MatrizQueryDto
    ]),
    _ts_metadata("design:returntype", void 0)
], ObservacionesAulaController.prototype, "matriz", null);
_ts_decorate([
    (0, _common.Get)("reporte/matriz/excel"),
    (0, _decorators.MenuAccess)(_constants.MENU_OBSERVACIONES_AULA),
    (0, _swagger.ApiOperation)({
        summary: "Exporta a Excel la matriz y la cobertura"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _common.Res)({
        passthrough: true
    })),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.MatrizQueryDto === "undefined" ? Object : _dto.MatrizQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], ObservacionesAulaController.prototype, "matrizExcel", null);
_ts_decorate([
    (0, _common.Get)("resumen-consolidado"),
    (0, _decorators.MenuAccess)(_constants.MENU_CONSOLIDADOS_DOCENTES, _constants.MENU_MI_SEGUIMIENTO),
    (0, _swagger.ApiOperation)({
        summary: "Resumen de solo lectura de la última observación del bimestre (RF-013)"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.ResumenConsolidadoQueryDto === "undefined" ? Object : _dto.ResumenConsolidadoQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], ObservacionesAulaController.prototype, "resumenConsolidado", null);
_ts_decorate([
    (0, _common.Get)("historial/:docenteId"),
    (0, _decorators.MenuAccess)(_constants.MENU_OBSERVACIONES_AULA),
    (0, _swagger.ApiOperation)({
        summary: "Historial del docente con la evolución de cada desempeño"
    }),
    _ts_param(0, (0, _common.Param)("docenteId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Query)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.AnioQueryDto === "undefined" ? Object : _dto.AnioQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], ObservacionesAulaController.prototype, "historial", null);
_ts_decorate([
    (0, _common.Patch)("compromisos/:compromisoId/cerrar"),
    (0, _decorators.MenuAccess)(_constants.MENU_OBSERVACIONES_AULA),
    (0, _swagger.ApiOperation)({
        summary: "Marcar un compromiso como cumplido o no cumplido"
    }),
    _ts_param(0, (0, _common.Param)("compromisoId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.CerrarCompromisoObsDto === "undefined" ? Object : _dto.CerrarCompromisoObsDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], ObservacionesAulaController.prototype, "cerrarCompromiso", null);
_ts_decorate([
    (0, _common.Post)(),
    (0, _decorators.MenuAccess)(_constants.MENU_OBSERVACIONES_AULA),
    (0, _swagger.ApiOperation)({
        summary: "Programar una observación (avisa al docente)"
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.ProgramarObservacionDto === "undefined" ? Object : _dto.ProgramarObservacionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], ObservacionesAulaController.prototype, "programar", null);
_ts_decorate([
    (0, _common.Get)(),
    (0, _decorators.MenuAccess)(_constants.MENU_OBSERVACIONES_AULA),
    (0, _swagger.ApiOperation)({
        summary: "Lista de observaciones (con «vencida» si siguen programadas tras su fecha)"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.FiltroObservacionesQueryDto === "undefined" ? Object : _dto.FiltroObservacionesQueryDto
    ]),
    _ts_metadata("design:returntype", void 0)
], ObservacionesAulaController.prototype, "listar", null);
_ts_decorate([
    (0, _common.Get)(":id"),
    (0, _decorators.MenuAccess)(_constants.MENU_OBSERVACIONES_AULA),
    (0, _swagger.ApiOperation)({
        summary: "Detalle completo con notas, calificación, compromisos e historial"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], ObservacionesAulaController.prototype, "detalle", null);
_ts_decorate([
    (0, _common.Patch)(":id/reprogramar"),
    (0, _decorators.MenuAccess)(_constants.MENU_OBSERVACIONES_AULA),
    (0, _swagger.ApiOperation)({
        summary: "Reprogramar con motivo"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.ReprogramarObservacionDto === "undefined" ? Object : _dto.ReprogramarObservacionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], ObservacionesAulaController.prototype, "reprogramar", null);
_ts_decorate([
    (0, _common.Patch)(":id/cancelar"),
    (0, _decorators.MenuAccess)(_constants.MENU_OBSERVACIONES_AULA),
    (0, _swagger.ApiOperation)({
        summary: "Cancelar con motivo (queda en el historial)"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.CancelarObservacionDto === "undefined" ? Object : _dto.CancelarObservacionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], ObservacionesAulaController.prototype, "cancelar", null);
_ts_decorate([
    (0, _common.Post)(":id/reobservacion"),
    (0, _decorators.MenuAccess)(_constants.MENU_OBSERVACIONES_AULA),
    (0, _swagger.ApiOperation)({
        summary: "Programar una reobservación enlazada a una retroalimentada"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.ReobservacionDto === "undefined" ? Object : _dto.ReobservacionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], ObservacionesAulaController.prototype, "reobservacion", null);
_ts_decorate([
    (0, _common.Post)(":id/iniciar"),
    (0, _decorators.MenuAccess)(_constants.MENU_OBSERVACIONES_AULA),
    (0, _swagger.ApiOperation)({
        summary: "Iniciar la observación y abrir la ficha de toma de notas"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.IniciarObservacionDto === "undefined" ? Object : _dto.IniciarObservacionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], ObservacionesAulaController.prototype, "iniciar", null);
_ts_decorate([
    (0, _common.Post)(":id/notas"),
    (0, _decorators.MenuAccess)(_constants.MENU_OBSERVACIONES_AULA),
    (0, _swagger.ApiOperation)({
        summary: "Registrar una conducta observable en un desempeño"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.RegistrarNotaDto === "undefined" ? Object : _dto.RegistrarNotaDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], ObservacionesAulaController.prototype, "registrarNota", null);
_ts_decorate([
    (0, _common.Patch)(":id/notas/:notaId"),
    (0, _decorators.MenuAccess)(_constants.MENU_OBSERVACIONES_AULA),
    (0, _swagger.ApiOperation)({
        summary: "Editar una nota mientras la toma de notas esté abierta"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Param)("notaId", _common.ParseUUIDPipe)),
    _ts_param(2, (0, _common.Body)()),
    _ts_param(3, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String,
        typeof _dto.EditarNotaDto === "undefined" ? Object : _dto.EditarNotaDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], ObservacionesAulaController.prototype, "editarNota", null);
_ts_decorate([
    (0, _common.Post)(":id/cerrar-notas"),
    (0, _decorators.MenuAccess)(_constants.MENU_OBSERVACIONES_AULA),
    (0, _swagger.ApiOperation)({
        summary: "Cerrar la toma de notas (409 si la duración es atípica y falta confirmar)"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.CerrarNotasDto === "undefined" ? Object : _dto.CerrarNotasDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], ObservacionesAulaController.prototype, "cerrarNotas", null);
_ts_decorate([
    (0, _common.Get)(":id/calificacion"),
    (0, _decorators.MenuAccess)(_constants.MENU_OBSERVACIONES_AULA),
    (0, _swagger.ApiOperation)({
        summary: "Ficha de calificación: notas y descripción de niveles por desempeño"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], ObservacionesAulaController.prototype, "ficha", null);
_ts_decorate([
    (0, _common.Put)(":id/calificaciones/:desempeno"),
    (0, _decorators.MenuAccess)(_constants.MENU_OBSERVACIONES_AULA),
    (0, _swagger.ApiOperation)({
        summary: "Guardar nivel y fundamento de un desempeño (borrador)"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Param)("desempeno", _common.ParseIntPipe)),
    _ts_param(2, (0, _common.Body)()),
    _ts_param(3, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Number,
        typeof _dto.CalificarDesempenoDto === "undefined" ? Object : _dto.CalificarDesempenoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], ObservacionesAulaController.prototype, "calificar", null);
_ts_decorate([
    (0, _common.Post)(":id/cerrar-calificacion"),
    (0, _decorators.MenuAccess)(_constants.MENU_OBSERVACIONES_AULA),
    (0, _swagger.ApiOperation)({
        summary: "Cerrar la calificación (exige los 5 desempeños)"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], ObservacionesAulaController.prototype, "cerrarCalificacion", null);
_ts_decorate([
    (0, _common.Patch)(":id/calificaciones/:desempeno/corregir"),
    (0, _decorators.MenuAccess)(_constants.MENU_OBSERVACIONES_AULA),
    (0, _swagger.ApiOperation)({
        summary: "Corregir una calificación cerrada (solo Director, con motivo)"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Param)("desempeno", _common.ParseIntPipe)),
    _ts_param(2, (0, _common.Body)()),
    _ts_param(3, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Number,
        typeof _dto.CorregirCalificacionDto === "undefined" ? Object : _dto.CorregirCalificacionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], ObservacionesAulaController.prototype, "corregirCalificacion", null);
_ts_decorate([
    (0, _common.Put)(":id/reunion"),
    (0, _decorators.MenuAccess)(_constants.MENU_OBSERVACIONES_AULA),
    (0, _swagger.ApiOperation)({
        summary: "Registrar la reunión de retroalimentación"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.RegistrarReunionDto === "undefined" ? Object : _dto.RegistrarReunionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], ObservacionesAulaController.prototype, "reunion", null);
_ts_decorate([
    (0, _common.Post)(":id/compromisos"),
    (0, _decorators.MenuAccess)(_constants.MENU_OBSERVACIONES_AULA),
    (0, _swagger.ApiOperation)({
        summary: "Agregar un compromiso de mejora"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.AgregarCompromisoDto === "undefined" ? Object : _dto.AgregarCompromisoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], ObservacionesAulaController.prototype, "agregarCompromiso", null);
_ts_decorate([
    (0, _common.Patch)(":id/compromisos/:compromisoId"),
    (0, _decorators.MenuAccess)(_constants.MENU_OBSERVACIONES_AULA),
    (0, _swagger.ApiOperation)({
        summary: "Corregir un compromiso (con motivo y versión si ya está retroalimentada)"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Param)("compromisoId", _common.ParseUUIDPipe)),
    _ts_param(2, (0, _common.Body)()),
    _ts_param(3, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String,
        typeof _dto.CorregirCompromisoDto === "undefined" ? Object : _dto.CorregirCompromisoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], ObservacionesAulaController.prototype, "corregirCompromiso", null);
_ts_decorate([
    (0, _common.Post)(":id/cerrar-retroalimentacion"),
    (0, _decorators.MenuAccess)(_constants.MENU_OBSERVACIONES_AULA),
    (0, _swagger.ApiOperation)({
        summary: "Cerrar la retroalimentación: el docente ya puede ver su observación"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.CerrarRetroalimentacionDto === "undefined" ? Object : _dto.CerrarRetroalimentacionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], ObservacionesAulaController.prototype, "cerrarRetroalimentacion", null);
_ts_decorate([
    (0, _common.Get)(":id/protocolo/pdf"),
    (0, _decorators.MenuAccess)(_constants.MENU_OBSERVACIONES_AULA),
    (0, _swagger.ApiOperation)({
        summary: "Protocolo de retroalimentación en PDF (queda en la bitácora)"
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
], ObservacionesAulaController.prototype, "protocolo", null);
_ts_decorate([
    (0, _common.Post)(":id/archivo-firmado"),
    (0, _decorators.MenuAccess)(_constants.MENU_OBSERVACIONES_AULA),
    (0, _common.UseInterceptors)((0, _platformexpress.FileInterceptor)("archivo", {
        limits: {
            fileSize: LIMITE_DURO_SUBIDA_BYTES
        }
    })),
    (0, _swagger.ApiConsumes)("multipart/form-data"),
    (0, _swagger.ApiOperation)({
        summary: "Subir el escaneo del protocolo firmado (PDF, PNG o JPG, hasta 5 MB)"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.UploadedFile)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", void 0)
], ObservacionesAulaController.prototype, "subirArchivo", null);
ObservacionesAulaController = _ts_decorate([
    (0, _swagger.ApiTags)("Observaciones de aula"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _common.Controller)("observaciones-aula"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _services.ObservacionesProgramacionService === "undefined" ? Object : _services.ObservacionesProgramacionService,
        typeof _services.ObservacionesEjecucionService === "undefined" ? Object : _services.ObservacionesEjecucionService,
        typeof _services.ObservacionesReporteService === "undefined" ? Object : _services.ObservacionesReporteService
    ])
], ObservacionesAulaController);

//# sourceMappingURL=observaciones-aula.controller.js.map