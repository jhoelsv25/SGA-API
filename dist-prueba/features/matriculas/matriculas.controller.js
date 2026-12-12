"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MatriculasController", {
    enumerable: true,
    get: function() {
        return MatriculasController;
    }
});
const _permisos = require("../../common/permisos");
const _menualternativodecorator = require("../../common/decorators/menu-alternativo.decorator");
const _menurutasconstants = require("../../common/constants/menu-rutas.constants");
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../../common/decorators");
const _dto = require("./dto");
const _matriculasservice = require("./matriculas.service");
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
let MatriculasController = class MatriculasController {
    async findAll(query) {
        return this.matriculasService.findAll(query);
    }
    async obtenerResumen(query) {
        return this.matriculasService.obtenerResumen(query);
    }
    async resumenPromocion(query) {
        return this.promocionService.obtenerResumenPromocion(query);
    }
    async previewPromocion(query) {
        return this.promocionService.previewPromocion(query);
    }
    async previewEgreso(query) {
        return this.promocionService.previewEgreso(query);
    }
    async egresarSeccion(dto, user, client) {
        return this.promocionService.egresarSeccion(dto, user.id, client.ip);
    }
    async findById(id) {
        return this.matriculasService.findById(id);
    }
    async descargarConstancia(id, res) {
        const buffer = await this.matriculasService.generarConstanciaPdf(id);
        res.setHeader("Content-Type", "application/pdf");
        res.setHeader("Content-Disposition", `inline; filename="constancia-matricula-${id}.pdf"`);
        res.setHeader("Content-Length", buffer.length);
        res.end(buffer);
    }
    async matricular(dto, user, client) {
        return this.matriculasService.matricular(dto, user.id, client.ip);
    }
    async matricularMasivamente(dto, user, client) {
        return this.matriculasService.matricularMasivamente(dto, user.id, client.ip);
    }
    async matricularLote(dto, user, client) {
        return this.matriculasService.matricularLote(dto, user.id, client.ip);
    }
    async retirar(id, dto, user, client) {
        return this.matriculasService.retirar(id, dto, user.id, client.ip);
    }
    async trasladar(id, dto, user, client) {
        return this.matriculasService.trasladar(id, dto, user.id, client.ip);
    }
    async cambiarSeccion(id, dto, user, client) {
        return this.matriculasService.cambiarSeccion(id, dto, user.id, client.ip);
    }
    async anular(id, user, client) {
        return this.matriculasService.anular(id, user.id, client.ip);
    }
    constructor(matriculasService, promocionService){
        this.matriculasService = matriculasService;
        this.promocionService = promocionService;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _permisos.Permiso)("permiso.matriculas.listar"),
    (0, _swagger.ApiOperation)({
        summary: "Listar matrículas con paginación por cursor y filtros avanzados"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.PaginatedMatriculasResponseDto
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.MatriculaQueryDto === "undefined" ? Object : _dto.MatriculaQueryDto
    ]),
    _ts_metadata("design:returntype", Promise)
], MatriculasController.prototype, "findAll", null);
_ts_decorate([
    (0, _common.Get)("resumen"),
    (0, _permisos.Permiso)("permiso.matriculas.listar"),
    (0, _swagger.ApiOperation)({
        summary: "Resumen de totales de matrícula y vacantes respetando los filtros activos"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.MatriculaQueryDto === "undefined" ? Object : _dto.MatriculaQueryDto
    ]),
    _ts_metadata("design:returntype", Promise)
], MatriculasController.prototype, "obtenerResumen", null);
_ts_decorate([
    (0, _common.Get)("promocion/resumen"),
    (0, _permisos.Permiso)("permiso.matriculas.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Resumen persistido del avance de promoción y egreso por sección del año cerrado"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.ResumenPromocionResultadoDto
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.ResumenPromocionQueryDto === "undefined" ? Object : _dto.ResumenPromocionQueryDto
    ]),
    _ts_metadata("design:returntype", Promise)
], MatriculasController.prototype, "resumenPromocion", null);
_ts_decorate([
    (0, _common.Get)("promocion/preview"),
    (0, _permisos.Permiso)("permiso.matriculas.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Vista previa de estudiantes elegibles para promoción masiva entre secciones"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.PreviewPromocionResultadoDto
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.PreviewPromocionDto === "undefined" ? Object : _dto.PreviewPromocionDto
    ]),
    _ts_metadata("design:returntype", Promise)
], MatriculasController.prototype, "previewPromocion", null);
_ts_decorate([
    (0, _common.Get)("promocion/egreso-preview"),
    (0, _permisos.Permiso)("permiso.matriculas.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Vista previa de estudiantes de 5.° grado listos para egresar"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.PreviewEgresoResultadoDto
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.PreviewEgresoDto === "undefined" ? Object : _dto.PreviewEgresoDto
    ]),
    _ts_metadata("design:returntype", Promise)
], MatriculasController.prototype, "previewEgreso", null);
_ts_decorate([
    (0, _common.Post)("promocion/egresar-seccion"),
    (0, _permisos.Permiso)("permiso.matriculas.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Marcar como egresados a los estudiantes culminados de una sección de 5.° grado"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        type: _dto.EgresarSeccionResultadoDto
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.EgresarSeccionDto === "undefined" ? Object : _dto.EgresarSeccionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], MatriculasController.prototype, "egresarSeccion", null);
_ts_decorate([
    (0, _common.Get)(":id"),
    (0, _permisos.Permiso)("permiso.matriculas.constancia"),
    (0, _swagger.ApiOperation)({
        summary: "Obtener detalle completo de una matrícula"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.MatriculaResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], MatriculasController.prototype, "findById", null);
_ts_decorate([
    (0, _common.Get)(":id/constancia"),
    (0, _permisos.Permiso)("permiso.matriculas.constancia"),
    (0, _swagger.ApiOperation)({
        summary: "Descargar Constancia Oficial de Matrícula en PDF"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Buffer del archivo PDF"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Res)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], MatriculasController.prototype, "descargarConstancia", null);
_ts_decorate([
    (0, _common.Post)(),
    (0, _permisos.Permiso)("permiso.matriculas.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Matricular individualmente a un estudiante"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        type: _dto.MatriculaCreatedResponseDto
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.CrearMatriculaDto === "undefined" ? Object : _dto.CrearMatriculaDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], MatriculasController.prototype, "matricular", null);
_ts_decorate([
    (0, _common.Post)("masiva"),
    (0, _permisos.Permiso)("permiso.matriculas.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Matrícula masiva de continuadores respetando vacantes"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        type: _dto.MatriculaMasivaResultadoDto
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.MatriculaMasivaDto === "undefined" ? Object : _dto.MatriculaMasivaDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], MatriculasController.prototype, "matricularMasivamente", null);
_ts_decorate([
    (0, _common.Post)("lote"),
    (0, _permisos.Permiso)("permiso.matriculas.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Matrícula en lote de estudiantes del padrón en una sección"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        type: _dto.MatriculaMasivaResultadoDto
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.MatricularLoteDto === "undefined" ? Object : _dto.MatricularLoteDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], MatriculasController.prototype, "matricularLote", null);
_ts_decorate([
    (0, _common.Post)(":id/retirar"),
    (0, _permisos.Permiso)("permiso.matriculas.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Registrar retiro del estudiante y desactivar credenciales"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.MatriculaResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.RetirarMatriculaDto === "undefined" ? Object : _dto.RetirarMatriculaDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], MatriculasController.prototype, "retirar", null);
_ts_decorate([
    (0, _common.Post)(":id/trasladar"),
    (0, _permisos.Permiso)("permiso.matriculas.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Registrar traslado a otro colegio y desactivar credenciales"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.MatriculaResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.TrasladarMatriculaDto === "undefined" ? Object : _dto.TrasladarMatriculaDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], MatriculasController.prototype, "trasladar", null);
_ts_decorate([
    (0, _common.Put)(":id/cambiar-seccion"),
    (0, _permisos.Permiso)("permiso.matriculas.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Cambiar de sección dentro del mismo grado"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.MatriculaResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.CambiarSeccionDto === "undefined" ? Object : _dto.CambiarSeccionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], MatriculasController.prototype, "cambiarSeccion", null);
_ts_decorate([
    (0, _common.Delete)(":id"),
    (0, _permisos.Permiso)("permiso.matriculas.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Anular matrícula registrada por error si aún no tiene actividad"
    }),
    (0, _swagger.ApiResponse)({
        status: 200
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], MatriculasController.prototype, "anular", null);
MatriculasController = _ts_decorate([
    (0, _swagger.ApiTags)("Matrícula - Matrícula, Retiro y Traslado"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _menualternativodecorator.MenuAlternativo)(_menurutasconstants.MENU_MATRICULAS),
    (0, _common.Controller)("matriculas"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _matriculasservice.MatriculasService === "undefined" ? Object : _matriculasservice.MatriculasService,
        typeof _services.PromocionService === "undefined" ? Object : _services.PromocionService
    ])
], MatriculasController);

//# sourceMappingURL=matriculas.controller.js.map