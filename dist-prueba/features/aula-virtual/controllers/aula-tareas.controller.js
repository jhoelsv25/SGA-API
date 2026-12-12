"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AulaTareasController", {
    enumerable: true,
    get: function() {
        return AulaTareasController;
    }
});
const _common = require("@nestjs/common");
const _platformexpress = require("@nestjs/platform-express");
const _swagger = require("@nestjs/swagger");
const _aniolectivo = require("../../../common/anio-lectivo");
const _decorators = require("../../../common/decorators");
const _reporteexcelbuilder = require("../../../common/excel/reporte-excel.builder");
const _institucionservice = require("../../institucion/institucion.service");
const _constants = require("../constants");
const _dto = require("../dto");
const _services = require("../services");
const _bimestreabiertoguard = require("../../cierre-bimestre/bimestre-abierto.guard");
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
const OPCIONES_SUBIDA = {
    limits: {
        fileSize: _constants.LIMITE_DURO_SUBIDA_BYTES
    }
};
let AulaTareasController = class AulaTareasController {
    estadoIa() {
        return this.tareasIaSvc.estadoIa();
    }
    async asistirTareaIa(cursoSeccionId, dto, usuario, clientInfo) {
        return this.tareasIaSvc.asistirTarea(usuario, cursoSeccionId, dto, clientInfo.ip);
    }
    async listarTareas(cursoSeccionId, query, usuario) {
        return this.tareasSvc.listarTareas(usuario, cursoSeccionId, {
            periodoId: query.periodoId,
            estudianteId: query.estudianteId
        });
    }
    async subirAdjuntoTarea(cursoSeccionId, archivo, usuario) {
        return this.tareasSvc.subirAdjuntoTarea(usuario, cursoSeccionId, archivo);
    }
    async crearTarea(cursoSeccionId, dto, usuario) {
        return this.tareasSvc.crearTarea(usuario, cursoSeccionId, dto);
    }
    async obtenerDetalleTarea(id, estudianteId, usuario) {
        return this.tareasSvc.obtenerDetalleTarea(usuario, id, estudianteId);
    }
    async actualizarTarea(id, dto, usuario) {
        return this.tareasSvc.actualizarTarea(usuario, id, dto);
    }
    async publicarTarea(id, usuario) {
        return this.tareasSvc.publicarTarea(usuario, id);
    }
    async cerrarTarea(id, dto, usuario) {
        return this.tareasSvc.cerrarTarea(usuario, id, dto);
    }
    async eliminarTarea(id, usuario) {
        return this.tareasSvc.eliminarTarea(usuario, id);
    }
    async iniciarIntentoExamen(id, usuario) {
        return this.entregasSvc.iniciarIntentoExamen(usuario, id);
    }
    async guardarProgresoIntento(id, dto, usuario) {
        return this.entregasSvc.guardarProgresoIntento(usuario, id, dto.respuestas);
    }
    async entregarTarea(id, dto, archivo, usuario) {
        return this.entregasSvc.entregarTarea(usuario, id, dto, archivo);
    }
    async listarEntregasDeTarea(id, usuario) {
        return this.entregasSvc.listarEntregasDeTarea(usuario, id);
    }
    async calificarEntrega(entregaId, dto, usuario) {
        return this.entregasSvc.calificarEntrega(usuario, entregaId, dto);
    }
    async calificarDirecto(id, dto, usuario) {
        return this.entregasSvc.calificarDirecto(usuario, id, dto);
    }
    async obtenerLibroNotas(cursoSeccionId, query, usuario) {
        return this.calificacionesSvc.obtenerLibroNotas(usuario, cursoSeccionId, query.periodoId);
    }
    async exportarExcelLibroNotas(cursoSeccionId, query, usuario, res) {
        const institucion = await this.institucionService.get().catch(()=>null);
        const buffer = await this.calificacionesSvc.exportarExcelLibroNotas(usuario, cursoSeccionId, query.periodoId, {
            institucion: institucion?.nombre ?? "SGA Colegio",
            generadoPor: usuario.username
        });
        res.set({
            "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            "Content-Disposition": `attachment; filename="${(0, _reporteexcelbuilder.nombreArchivoReporte)("libro-notas")}"`,
            "Content-Length": buffer.length
        });
        return new _common.StreamableFile(buffer);
    }
    async listarMisHijos(usuario) {
        return this.calificacionesSvc.listarHijosDelApoderado(usuario);
    }
    async obtenerMisNotas(query, usuario) {
        return this.calificacionesSvc.obtenerNotasEstudiante(usuario, usuario.personaId, query.periodoId);
    }
    async obtenerNotasEstudiante(estudianteId, query, usuario) {
        return this.calificacionesSvc.obtenerNotasEstudiante(usuario, estudianteId, query.periodoId);
    }
    constructor(tareasSvc, tareasIaSvc, entregasSvc, calificacionesSvc, institucionService){
        this.tareasSvc = tareasSvc;
        this.tareasIaSvc = tareasIaSvc;
        this.entregasSvc = entregasSvc;
        this.calificacionesSvc = calificacionesSvc;
        this.institucionService = institucionService;
    }
};
_ts_decorate([
    (0, _common.Get)("tareas/ia/estado"),
    (0, _swagger.ApiOperation)({
        summary: "Indica si el asistente de IA está disponible para tareas y evaluaciones"
    }),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", typeof EstadoIaTareasResponse === "undefined" ? Object : EstadoIaTareasResponse)
], AulaTareasController.prototype, "estadoIa", null);
_ts_decorate([
    (0, _common.Post)("cursos/:cursoSeccionId/tareas/asistir-ia"),
    (0, _swagger.ApiOperation)({
        summary: "Generar propuesta de tarea o banco de preguntas con IA (docente)"
    }),
    (0, _swagger.ApiParam)({
        name: "cursoSeccionId",
        description: "UUID del curso de la sección"
    }),
    _ts_param(0, (0, _common.Param)("cursoSeccionId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.AsistirTareaIaDto === "undefined" ? Object : _dto.AsistirTareaIaDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaTareasController.prototype, "asistirTareaIa", null);
_ts_decorate([
    (0, _common.Get)("cursos/:cursoSeccionId/tareas"),
    (0, _swagger.ApiOperation)({
        summary: "Listar tareas y evaluaciones del curso"
    }),
    (0, _swagger.ApiParam)({
        name: "cursoSeccionId",
        description: "UUID del curso de la sección"
    }),
    _ts_param(0, (0, _common.Param)("cursoSeccionId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Query)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.ListarTareasQueryDto === "undefined" ? Object : _dto.ListarTareasQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaTareasController.prototype, "listarTareas", null);
_ts_decorate([
    (0, _common.Post)("cursos/:cursoSeccionId/tareas/adjuntos"),
    (0, _common.UseInterceptors)((0, _platformexpress.FileInterceptor)("archivo", OPCIONES_SUBIDA)),
    (0, _swagger.ApiConsumes)("multipart/form-data"),
    (0, _swagger.ApiOperation)({
        summary: "Subir archivo adjunto de instrucciones para una tarea (docente)"
    }),
    (0, _swagger.ApiParam)({
        name: "cursoSeccionId",
        description: "UUID del curso de la sección"
    }),
    _ts_param(0, (0, _common.Param)("cursoSeccionId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.UploadedFile)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaTareasController.prototype, "subirAdjuntoTarea", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "periodo",
        body: "periodoId"
    }, {
        entidad: "unidad",
        body: "unidadId"
    }),
    (0, _common.Post)("cursos/:cursoSeccionId/tareas"),
    (0, _swagger.ApiOperation)({
        summary: "Crear una tarea o examen (docente)"
    }),
    (0, _swagger.ApiParam)({
        name: "cursoSeccionId",
        description: "UUID del curso de la sección"
    }),
    _ts_param(0, (0, _common.Param)("cursoSeccionId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.CrearTareaDto === "undefined" ? Object : _dto.CrearTareaDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaTareasController.prototype, "crearTarea", null);
_ts_decorate([
    (0, _common.Get)("tareas/:id"),
    (0, _swagger.ApiOperation)({
        summary: "Obtener detalle de una tarea o evaluación"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID de la tarea"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Query)("estudianteId")),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaTareasController.prototype, "obtenerDetalleTarea", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "tarea",
        param: "id"
    }, {
        entidad: "unidad",
        body: "unidadId"
    }),
    (0, _common.Patch)("tareas/:id"),
    (0, _swagger.ApiOperation)({
        summary: "Actualizar una tarea o examen borrador (docente)"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID de la tarea"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.ActualizarTareaDto === "undefined" ? Object : _dto.ActualizarTareaDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaTareasController.prototype, "actualizarTarea", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "tarea",
        param: "id"
    }),
    (0, _common.Post)("tareas/:id/publicar"),
    (0, _swagger.ApiOperation)({
        summary: "Publicar una tarea o evaluación para que sea visible (docente)"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID de la tarea"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaTareasController.prototype, "publicarTarea", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "tarea",
        param: "id"
    }),
    (0, _common.Post)("tareas/:id/cerrar"),
    (0, _swagger.ApiOperation)({
        summary: "Cerrar manualmente una tarea o evaluación (docente)"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID de la tarea"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        Object,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaTareasController.prototype, "cerrarTarea", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "tarea",
        param: "id"
    }),
    (0, _common.Delete)("tareas/:id"),
    (0, _swagger.ApiOperation)({
        summary: "Eliminar una tarea o examen en borrador (docente)"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID de la tarea"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaTareasController.prototype, "eliminarTarea", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "tarea",
        param: "id"
    }),
    (0, _common.Post)("tareas/:id/iniciar-intento"),
    (0, _swagger.ApiOperation)({
        summary: "Iniciar un intento de cuestionario o examen con temporizador (estudiante)"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID de la tarea"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaTareasController.prototype, "iniciarIntentoExamen", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "tarea",
        param: "id"
    }),
    (0, _common.Post)("tareas/:id/progreso"),
    (0, _swagger.ApiOperation)({
        summary: "Guardar progreso temporal del intento en curso (estudiante)"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID de la tarea"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.ProgresoIntentoDto === "undefined" ? Object : _dto.ProgresoIntentoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaTareasController.prototype, "guardarProgresoIntento", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "tarea",
        param: "id"
    }),
    (0, _common.Post)("tareas/:id/entregar"),
    (0, _common.UseInterceptors)((0, _platformexpress.FileInterceptor)("archivo", OPCIONES_SUBIDA)),
    (0, _swagger.ApiConsumes)("multipart/form-data", "application/json"),
    (0, _swagger.ApiOperation)({
        summary: "Entregar tarea o finalizar examen (estudiante)"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID de la tarea"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _common.UploadedFile)()),
    _ts_param(3, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.CrearEntregaDto === "undefined" ? Object : _dto.CrearEntregaDto,
        Object,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaTareasController.prototype, "entregarTarea", null);
_ts_decorate([
    (0, _common.Get)("tareas/:id/entregas"),
    (0, _swagger.ApiOperation)({
        summary: "Listar entregas de una tarea (docente)"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID de la tarea"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaTareasController.prototype, "listarEntregasDeTarea", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "entrega",
        param: "entregaId"
    }),
    (0, _common.Patch)("entregas/:entregaId/calificar"),
    (0, _swagger.ApiOperation)({
        summary: "Calificar o retroalimentar una entrega (docente)"
    }),
    (0, _swagger.ApiParam)({
        name: "entregaId",
        description: "UUID de la entrega"
    }),
    _ts_param(0, (0, _common.Param)("entregaId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.CalificarEntregaDto === "undefined" ? Object : _dto.CalificarEntregaDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaTareasController.prototype, "calificarEntrega", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "tarea",
        param: "id"
    }),
    (0, _common.Post)("tareas/:id/calificar-directo"),
    (0, _swagger.ApiOperation)({
        summary: "Calificar directamente a un estudiante (entrega física o manual)"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID de la tarea"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.CalificarDirectoDto === "undefined" ? Object : _dto.CalificarDirectoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaTareasController.prototype, "calificarDirecto", null);
_ts_decorate([
    (0, _common.Get)("cursos/:cursoSeccionId/libro-notas"),
    (0, _swagger.ApiOperation)({
        summary: "Obtener libro de calificaciones del curso (docente)"
    }),
    (0, _swagger.ApiParam)({
        name: "cursoSeccionId",
        description: "UUID del curso de la sección"
    }),
    _ts_param(0, (0, _common.Param)("cursoSeccionId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Query)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.ListarTareasQueryDto === "undefined" ? Object : _dto.ListarTareasQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaTareasController.prototype, "obtenerLibroNotas", null);
_ts_decorate([
    (0, _common.Get)("cursos/:cursoSeccionId/libro-notas/excel"),
    (0, _swagger.ApiOperation)({
        summary: "Exportar libro de notas en formato Excel (.xlsx)"
    }),
    (0, _swagger.ApiParam)({
        name: "cursoSeccionId",
        description: "UUID del curso de la sección"
    }),
    _ts_param(0, (0, _common.Param)("cursoSeccionId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Query)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _common.Res)({
        passthrough: true
    })),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.ListarTareasQueryDto === "undefined" ? Object : _dto.ListarTareasQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaTareasController.prototype, "exportarExcelLibroNotas", null);
_ts_decorate([
    (0, _common.Get)("mis-hijos"),
    (0, _swagger.ApiOperation)({
        summary: "Estudiantes matriculados vinculados al apoderado en el año en curso"
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaTareasController.prototype, "listarMisHijos", null);
_ts_decorate([
    (0, _common.Get)("mis-notas"),
    (0, _swagger.ApiOperation)({
        summary: "Consultar calificaciones propias (estudiante)"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.ListarTareasQueryDto === "undefined" ? Object : _dto.ListarTareasQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaTareasController.prototype, "obtenerMisNotas", null);
_ts_decorate([
    (0, _common.Get)("estudiantes/:estudianteId/notas"),
    (0, _swagger.ApiOperation)({
        summary: "Consultar calificaciones de un estudiante (docente o apoderado)"
    }),
    (0, _swagger.ApiParam)({
        name: "estudianteId",
        description: "UUID de la persona del estudiante"
    }),
    _ts_param(0, (0, _common.Param)("estudianteId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Query)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.ListarTareasQueryDto === "undefined" ? Object : _dto.ListarTareasQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaTareasController.prototype, "obtenerNotasEstudiante", null);
AulaTareasController = _ts_decorate([
    (0, _swagger.ApiTags)("Aula virtual - Tareas y calificaciones"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _swagger.ApiHeader)({
        name: _aniolectivo.HEADER_ANIO_ACADEMICO,
        required: false,
        description: "Año lectivo de trabajo. Si se omite, se opera con el año en curso."
    }),
    (0, _common.Controller)("aula-virtual"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _services.AulaTareasService === "undefined" ? Object : _services.AulaTareasService,
        typeof _services.AulaTareasIaService === "undefined" ? Object : _services.AulaTareasIaService,
        typeof _services.AulaEntregasService === "undefined" ? Object : _services.AulaEntregasService,
        typeof _services.AulaCalificacionesService === "undefined" ? Object : _services.AulaCalificacionesService,
        typeof _institucionservice.InstitucionService === "undefined" ? Object : _institucionservice.InstitucionService
    ])
], AulaTareasController);

//# sourceMappingURL=aula-tareas.controller.js.map