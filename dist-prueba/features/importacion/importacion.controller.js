"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ImportacionController", {
    enumerable: true,
    get: function() {
        return ImportacionController;
    }
});
const _permisos = require("../../common/permisos");
const _common = require("@nestjs/common");
const _rxjs = require("rxjs");
const _platformexpress = require("@nestjs/platform-express");
const _swagger = require("@nestjs/swagger");
const _reporteexcelbuilder = require("../../common/excel/reporte-excel.builder");
const _decorators = require("../../common/decorators");
const _constants = require("./constants");
const _dto = require("./dto");
const _institucionservice = require("../institucion/institucion.service");
const _importacionservice = require("./importacion.service");
const _fotosimportservice = require("./services/fotos-import.service");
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
let ImportacionController = class ImportacionController {
    async descargarPlantilla(tipo, res) {
        const buffer = await this.importacionService.generarPlantillaExcel(tipo);
        res.set({
            "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            "Content-Disposition": `attachment; filename="plantilla_${tipo}.xlsx"`,
            "Content-Length": buffer.length
        });
        return new _common.StreamableFile(buffer);
    }
    async previsualizar(dto, archivo) {
        if (archivo) {
            return this.importacionService.previsualizarArchivo(dto.tipo, archivo);
        }
        return this.importacionService.previsualizar(dto);
    }
    async ejecutar(dto, user, clientInfo) {
        return this.importacionService.ejecutar(dto, user.id, clientInfo.ip);
    }
    async consultarEstadoJob(id) {
        return this.importacionService.consultarEstadoJob(id);
    }
    streamProgresoJob(id) {
        return this.importacionService.streamProgresoJob(id);
    }
    async descargarCredencialesExcel(id, user, res) {
        const institucion = await this.institucionService.get().catch(()=>null);
        const buffer = await this.importacionService.generarReporteCredencialesExcel(id, {
            institucion: institucion?.nombre ?? "SGA Colegio",
            generadoPor: user.username
        });
        res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
        res.setHeader("Content-Disposition", `attachment; filename="${(0, _reporteexcelbuilder.nombreArchivoReporte)("credenciales")}"`);
        res.send(buffer);
    }
    async subirFotosMasivas(dto, files, user, clientInfo) {
        return this.fotosImportService.prepararYEncolar(dto.tipo, files, user.id, clientInfo.ip);
    }
    async consultarEstadoFotosJob(id) {
        return this.fotosImportService.consultarEstadoJob(id);
    }
    constructor(importacionService, institucionService, fotosImportService){
        this.importacionService = importacionService;
        this.institucionService = institucionService;
        this.fotosImportService = fotosImportService;
    }
};
_ts_decorate([
    (0, _common.Get)("plantilla/:tipo"),
    (0, _permisos.Permiso)("permiso.importar.datos"),
    (0, _swagger.ApiOperation)({
        summary: "Descargar plantilla Excel para carga masiva",
        description: "Genera y descarga un archivo .xlsx con los encabezados requeridos y una fila de ejemplo para el tipo especificado."
    }),
    (0, _swagger.ApiParam)({
        name: "tipo",
        enum: Object.values(_constants.TIPO_IMPORTACION),
        description: "Tipo de entidad a importar (personas, estudiantes, docentes, apoderados, matriculas, carga_academica, horarios)"
    }),
    _ts_param(0, (0, _common.Param)("tipo")),
    _ts_param(1, (0, _common.Res)({
        passthrough: true
    })),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof TipoImportacion === "undefined" ? Object : TipoImportacion,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], ImportacionController.prototype, "descargarPlantilla", null);
_ts_decorate([
    (0, _common.Post)("previsualizar"),
    (0, _permisos.Permiso)("permiso.importar.datos"),
    (0, _common.HttpCode)(_common.HttpStatus.OK),
    (0, _common.UseInterceptors)((0, _platformexpress.FileInterceptor)("archivo", {
        limits: {
            fileSize: 10 * 1024 * 1024
        }
    })),
    (0, _swagger.ApiConsumes)("multipart/form-data", "application/json"),
    (0, _swagger.ApiOperation)({
        summary: "Previsualizar archivo de importación masiva",
        description: "Recibe el archivo Excel (.xlsx) en multipart/form-data, lee hasta 500 filas en el backend, clasifica cada fila con semáforo y guarda el lote válido temporalmente en Redis."
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.VistaPreviaResponseDto
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _common.UploadedFile)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.PrevisualizarImportacionDto === "undefined" ? Object : _dto.PrevisualizarImportacionDto,
        typeof Express === "undefined" || typeof Express.Multer === "undefined" || typeof Express.Multer.File === "undefined" ? Object : Express.Multer.File
    ]),
    _ts_metadata("design:returntype", Promise)
], ImportacionController.prototype, "previsualizar", null);
_ts_decorate([
    (0, _common.Post)("ejecutar"),
    (0, _permisos.Permiso)("permiso.importar.datos"),
    (0, _common.HttpCode)(_common.HttpStatus.OK),
    (0, _swagger.ApiOperation)({
        summary: "Ejecutar la importación en segundo plano con BullMQ",
        description: "Encola el lote de importación masiva en BullMQ y retorna el jobId para seguimiento asíncrono y descarga de credenciales en Redis."
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.IniciarImportacionResponseDto
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.EjecutarImportacionDto === "undefined" ? Object : _dto.EjecutarImportacionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], ImportacionController.prototype, "ejecutar", null);
_ts_decorate([
    (0, _common.Get)("jobs/:id"),
    (0, _permisos.Permiso)("permiso.importar.datos"),
    (0, _swagger.ApiOperation)({
        summary: "Consultar progreso y resultado del trabajo de importación masiva",
        description: "Devuelve el estado, porcentaje de avance (0 a 100) y el resultado con credenciales guardadas en Redis al finalizar."
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "ID del trabajo en BullMQ"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.EstadoImportacionJobDto
    }),
    _ts_param(0, (0, _common.Param)("id")),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ImportacionController.prototype, "consultarEstadoJob", null);
_ts_decorate([
    (0, _common.Sse)("jobs/:id/progreso"),
    (0, _permisos.Permiso)("permiso.importar.datos"),
    (0, _swagger.ApiOperation)({
        summary: "Stream SSE de progreso del trabajo de importación masiva",
        description: "Emite eventos continuos con el estado y porcentaje de avance (0 a 100) en tiempo real mediante Server-Sent Events."
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "ID del trabajo en BullMQ"
    }),
    _ts_param(0, (0, _common.Param)("id")),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", typeof _rxjs.Observable === "undefined" ? Object : _rxjs.Observable)
], ImportacionController.prototype, "streamProgresoJob", null);
_ts_decorate([
    (0, _common.Get)("jobs/:id/credenciales-excel"),
    (0, _permisos.Permiso)("permiso.importar.datos"),
    (0, _swagger.ApiOperation)({
        summary: "Descargar reporte Excel de credenciales generadas en segundo plano",
        description: "Genera y envía el buffer binario del archivo Excel con los usuarios, contraseñas temporales y PINs almacenados en Redis."
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "ID del trabajo en BullMQ"
    }),
    _ts_param(0, (0, _common.Param)("id")),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _common.Res)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], ImportacionController.prototype, "descargarCredencialesExcel", null);
_ts_decorate([
    (0, _common.Post)("fotos-masivas"),
    (0, _permisos.Permiso)("permiso.importar.datos"),
    (0, _common.HttpCode)(_common.HttpStatus.OK),
    (0, _common.UseInterceptors)((0, _platformexpress.AnyFilesInterceptor)({
        limits: {
            fileSize: 50 * 1024 * 1024,
            files: 500
        }
    })),
    (0, _swagger.ApiConsumes)("multipart/form-data"),
    (0, _swagger.ApiOperation)({
        summary: "Cargar fotos masivas para estudiantes o docentes (archivos individuales o .zip)",
        description: "Desempaqueta las imágenes, valida los magic bytes (JPEG/PNG/WEBP), encola el trabajo en BullMQ y devuelve el jobId para seguimiento en segundo plano."
    }),
    (0, _swagger.ApiBody)({
        schema: {
            type: "object",
            properties: {
                tipo: {
                    type: "string",
                    enum: [
                        "estudiantes",
                        "docentes"
                    ],
                    description: "Entidad destino para asociar las fotos por DNI o Código"
                },
                archivos: {
                    type: "array",
                    items: {
                        type: "string",
                        format: "binary"
                    },
                    description: "Lista de imágenes o archivo .zip con las fotos"
                }
            },
            required: [
                "tipo"
            ]
        }
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.IniciarFotosJobResponseDto
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _common.UploadedFiles)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.SubirFotosMasivasDto === "undefined" ? Object : _dto.SubirFotosMasivasDto,
        Array,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], ImportacionController.prototype, "subirFotosMasivas", null);
_ts_decorate([
    (0, _common.Get)("fotos-masivas/jobs/:id"),
    (0, _permisos.Permiso)("permiso.importar.datos"),
    (0, _swagger.ApiOperation)({
        summary: "Consultar progreso y resultado de la asignación masiva de fotos en BullMQ",
        description: "Devuelve el estado, porcentaje de avance (0 a 100) y el detalle de fotos asignadas y omitidas."
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "ID del trabajo en BullMQ"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.EstadoFotosJobDto
    }),
    _ts_param(0, (0, _common.Param)("id")),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], ImportacionController.prototype, "consultarEstadoFotosJob", null);
ImportacionController = _ts_decorate([
    (0, _swagger.ApiTags)("Comunidad - Importación Masiva"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _common.Controller)("importacion"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _importacionservice.ImportacionService === "undefined" ? Object : _importacionservice.ImportacionService,
        typeof _institucionservice.InstitucionService === "undefined" ? Object : _institucionservice.InstitucionService,
        typeof _fotosimportservice.FotosImportService === "undefined" ? Object : _fotosimportservice.FotosImportService
    ])
], ImportacionController);

//# sourceMappingURL=importacion.controller.js.map