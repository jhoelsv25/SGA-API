"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ExportacionController", {
    enumerable: true,
    get: function() {
        return ExportacionController;
    }
});
const _permisos = require("../../common/permisos");
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _fs = require("fs");
const _aniolectivo = require("../../common/anio-lectivo");
const _decorators = require("../../common/decorators");
const _dto = require("../apoderados/dto");
const _dto1 = require("../docentes/dto");
const _dto2 = require("../estudiantes/dto");
const _dto3 = require("../matriculas/dto");
const _dto4 = require("../personas/dto");
const _dto5 = require("../users/dto");
const _dto6 = require("./dto");
const _exportacionservice = require("./exportacion.service");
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
function enviar(res, r) {
    res.set({
        "Content-Type": XLSX,
        "Content-Disposition": `attachment; filename="${r.nombreArchivo}"`,
        "Access-Control-Expose-Headers": "Content-Disposition"
    });
    return new _common.StreamableFile(r.buffer);
}
let ExportacionController = class ExportacionController {
    async encolarTrabajo(dto, user, client) {
        return this.reportesCola.encolar(dto, user, client.ip);
    }
    async listarTrabajos(user) {
        return this.reportesCola.listarTrabajosUsuario(user);
    }
    async obtenerTrabajo(jobId, user) {
        return this.reportesCola.obtenerTrabajo(jobId, user);
    }
    async descargarTrabajo(jobId, user, client, res) {
        const { rutaArchivo, nombreArchivo } = await this.reportesCola.obtenerArchivoDescarga(jobId, user, client.ip);
        res.set({
            "Content-Type": XLSX,
            "Content-Disposition": `attachment; filename="${nombreArchivo}"`,
            "Access-Control-Expose-Headers": "Content-Disposition"
        });
        return new _common.StreamableFile((0, _fs.createReadStream)(rutaArchivo));
    }
    async eliminarTrabajo(jobId, user) {
        await this.reportesCola.eliminarTrabajo(jobId, user);
    }
    async limpiarTrabajos(user) {
        return this.reportesCola.limpiarTrabajosUsuario(user);
    }
    async personas(q, user, res) {
        return enviar(res, await this.servicio.personasExcel(q, user));
    }
    async estudiantes(q, user, res) {
        return enviar(res, await this.servicio.estudiantesExcel(q, user));
    }
    async docentes(q, user, res) {
        return enviar(res, await this.servicio.docentesExcel(q, user));
    }
    async apoderados(q, user, res) {
        return enviar(res, await this.servicio.apoderadosExcel(q, user));
    }
    async usuarios(q, user, res) {
        return enviar(res, await this.servicio.usuariosExcel(q, user));
    }
    async matriculas(q, user, res) {
        return enviar(res, await this.servicio.matriculasExcel(q, user));
    }
    async marcaciones(q, user, res) {
        return enviar(res, await this.servicio.marcacionesExcel(q, user));
    }
    async libretas(q, user, res) {
        return enviar(res, await this.servicio.libretasExcel(q, user));
    }
    async asistenciaSeccion(q, user, res) {
        return enviar(res, await this.servicio.asistenciaSeccionExcel(q, user));
    }
    async asistenciaPersonal(q, user, res) {
        return enviar(res, await this.servicio.asistenciaPersonalExcel(q, user));
    }
    async horarios(q, user, res) {
        return enviar(res, await this.servicio.horariosExcel(q, user));
    }
    constructor(servicio, reportesCola){
        this.servicio = servicio;
        this.reportesCola = reportesCola;
    }
};
_ts_decorate([
    (0, _common.Post)("trabajos"),
    (0, _common.HttpCode)(_common.HttpStatus.ACCEPTED),
    (0, _permisos.Permiso)("permiso.exportar.trabajos"),
    (0, _swagger.ApiOperation)({
        summary: "Encolar la generación asíncrona de un reporte Excel en BullMQ (reports-queue)"
    }),
    (0, _swagger.ApiResponse)({
        status: 202,
        type: _dto6.TrabajoReporteResponseDto
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto6.SolicitarReporteDto === "undefined" ? Object : _dto6.SolicitarReporteDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], ExportacionController.prototype, "encolarTrabajo", null);
_ts_decorate([
    (0, _common.Get)("trabajos"),
    (0, _permisos.Permiso)("permiso.exportar.trabajos"),
    (0, _swagger.ApiOperation)({
        summary: "Listar trabajos de reportes recientes del usuario en cola BullMQ"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: [
            _dto6.TrabajoReporteResponseDto
        ]
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], ExportacionController.prototype, "listarTrabajos", null);
_ts_decorate([
    (0, _common.Get)("trabajos/:jobId"),
    (0, _permisos.Permiso)("permiso.exportar.trabajos"),
    (0, _swagger.ApiOperation)({
        summary: "Consultar estado y progreso de un trabajo de reporte"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto6.TrabajoReporteResponseDto
    }),
    _ts_param(0, (0, _common.Param)("jobId")),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], ExportacionController.prototype, "obtenerTrabajo", null);
_ts_decorate([
    (0, _common.Get)("trabajos/:jobId/descargar"),
    (0, _permisos.Permiso)("permiso.exportar.trabajos"),
    (0, _swagger.ApiOperation)({
        summary: "Descargar el archivo Excel generado por un trabajo completado"
    }),
    _ts_param(0, (0, _common.Param)("jobId")),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_param(3, (0, _common.Res)({
        passthrough: true
    })),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], ExportacionController.prototype, "descargarTrabajo", null);
_ts_decorate([
    (0, _common.Delete)("trabajos/:jobId"),
    (0, _common.HttpCode)(_common.HttpStatus.NO_CONTENT),
    (0, _permisos.Permiso)("permiso.exportar.trabajos"),
    (0, _swagger.ApiOperation)({
        summary: "Quitar un reporte finalizado de la lista de descargas recientes"
    }),
    _ts_param(0, (0, _common.Param)("jobId")),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], ExportacionController.prototype, "eliminarTrabajo", null);
_ts_decorate([
    (0, _common.Delete)("trabajos"),
    (0, _permisos.Permiso)("permiso.exportar.trabajos"),
    (0, _swagger.ApiOperation)({
        summary: "Limpiar todos los reportes finalizados del usuario"
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], ExportacionController.prototype, "limpiarTrabajos", null);
_ts_decorate([
    (0, _common.Get)("personas"),
    (0, _permisos.Permiso)("permiso.exportar.padrones"),
    (0, _swagger.ApiOperation)({
        summary: "Exportar a Excel el padrón de personas con los filtros actuales"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _common.Res)({
        passthrough: true
    })),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto4.PersonaQueryDto === "undefined" ? Object : _dto4.PersonaQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], ExportacionController.prototype, "personas", null);
_ts_decorate([
    (0, _common.Get)("estudiantes"),
    (0, _permisos.Permiso)("permiso.exportar.padrones"),
    (0, _swagger.ApiOperation)({
        summary: "Exportar a Excel los estudiantes con los filtros actuales"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _common.Res)({
        passthrough: true
    })),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto2.EstudianteQueryDto === "undefined" ? Object : _dto2.EstudianteQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], ExportacionController.prototype, "estudiantes", null);
_ts_decorate([
    (0, _common.Get)("docentes"),
    (0, _permisos.Permiso)("permiso.exportar.padrones"),
    (0, _swagger.ApiOperation)({
        summary: "Exportar a Excel los docentes con los filtros actuales"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _common.Res)({
        passthrough: true
    })),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto1.DocenteQueryDto === "undefined" ? Object : _dto1.DocenteQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], ExportacionController.prototype, "docentes", null);
_ts_decorate([
    (0, _common.Get)("apoderados"),
    (0, _permisos.Permiso)("permiso.exportar.padrones"),
    (0, _swagger.ApiOperation)({
        summary: "Exportar a Excel los apoderados (una fila por estudiante vinculado)"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _common.Res)({
        passthrough: true
    })),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.ApoderadoQueryDto === "undefined" ? Object : _dto.ApoderadoQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], ExportacionController.prototype, "apoderados", null);
_ts_decorate([
    (0, _common.Get)("usuarios"),
    (0, _permisos.Permiso)("permiso.exportar.usuarios"),
    (0, _swagger.ApiOperation)({
        summary: "Exportar a Excel los usuarios del sistema con los filtros actuales"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _common.Res)({
        passthrough: true
    })),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto5.UserQueryDto === "undefined" ? Object : _dto5.UserQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], ExportacionController.prototype, "usuarios", null);
_ts_decorate([
    (0, _common.Get)("matriculas"),
    (0, _permisos.Permiso)("permiso.exportar.matriculas"),
    (0, _swagger.ApiOperation)({
        summary: "Exportar a Excel la nómina de matrículas del año académico"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _common.Res)({
        passthrough: true
    })),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto3.MatriculaQueryDto === "undefined" ? Object : _dto3.MatriculaQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], ExportacionController.prototype, "matriculas", null);
_ts_decorate([
    (0, _common.Get)("marcaciones"),
    (0, _permisos.Permiso)("permiso.exportar.asistencia"),
    (0, _swagger.ApiOperation)({
        summary: "Exportar a Excel el reporte de asistencia y marcaciones por período o fechas"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _common.Res)({
        passthrough: true
    })),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto6.ExportarMarcacionesQueryDto === "undefined" ? Object : _dto6.ExportarMarcacionesQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], ExportacionController.prototype, "marcaciones", null);
_ts_decorate([
    (0, _common.Get)("libretas"),
    (0, _permisos.Permiso)("permiso.exportar.libretas"),
    (0, _swagger.ApiOperation)({
        summary: "Exportar a Excel el seguimiento y detalle de entrega de libretas SIAGIE por bimestre"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _common.Res)({
        passthrough: true
    })),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto6.ExportarLibretasQueryDto === "undefined" ? Object : _dto6.ExportarLibretasQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], ExportacionController.prototype, "libretas", null);
_ts_decorate([
    (0, _common.Get)("asistencia-seccion"),
    (0, _permisos.Permiso)("permiso.exportar.trabajos"),
    (0, _swagger.ApiOperation)({
        summary: "Exportar a Excel la asistencia consolidada (colegio + por curso) por sección, grado o todo el colegio"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _common.Res)({
        passthrough: true
    })),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto6.ExportarAsistenciaSeccionQueryDto === "undefined" ? Object : _dto6.ExportarAsistenciaSeccionQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], ExportacionController.prototype, "asistenciaSeccion", null);
_ts_decorate([
    (0, _common.Get)("asistencia-personal"),
    (0, _permisos.Permiso)("permiso.exportar.asistencia"),
    (0, _swagger.ApiOperation)({
        summary: "Exportar a Excel la asistencia consolidada de docentes y personal administrativo (resumen + detalle)"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _common.Res)({
        passthrough: true
    })),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto6.ExportarAsistenciaPersonalQueryDto === "undefined" ? Object : _dto6.ExportarAsistenciaPersonalQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], ExportacionController.prototype, "asistenciaPersonal", null);
_ts_decorate([
    (0, _common.Get)("horarios"),
    (0, _permisos.Permiso)("permiso.exportar.matriculas"),
    (0, _swagger.ApiOperation)({
        summary: "Exportar a Excel todos los horarios escolares del año académico (o filtrados por grado/sección)"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _common.Res)({
        passthrough: true
    })),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto6.ExportarHorariosQueryDto === "undefined" ? Object : _dto6.ExportarHorariosQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], ExportacionController.prototype, "horarios", null);
ExportacionController = _ts_decorate([
    (0, _swagger.ApiTags)("Reportes - Exportación Excel"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _swagger.ApiHeader)({
        name: _aniolectivo.HEADER_ANIO_ACADEMICO,
        required: false,
        description: "Año académico de trabajo (opcional; por defecto el año en curso)."
    }),
    (0, _common.Controller)("exportacion"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _exportacionservice.ExportacionService === "undefined" ? Object : _exportacionservice.ExportacionService,
        typeof _services.ReportesColaService === "undefined" ? Object : _services.ReportesColaService
    ])
], ExportacionController);

//# sourceMappingURL=exportacion.controller.js.map