"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "HorariosController", {
    enumerable: true,
    get: function() {
        return HorariosController;
    }
});
const _common = require("@nestjs/common");
const _throttler = require("@nestjs/throttler");
const _swagger = require("@nestjs/swagger");
const _aniolectivo = require("../../common/anio-lectivo");
const _constants = require("../../common/constants");
const _decorators = require("../../common/decorators");
const _constants1 = require("./constants");
const _dto = require("./dto");
const _horariosservice = require("./horarios.service");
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
let HorariosController = class HorariosController {
    async crearBloque(seccionId, dto, usuario, clientInfo) {
        return this.service.crearBloque(seccionId, dto, usuario.id, clientInfo.ip);
    }
    async crearBloquesLote(seccionId, dto, usuario, clientInfo) {
        return this.service.crearBloquesLote(seccionId, dto, usuario.id, clientInfo.ip);
    }
    async actualizarBloque(id, dto, usuario, clientInfo) {
        return this.service.actualizarBloque(id, dto, usuario.id, clientInfo.ip);
    }
    async eliminarBloque(id, usuario, clientInfo) {
        return this.service.eliminarBloque(id, usuario.id, clientInfo.ip);
    }
    async descargarPdfConsolidado(res, gradoId, seccionId, docenteId) {
        const { buffer, nombreArchivo } = await this.service.generarHorariosConsolidadoPdf({
            gradoId,
            seccionId,
            docenteId
        });
        res.set({
            "Content-Type": "application/pdf",
            "Content-Disposition": `attachment; filename="${nombreArchivo}"`,
            "Access-Control-Expose-Headers": "Content-Disposition",
            "Content-Length": buffer.length
        });
        return new _common.StreamableFile(buffer);
    }
    async listarPorSeccion(seccionId) {
        return this.service.listarPorSeccion(seccionId);
    }
    async descargarPdfSeccion(seccionId, res, docenteId) {
        const { buffer, nombreArchivo } = await this.service.generarHorarioSeccionPdf(seccionId, docenteId);
        res.set({
            "Content-Type": "application/pdf",
            "Content-Disposition": `attachment; filename="${nombreArchivo}"`,
            "Content-Length": buffer.length
        });
        return new _common.StreamableFile(buffer);
    }
    async proponerGrilla(seccionId, horaEntrada) {
        if (horaEntrada && !_constants1.REGEX_HORA_HH_MM.test(horaEntrada)) {
            throw new _common.BadRequestException(_constants1.MENSAJES_HORARIOS.FORMATO_HORA_INVALIDO);
        }
        return this.service.proponerGrilla(seccionId, horaEntrada);
    }
    async proponerConIa(seccionId, dto) {
        return this.service.proponerConIa(seccionId, dto);
    }
    async copiar(origenId, destinoId, usuario, clientInfo) {
        return this.service.copiar(origenId, destinoId, usuario.id, clientInfo.ip);
    }
    async miHorario(usuario) {
        return this.service.miHorario(usuario.personaId);
    }
    async descargarMiHorarioPdf(usuario, res) {
        const { buffer, nombreArchivo } = await this.service.generarMiHorarioPdf(usuario.personaId);
        res.set({
            "Content-Type": "application/pdf",
            "Content-Disposition": `attachment; filename="${nombreArchivo}"`,
            "Content-Length": buffer.length
        });
        return new _common.StreamableFile(buffer);
    }
    async horarioDeEstudiante(estudianteId, usuario) {
        return this.service.horarioDeEstudiante(estudianteId, usuario);
    }
    async descargarPdfEstudiante(estudianteId, usuario, res) {
        const { buffer, nombreArchivo } = await this.service.generarHorarioEstudiantePdf(estudianteId, usuario);
        res.set({
            "Content-Type": "application/pdf",
            "Content-Disposition": `attachment; filename="${nombreArchivo}"`,
            "Content-Length": buffer.length
        });
        return new _common.StreamableFile(buffer);
    }
    constructor(service){
        this.service = service;
    }
};
_ts_decorate([
    (0, _common.Post)("seccion/:seccionId/bloques"),
    (0, _decorators.MenuAccess)(_constants.MENU_HORARIOS),
    (0, _swagger.ApiOperation)({
        summary: "Crear un nuevo bloque de horario para una sección"
    }),
    (0, _swagger.ApiParam)({
        name: "seccionId",
        description: "UUID de la sección escolar"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        description: "Bloque registrado exitosamente",
        type: _dto.BloqueMutacionResponseDto
    }),
    _ts_param(0, (0, _common.Param)("seccionId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.CreateBloqueHorarioDto === "undefined" ? Object : _dto.CreateBloqueHorarioDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], HorariosController.prototype, "crearBloque", null);
_ts_decorate([
    (0, _common.Post)("seccion/:seccionId/bloques/lote"),
    (0, _decorators.MenuAccess)(_constants.MENU_HORARIOS),
    (0, _swagger.ApiOperation)({
        summary: "Guardar múltiples bloques de horario en lote (ideal tras propuesta IA/drag & drop)"
    }),
    (0, _swagger.ApiParam)({
        name: "seccionId",
        description: "UUID de la sección escolar"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        description: "Bloques guardados en lote exitosamente",
        type: _dto.BloquesLoteResponseDto
    }),
    _ts_param(0, (0, _common.Param)("seccionId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.CrearBloquesLoteDto === "undefined" ? Object : _dto.CrearBloquesLoteDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], HorariosController.prototype, "crearBloquesLote", null);
_ts_decorate([
    (0, _common.Patch)("bloques/:id"),
    (0, _decorators.MenuAccess)(_constants.MENU_HORARIOS),
    (0, _swagger.ApiOperation)({
        summary: "Actualizar un bloque de horario existente"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID del bloque de horario a modificar"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Bloque actualizado exitosamente",
        type: _dto.BloqueMutacionResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.UpdateBloqueHorarioDto === "undefined" ? Object : _dto.UpdateBloqueHorarioDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], HorariosController.prototype, "actualizarBloque", null);
_ts_decorate([
    (0, _common.Delete)("bloques/:id"),
    (0, _decorators.MenuAccess)(_constants.MENU_HORARIOS),
    (0, _swagger.ApiOperation)({
        summary: "Eliminar un bloque de horario"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID del bloque de horario a eliminar"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Bloque eliminado exitosamente"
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
], HorariosController.prototype, "eliminarBloque", null);
_ts_decorate([
    (0, _common.Get)("pdf"),
    (0, _decorators.MenuAccess)(_constants.MENU_HORARIOS, _constants.MENU_REPORTES),
    (0, _swagger.ApiOperation)({
        summary: "Descargar horarios semanales consolidados en PDF (todas las secciones o filtrados)"
    }),
    (0, _swagger.ApiQuery)({
        name: "gradoId",
        required: false,
        description: "UUID del grado escolar (opcional)"
    }),
    (0, _swagger.ApiQuery)({
        name: "seccionId",
        required: false,
        description: "UUID de la sección (opcional)"
    }),
    (0, _swagger.ApiQuery)({
        name: "docenteId",
        required: false,
        description: "UUID del docente (opcional)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Archivo PDF consolidado de horarios semanales"
    }),
    _ts_param(0, (0, _common.Res)({
        passthrough: true
    })),
    _ts_param(1, (0, _common.Query)("gradoId", new _common.ParseUUIDPipe({
        optional: true
    }))),
    _ts_param(2, (0, _common.Query)("seccionId", new _common.ParseUUIDPipe({
        optional: true
    }))),
    _ts_param(3, (0, _common.Query)("docenteId", new _common.ParseUUIDPipe({
        optional: true
    }))),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Response === "undefined" ? Object : Response,
        String,
        String,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], HorariosController.prototype, "descargarPdfConsolidado", null);
_ts_decorate([
    (0, _common.Get)("seccion/:seccionId"),
    (0, _swagger.ApiOperation)({
        summary: "Listar bloques de horario de una sección con resumen de horas vs plan"
    }),
    (0, _swagger.ApiParam)({
        name: "seccionId",
        description: "UUID de la sección escolar"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Listado de bloques de la sección y resumen de horas",
        type: _dto.ListarPorSeccionResponseDto
    }),
    _ts_param(0, (0, _common.Param)("seccionId", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], HorariosController.prototype, "listarPorSeccion", null);
_ts_decorate([
    (0, _common.Get)("seccion/:seccionId/pdf"),
    (0, _decorators.MenuAccess)(_constants.MENU_HORARIOS, _constants.MENU_REPORTES),
    (0, _swagger.ApiOperation)({
        summary: "Descargar el horario semanal de una sección en PDF"
    }),
    (0, _swagger.ApiParam)({
        name: "seccionId",
        description: "UUID de la sección escolar"
    }),
    (0, _swagger.ApiQuery)({
        name: "docenteId",
        required: false,
        description: "UUID del docente para filtrar los bloques de clase (opcional)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Archivo PDF del horario semanal"
    }),
    _ts_param(0, (0, _common.Param)("seccionId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Res)({
        passthrough: true
    })),
    _ts_param(2, (0, _common.Query)("docenteId", new _common.ParseUUIDPipe({
        optional: true
    }))),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof Response === "undefined" ? Object : Response,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], HorariosController.prototype, "descargarPdfSeccion", null);
_ts_decorate([
    (0, _common.Get)("seccion/:seccionId/grilla"),
    (0, _swagger.ApiOperation)({
        summary: "Proponer la grilla semanal de horario para una sección"
    }),
    (0, _swagger.ApiParam)({
        name: "seccionId",
        description: "UUID de la sección escolar"
    }),
    (0, _swagger.ApiQuery)({
        name: "horaEntrada",
        required: false,
        description: "Hora de entrada en formato HH:mm (opcional)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Grilla propuesta con bloques de clase y recesos",
        type: _dto.GrillaPropuestaResponseDto
    }),
    _ts_param(0, (0, _common.Param)("seccionId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Query)("horaEntrada")),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], HorariosController.prototype, "proponerGrilla", null);
_ts_decorate([
    (0, _common.Post)("seccion/:seccionId/proponer-ia"),
    (0, _decorators.MenuAccess)(_constants.MENU_HORARIOS),
    (0, _throttler.Throttle)({
        long: {
            limit: 10,
            ttl: 60000
        }
    }),
    (0, _swagger.ApiOperation)({
        summary: "Proponer distribución de cursos en la grilla usando IA + validador sin cruces"
    }),
    (0, _swagger.ApiParam)({
        name: "seccionId",
        description: "UUID de la sección escolar"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Propuesta de horario validada sin cruces lista para ajustar y guardar",
        type: _dto.PropuestaHorarioIaResponseDto
    }),
    _ts_param(0, (0, _common.Param)("seccionId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.ProponerHorarioIaDto === "undefined" ? Object : _dto.ProponerHorarioIaDto
    ]),
    _ts_metadata("design:returntype", Promise)
], HorariosController.prototype, "proponerConIa", null);
_ts_decorate([
    (0, _common.Post)("seccion/:destinoId/copiar-de/:origenId"),
    (0, _decorators.MenuAccess)(_constants.MENU_HORARIOS),
    (0, _swagger.ApiOperation)({
        summary: "Copiar el horario de una sección a otra del mismo grado"
    }),
    (0, _swagger.ApiParam)({
        name: "destinoId",
        description: "UUID de la sección destino"
    }),
    (0, _swagger.ApiParam)({
        name: "origenId",
        description: "UUID de la sección origen"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        description: "Horario copiado exitosamente con detalle de posibles conflictos",
        type: _dto.CopiarHorarioResponseDto
    }),
    _ts_param(0, (0, _common.Param)("origenId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Param)("destinoId", _common.ParseUUIDPipe)),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], HorariosController.prototype, "copiar", null);
_ts_decorate([
    (0, _common.Get)("mi-horario"),
    (0, _swagger.ApiOperation)({
        summary: "Consultar el horario semanal propio del docente autenticado"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Horario semanal del docente con bloques, sección, aula y color",
        type: _dto.MiHorarioResponseDto
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], HorariosController.prototype, "miHorario", null);
_ts_decorate([
    (0, _common.Get)("mi-horario/pdf"),
    (0, _swagger.ApiOperation)({
        summary: "Descargar el horario semanal propio del docente autenticado en PDF"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Archivo PDF del horario semanal del docente"
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_param(1, (0, _common.Res)({
        passthrough: true
    })),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], HorariosController.prototype, "descargarMiHorarioPdf", null);
_ts_decorate([
    (0, _common.Get)("estudiante/:estudianteId"),
    (0, _swagger.ApiOperation)({
        summary: "Consultar el horario semanal de la sección asignada a un estudiante"
    }),
    (0, _swagger.ApiParam)({
        name: "estudianteId",
        description: "UUID del estudiante a consultar"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Horario de la sección asignada al estudiante",
        type: _dto.HorarioEstudianteResponseDto
    }),
    _ts_param(0, (0, _common.Param)("estudianteId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], HorariosController.prototype, "horarioDeEstudiante", null);
_ts_decorate([
    (0, _common.Get)("estudiante/:estudianteId/pdf"),
    (0, _swagger.ApiOperation)({
        summary: "Descargar el horario semanal de la sección asignada a un estudiante en PDF"
    }),
    (0, _swagger.ApiParam)({
        name: "estudianteId",
        description: "UUID del estudiante a consultar"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Archivo PDF del horario semanal del estudiante"
    }),
    _ts_param(0, (0, _common.Param)("estudianteId", _common.ParseUUIDPipe)),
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
], HorariosController.prototype, "descargarPdfEstudiante", null);
HorariosController = _ts_decorate([
    (0, _swagger.ApiTags)("Horarios"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _swagger.ApiHeader)({
        name: _aniolectivo.HEADER_ANIO_ACADEMICO,
        required: false,
        description: "Año lectivo de trabajo. Si se omite, se opera con el año en curso."
    }),
    (0, _common.Controller)("horarios"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _horariosservice.HorariosService === "undefined" ? Object : _horariosservice.HorariosService
    ])
], HorariosController);

//# sourceMappingURL=horarios.controller.js.map