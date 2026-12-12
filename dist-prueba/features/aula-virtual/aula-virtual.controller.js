"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AulaVirtualController", {
    enumerable: true,
    get: function() {
        return AulaVirtualController;
    }
});
const _common = require("@nestjs/common");
const _platformexpress = require("@nestjs/platform-express");
const _swagger = require("@nestjs/swagger");
const _aniolectivo = require("../../common/anio-lectivo");
const _constants = require("../../common/constants");
const _decorators = require("../../common/decorators");
const _constants1 = require("./constants");
const _dto = require("./dto");
const _services = require("./services");
const _bimestreabiertoguard = require("../cierre-bimestre/bimestre-abierto.guard");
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
        fileSize: _constants1.LIMITE_DURO_SUBIDA_BYTES
    }
};
let AulaVirtualController = class AulaVirtualController {
    async misCursos(usuario) {
        return this.unidadesSvc.misCursos(usuario);
    }
    async misEstudiantes(usuario) {
        return this.unidadesSvc.misEstudiantes(usuario);
    }
    async seguimiento(query) {
        return this.solicitudesSvc.seguimiento(query.periodoId);
    }
    async solicitudes(query, usuario) {
        return this.solicitudesSvc.listarSolicitudes(usuario, query.estado);
    }
    async aprobar(id, dto, usuario, clientInfo) {
        return this.solicitudesSvc.aprobarSolicitud(id, dto, usuario, clientInfo.ip);
    }
    async rechazar(id, dto, usuario, clientInfo) {
        return this.solicitudesSvc.rechazarSolicitud(id, dto, usuario, clientInfo.ip);
    }
    async listarEstudiantes(cursoSeccionId, usuario) {
        return this.unidadesSvc.listarEstudiantesCurso(cursoSeccionId, usuario);
    }
    async obtenerAula(cursoSeccionId, usuario) {
        return this.unidadesSvc.obtenerAula(cursoSeccionId, usuario);
    }
    async crearUnidad(cursoSeccionId, dto, usuario, clientInfo) {
        return this.unidadesSvc.crearUnidad(cursoSeccionId, dto, usuario, clientInfo.ip);
    }
    async actualizarUnidad(unidadId, dto, usuario, clientInfo) {
        return this.unidadesSvc.actualizarUnidad(unidadId, dto, usuario, clientInfo.ip);
    }
    async planificar(unidadId, dto, usuario, clientInfo) {
        return this.materialesSvc.planificarMaterial(unidadId, dto, usuario, clientInfo.ip);
    }
    async publicarExtra(unidadId, dto, files, usuario, clientInfo) {
        const archivosSubidos = [
            ...files?.archivos ?? [],
            ...files?.archivo ?? []
        ];
        return this.materialesSvc.publicarExtra(unidadId, dto, archivosSubidos, usuario, clientInfo.ip);
    }
    async actualizarMaterial(materialId, dto, usuario, clientInfo) {
        return this.materialesSvc.actualizarMaterial(materialId, dto, usuario, clientInfo.ip);
    }
    async publicar(materialId, dto, files, usuario, clientInfo) {
        const archivosSubidos = [
            ...files?.archivos ?? [],
            ...files?.archivo ?? []
        ];
        return this.materialesSvc.publicarPlanificado(materialId, dto, archivosSubidos, usuario, clientInfo.ip);
    }
    async reemplazar(materialId, dto, files, usuario, clientInfo) {
        const archivosSubidos = [
            ...files?.archivos ?? [],
            ...files?.archivo ?? []
        ];
        return this.materialesSvc.reemplazarMaterial(materialId, dto, archivosSubidos, usuario, clientInfo.ip);
    }
    async retirar(materialId, usuario, clientInfo) {
        return this.materialesSvc.retirarMaterial(materialId, usuario, clientInfo.ip);
    }
    async solicitarCambio(materialId, dto, usuario, clientInfo) {
        return this.solicitudesSvc.solicitarCambioFecha(materialId, dto, usuario, clientInfo.ip);
    }
    constructor(unidadesSvc, materialesSvc, solicitudesSvc){
        this.unidadesSvc = unidadesSvc;
        this.materialesSvc = materialesSvc;
        this.solicitudesSvc = solicitudesSvc;
    }
};
_ts_decorate([
    (0, _common.Get)("mis-cursos"),
    (0, _swagger.ApiOperation)({
        summary: "Cursos con aula virtual del usuario (docente o estudiante)"
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaVirtualController.prototype, "misCursos", null);
_ts_decorate([
    (0, _common.Get)("mis-estudiantes"),
    (0, _swagger.ApiOperation)({
        summary: "Estudiantes matriculados agrupados por las secciones que dicta el docente"
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaVirtualController.prototype, "misEstudiantes", null);
_ts_decorate([
    (0, _common.Get)("seguimiento"),
    (0, _decorators.MenuAccess)(_constants.MENU_MATERIALES_BIMESTRE),
    (0, _swagger.ApiOperation)({
        summary: "Materiales del bimestre por docente y curso (Subdirector)"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.SeguimientoQueryDto === "undefined" ? Object : _dto.SeguimientoQueryDto
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaVirtualController.prototype, "seguimiento", null);
_ts_decorate([
    (0, _common.Get)("solicitudes-cambio-fecha"),
    (0, _swagger.ApiOperation)({
        summary: "Solicitudes de cambio de fecha del año (todas para seguimiento; propias para el docente)"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.SolicitudesQueryDto === "undefined" ? Object : _dto.SolicitudesQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaVirtualController.prototype, "solicitudes", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "cambioFecha",
        param: "id"
    }),
    (0, _common.Patch)("solicitudes-cambio-fecha/:id/aprobar"),
    (0, _decorators.MenuAccess)(_constants.MENU_SOLICITUDES_CAMBIO_FECHA),
    (0, _swagger.ApiOperation)({
        summary: "Aprobar una solicitud de cambio de fecha"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID de la solicitud"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.ResolverSolicitudDto === "undefined" ? Object : _dto.ResolverSolicitudDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaVirtualController.prototype, "aprobar", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "cambioFecha",
        param: "id"
    }),
    (0, _common.Patch)("solicitudes-cambio-fecha/:id/rechazar"),
    (0, _decorators.MenuAccess)(_constants.MENU_SOLICITUDES_CAMBIO_FECHA),
    (0, _swagger.ApiOperation)({
        summary: "Rechazar una solicitud de cambio de fecha (respuesta obligatoria)"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID de la solicitud"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.ResolverSolicitudDto === "undefined" ? Object : _dto.ResolverSolicitudDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaVirtualController.prototype, "rechazar", null);
_ts_decorate([
    (0, _common.Get)("cursos/:cursoSeccionId/estudiantes"),
    (0, _swagger.ApiOperation)({
        summary: "Estudiantes matriculados en la sección del curso (docente del curso o directivos)"
    }),
    (0, _swagger.ApiParam)({
        name: "cursoSeccionId",
        description: "UUID del curso_seccion"
    }),
    _ts_param(0, (0, _common.Param)("cursoSeccionId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaVirtualController.prototype, "listarEstudiantes", null);
_ts_decorate([
    (0, _common.Get)("cursos/:cursoSeccionId"),
    (0, _swagger.ApiOperation)({
        summary: "Aula virtual de un curso: unidades y materiales"
    }),
    (0, _swagger.ApiParam)({
        name: "cursoSeccionId",
        description: "UUID del curso de la sección"
    }),
    _ts_param(0, (0, _common.Param)("cursoSeccionId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaVirtualController.prototype, "obtenerAula", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "periodo",
        body: "periodoId"
    }),
    (0, _common.Post)("cursos/:cursoSeccionId/unidades"),
    (0, _swagger.ApiOperation)({
        summary: "Crear una unidad del curso (docente asignado)"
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
        typeof _dto.CrearUnidadDto === "undefined" ? Object : _dto.CrearUnidadDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaVirtualController.prototype, "crearUnidad", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "unidad",
        param: "unidadId"
    }, {
        entidad: "periodo",
        body: "periodoId"
    }),
    (0, _common.Patch)("unidades/:unidadId"),
    (0, _swagger.ApiOperation)({
        summary: "Editar u ocultar una unidad"
    }),
    (0, _swagger.ApiParam)({
        name: "unidadId",
        description: "UUID de la unidad"
    }),
    _ts_param(0, (0, _common.Param)("unidadId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.ActualizarUnidadDto === "undefined" ? Object : _dto.ActualizarUnidadDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaVirtualController.prototype, "actualizarUnidad", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "unidad",
        param: "unidadId"
    }),
    (0, _common.Post)("unidades/:unidadId/materiales/planificar"),
    (0, _swagger.ApiOperation)({
        summary: "Planificar un material con su fecha programada"
    }),
    (0, _swagger.ApiParam)({
        name: "unidadId",
        description: "UUID de la unidad"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        description: "Material planificado"
    }),
    _ts_param(0, (0, _common.Param)("unidadId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.PlanificarMaterialDto === "undefined" ? Object : _dto.PlanificarMaterialDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaVirtualController.prototype, "planificar", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "unidad",
        param: "unidadId"
    }),
    (0, _common.Post)("unidades/:unidadId/materiales/extra"),
    (0, _common.UseInterceptors)((0, _platformexpress.FileFieldsInterceptor)([
        {
            name: "archivos",
            maxCount: 5
        },
        {
            name: "archivo",
            maxCount: 1
        }
    ], OPCIONES_SUBIDA)),
    (0, _swagger.ApiConsumes)("multipart/form-data"),
    (0, _swagger.ApiOperation)({
        summary: "Publicar un material extra (no planificado, no cuenta en el IGM)"
    }),
    (0, _swagger.ApiParam)({
        name: "unidadId",
        description: "UUID de la unidad"
    }),
    _ts_param(0, (0, _common.Param)("unidadId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _common.UploadedFiles)()),
    _ts_param(3, (0, _decorators.CurrentUser)()),
    _ts_param(4, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.PublicarMaterialExtraDto === "undefined" ? Object : _dto.PublicarMaterialExtraDto,
        Object,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaVirtualController.prototype, "publicarExtra", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "material",
        param: "materialId"
    }),
    (0, _common.Patch)("materiales/:materialId"),
    (0, _swagger.ApiOperation)({
        summary: "Editar un material (la fecha solo mientras no esté congelada)"
    }),
    (0, _swagger.ApiParam)({
        name: "materialId",
        description: "UUID del material"
    }),
    _ts_param(0, (0, _common.Param)("materialId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.ActualizarMaterialDto === "undefined" ? Object : _dto.ActualizarMaterialDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaVirtualController.prototype, "actualizarMaterial", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "material",
        param: "materialId"
    }),
    (0, _common.Post)("materiales/:materialId/publicar"),
    (0, _common.UseInterceptors)((0, _platformexpress.FileFieldsInterceptor)([
        {
            name: "archivos",
            maxCount: 5
        },
        {
            name: "archivo",
            maxCount: 1
        }
    ], OPCIONES_SUBIDA)),
    (0, _swagger.ApiConsumes)("multipart/form-data"),
    (0, _swagger.ApiOperation)({
        summary: "Publicar un material planificado (archivos o enlaces)"
    }),
    (0, _swagger.ApiParam)({
        name: "materialId",
        description: "UUID del material"
    }),
    _ts_param(0, (0, _common.Param)("materialId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _common.UploadedFiles)()),
    _ts_param(3, (0, _decorators.CurrentUser)()),
    _ts_param(4, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.ContenidoMaterialDto === "undefined" ? Object : _dto.ContenidoMaterialDto,
        Object,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaVirtualController.prototype, "publicar", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "material",
        param: "materialId"
    }),
    (0, _common.Post)("materiales/:materialId/reemplazar"),
    (0, _common.UseInterceptors)((0, _platformexpress.FileFieldsInterceptor)([
        {
            name: "archivos",
            maxCount: 5
        },
        {
            name: "archivo",
            maxCount: 1
        }
    ], OPCIONES_SUBIDA)),
    (0, _swagger.ApiConsumes)("multipart/form-data"),
    (0, _swagger.ApiOperation)({
        summary: "Reemplazar los archivos o enlaces de un material publicado"
    }),
    (0, _swagger.ApiParam)({
        name: "materialId",
        description: "UUID del material"
    }),
    _ts_param(0, (0, _common.Param)("materialId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _common.UploadedFiles)()),
    _ts_param(3, (0, _decorators.CurrentUser)()),
    _ts_param(4, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.ContenidoMaterialDto === "undefined" ? Object : _dto.ContenidoMaterialDto,
        Object,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaVirtualController.prototype, "reemplazar", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "material",
        param: "materialId"
    }),
    (0, _common.Patch)("materiales/:materialId/retirar"),
    (0, _swagger.ApiOperation)({
        summary: "Retirar un material publicado (vigencia 0, no se elimina)"
    }),
    (0, _swagger.ApiParam)({
        name: "materialId",
        description: "UUID del material"
    }),
    _ts_param(0, (0, _common.Param)("materialId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaVirtualController.prototype, "retirar", null);
_ts_decorate([
    (0, _bimestreabiertoguard.BimestreAbierto)({
        entidad: "material",
        param: "materialId"
    }),
    (0, _common.Post)("materiales/:materialId/solicitudes-cambio-fecha"),
    (0, _swagger.ApiOperation)({
        summary: "Solicitar el cambio de fecha de un material con fecha congelada"
    }),
    (0, _swagger.ApiParam)({
        name: "materialId",
        description: "UUID del material"
    }),
    _ts_param(0, (0, _common.Param)("materialId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.SolicitarCambioFechaDto === "undefined" ? Object : _dto.SolicitarCambioFechaDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], AulaVirtualController.prototype, "solicitarCambio", null);
AulaVirtualController = _ts_decorate([
    (0, _swagger.ApiTags)("Aula virtual - Unidades y materiales"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _swagger.ApiHeader)({
        name: _aniolectivo.HEADER_ANIO_ACADEMICO,
        required: false,
        description: "Año lectivo de trabajo. Si se omite, se opera con el año en curso."
    }),
    (0, _common.Controller)("aula-virtual"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _services.AulaUnidadesService === "undefined" ? Object : _services.AulaUnidadesService,
        typeof _services.AulaMaterialesService === "undefined" ? Object : _services.AulaMaterialesService,
        typeof _services.AulaSolicitudesService === "undefined" ? Object : _services.AulaSolicitudesService
    ])
], AulaVirtualController);

//# sourceMappingURL=aula-virtual.controller.js.map