"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SesionesClaseController", {
    enumerable: true,
    get: function() {
        return SesionesClaseController;
    }
});
const _permisos = require("../../common/permisos");
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _platformexpress = require("@nestjs/platform-express");
const _throttler = require("@nestjs/throttler");
const _constants = require("../../common/constants");
const _decorators = require("../../common/decorators");
const _dto = require("./dto");
const _constants1 = require("./constants");
const _llavekioskodecorator = require("../equipos/decorators/llave-kiosko.decorator");
const _sesionesclaseservice = require("./sesiones-clase.service");
const _sesionescomentariosservice = require("./services/sesiones-comentarios.service");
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
/** El Director consulta la bandeja pero no aprueba ni rechaza (P-49). */ const ROLES_RESUELVEN_JUSTIFICACION = [
    "Subdirector",
    "Administrador"
];
let SesionesClaseController = class SesionesClaseController {
    // --- Kiosko de Sesiones (sin sesión de usuario; el equipo firma cada pedido)
    async sesionesEnKiosko(llave, dto) {
        return this.service.sesionesEnKiosko(llave, dto);
    }
    async firmarIngreso(llave, id, dto, clientInfo) {
        return this.service.firmarIngreso(llave, id, dto, clientInfo.ip);
    }
    async firmarSalida(llave, id, dto, clientInfo) {
        return this.service.firmarSalida(llave, id, dto, clientInfo.ip);
    }
    // --- Subdirección
    async panelDeHoy() {
        return this.service.panelDeHoy();
    }
    async panelDeRango(query) {
        return this.service.panelDeRango(query.desde, query.hasta);
    }
    async contingenciaDisponible(usuario) {
        return this.service.contingenciaDisponible(usuario);
    }
    async edicionTemaDisponible(usuario) {
        return this.service.edicionTemaDisponible(usuario);
    }
    async firmarPorContingencia(id, dto, usuario, clientInfo) {
        return this.service.firmarPorContingencia(id, dto, usuario, clientInfo.ip);
    }
    async sesionesSinSalida() {
        return this.service.sesionesSinSalida();
    }
    async registrarSalidaReal(id, dto, usuario, clientInfo) {
        return this.service.registrarSalidaReal(id, dto, usuario, clientInfo.ip);
    }
    async justificaciones(filtros) {
        return this.service.justificacionesSolicitadas(filtros);
    }
    async motivosJustificacion() {
        return this.service.motivosJustificacion();
    }
    // Debe ir antes de «justificaciones/:id» para que «historial» no se lea como un identificador
    async historialJustificaciones(filtros) {
        return this.service.historialJustificaciones(filtros);
    }
    async detalleJustificacion(id) {
        return this.service.detalleSolicitud(id);
    }
    async asignarReemplazo(id, dto, usuario, clientInfo) {
        return this.service.asignarReemplazo(id, dto, usuario.id, clientInfo.ip);
    }
    async aprobarJustificacion(id, dto, usuario, clientInfo) {
        return this.service.aprobarJustificacion(id, usuario.id, clientInfo.ip, dto, usuario.role);
    }
    async rechazarJustificacion(id, dto, usuario, clientInfo) {
        return this.service.rechazarJustificacion(id, dto, usuario.id, clientInfo.ip, usuario.role);
    }
    // --- Docente
    async miJornadaHoy(usuario) {
        return this.service.miJornadaHoy(usuario);
    }
    async firmarIngresoWeb(id, dto, usuario, clientInfo) {
        return this.service.firmarIngresoWeb(id, dto, usuario, clientInfo.ip);
    }
    async sugerirTema(id, dto, usuario) {
        return this.service.sugerirTema(id, dto, usuario);
    }
    async firmarSalidaWeb(id, usuario, clientInfo) {
        return this.service.firmarSalidaWeb(id, usuario, clientInfo.ip);
    }
    async misSesiones(query, usuario) {
        return this.service.misSesiones(usuario, query);
    }
    async comentariosDeSesion(id, usuario) {
        return this.comentarios.listar(id, usuario);
    }
    async comentarSesion(id, dto, usuario, clientInfo) {
        return this.comentarios.comentar(id, dto.texto, usuario, clientInfo.ip);
    }
    async corregirTema(id, dto, usuario, clientInfo) {
        return this.service.corregirTema(id, dto, usuario, clientInfo.ip);
    }
    async solicitarJustificacion(id, dto, usuario, clientInfo, archivo) {
        return this.service.solicitarJustificacion(id, dto, usuario, clientInfo.ip, archivo);
    }
    constructor(service, comentarios){
        this.service = service;
        this.comentarios = comentarios;
    }
};
_ts_decorate([
    (0, _decorators.Public)(),
    (0, _common.Post)("kiosko/sesiones"),
    (0, _common.HttpCode)(200),
    (0, _throttler.Throttle)({
        long: {
            limit: 60,
            ttl: 60000
        }
    }),
    (0, _llavekioskodecorator.FirmadoPorKiosko)(),
    (0, _swagger.ApiOperation)({
        summary: "Sesiones de hoy del docente (código + PIN)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.SesionesKioskoResponseDto
    }),
    _ts_param(0, (0, _llavekioskodecorator.LlaveKiosko)()),
    _ts_param(1, (0, _common.Body)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object,
        typeof _dto.CredencialesKioskoDto === "undefined" ? Object : _dto.CredencialesKioskoDto
    ]),
    _ts_metadata("design:returntype", Promise)
], SesionesClaseController.prototype, "sesionesEnKiosko", null);
_ts_decorate([
    (0, _decorators.Public)(),
    (0, _common.Post)("kiosko/:id/ingreso"),
    (0, _common.HttpCode)(200),
    (0, _throttler.Throttle)({
        long: {
            limit: 60,
            ttl: 60000
        }
    }),
    (0, _llavekioskodecorator.FirmadoPorKiosko)(),
    (0, _swagger.ApiOperation)({
        summary: "Firmar el ingreso de una sesión con su tema"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.FirmaSesionResponseDto
    }),
    _ts_param(0, (0, _llavekioskodecorator.LlaveKiosko)()),
    _ts_param(1, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(2, (0, _common.Body)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object,
        String,
        typeof _dto.FirmarIngresoDto === "undefined" ? Object : _dto.FirmarIngresoDto,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], SesionesClaseController.prototype, "firmarIngreso", null);
_ts_decorate([
    (0, _decorators.Public)(),
    (0, _common.Post)("kiosko/:id/salida"),
    (0, _common.HttpCode)(200),
    (0, _throttler.Throttle)({
        long: {
            limit: 60,
            ttl: 60000
        }
    }),
    (0, _llavekioskodecorator.FirmadoPorKiosko)(),
    (0, _swagger.ApiOperation)({
        summary: "Firmar la salida de una sesión"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.FirmaSesionResponseDto
    }),
    _ts_param(0, (0, _llavekioskodecorator.LlaveKiosko)()),
    _ts_param(1, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(2, (0, _common.Body)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object,
        String,
        typeof _dto.CredencialesKioskoDto === "undefined" ? Object : _dto.CredencialesKioskoDto,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], SesionesClaseController.prototype, "firmarSalida", null);
_ts_decorate([
    (0, _common.Get)("hoy"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_SESIONES_HOY),
    (0, _swagger.ApiOperation)({
        summary: "Panel en vivo de las sesiones de hoy, con alertas"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.PanelSesionesResponseDto
    }),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], SesionesClaseController.prototype, "panelDeHoy", null);
_ts_decorate([
    (0, _common.Get)("semana"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_SESIONES_HOY),
    (0, _swagger.ApiOperation)({
        summary: "Seguimiento de las sesiones de todo el colegio en un rango de fechas"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.PanelSesionesResponseDto
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.RangoSesionesQueryDto === "undefined" ? Object : _dto.RangoSesionesQueryDto
    ]),
    _ts_metadata("design:returntype", Promise)
], SesionesClaseController.prototype, "panelDeRango", null);
_ts_decorate([
    (0, _common.Get)("contingencia"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_SESIONES_HOY),
    (0, _swagger.ApiOperation)({
        summary: "Si mi rol puede firmar por contingencia"
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], SesionesClaseController.prototype, "contingenciaDisponible", null);
_ts_decorate([
    (0, _common.Get)("edicion-tema"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_MIS_SESIONES, _constants.MENU_SESIONES_HOY),
    (0, _swagger.ApiOperation)({
        summary: "Si mi rol puede corregir el tema de sesiones terminadas"
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], SesionesClaseController.prototype, "edicionTemaDisponible", null);
_ts_decorate([
    (0, _common.Post)(":id/contingencia"),
    (0, _common.HttpCode)(200),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_SESIONES_HOY),
    (0, _swagger.ApiOperation)({
        summary: "Firmar por el docente cuando el kiosko no funciona (rol habilitado)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.FirmaSesionResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.FirmaContingenciaDto === "undefined" ? Object : _dto.FirmaContingenciaDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], SesionesClaseController.prototype, "firmarPorContingencia", null);
_ts_decorate([
    (0, _common.Get)("sin-salida"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_SESIONES_HOY),
    (0, _permisos.Permiso)("permiso.sesiones.salida_real"),
    (0, _swagger.ApiOperation)({
        summary: "Sesiones que quedaron sin firma de salida"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: [
            _dto.SesionResponseDto
        ]
    }),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], SesionesClaseController.prototype, "sesionesSinSalida", null);
_ts_decorate([
    (0, _common.Patch)(":id/salida-real"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_SESIONES_HOY),
    (0, _permisos.Permiso)("permiso.sesiones.salida_real"),
    (0, _swagger.ApiOperation)({
        summary: "Registrar con sustento la hora real de una salida sin firma"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.FirmaSesionResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.SalidaRealDto === "undefined" ? Object : _dto.SalidaRealDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], SesionesClaseController.prototype, "registrarSalidaReal", null);
_ts_decorate([
    (0, _common.Get)("justificaciones"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_JUSTIFICACIONES_SESION),
    (0, _swagger.ApiOperation)({
        summary: "Bandeja de justificaciones por revisar, con antigüedad y filtros"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: [
            _dto.SolicitudJustificacionDto
        ]
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.FiltrosBandejaJustificacionesDto === "undefined" ? Object : _dto.FiltrosBandejaJustificacionesDto
    ]),
    _ts_metadata("design:returntype", Promise)
], SesionesClaseController.prototype, "justificaciones", null);
_ts_decorate([
    (0, _common.Get)("justificaciones/motivos"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_MIS_SESIONES, _constants.MENU_JUSTIFICACIONES_SESION),
    (0, _swagger.ApiOperation)({
        summary: "Catálogo de motivos de justificación"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: [
            _dto.MotivoJustificacionDto
        ]
    }),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], SesionesClaseController.prototype, "motivosJustificacion", null);
_ts_decorate([
    (0, _common.Get)("justificaciones/historial"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_JUSTIFICACIONES_SESION),
    (0, _swagger.ApiOperation)({
        summary: "Historial de justificaciones resueltas, con quién y con qué rol"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: [
            _dto.ResolucionJustificacionDto
        ]
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.FiltrosHistorialJustificacionesDto === "undefined" ? Object : _dto.FiltrosHistorialJustificacionesDto
    ]),
    _ts_metadata("design:returntype", Promise)
], SesionesClaseController.prototype, "historialJustificaciones", null);
_ts_decorate([
    (0, _common.Get)("justificaciones/:id"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_JUSTIFICACIONES_SESION),
    (0, _swagger.ApiOperation)({
        summary: "Detalle de una solicitud, con el contador de permisos personales"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.DetalleSolicitudJustificacionDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], SesionesClaseController.prototype, "detalleJustificacion", null);
_ts_decorate([
    (0, _common.Patch)(":id/reemplazo"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_SESIONES_HOY),
    (0, _swagger.ApiOperation)({
        summary: "Asignar un docente de reemplazo a una sesión sin firmar"
    }),
    (0, _swagger.ApiParam)({
        name: "id",
        description: "UUID de la sesión"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.SesionResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.ReemplazoSesionDto === "undefined" ? Object : _dto.ReemplazoSesionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], SesionesClaseController.prototype, "asignarReemplazo", null);
_ts_decorate([
    (0, _common.Patch)(":id/justificacion/aprobar"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_JUSTIFICACIONES_SESION),
    (0, _permisos.Permiso)("permiso.sesiones.resolver_justificacion"),
    (0, _swagger.ApiOperation)({
        summary: "Aprobar la justificación de una sesión no cumplida"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.MensajeSesionResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.AprobarJustificacionDto === "undefined" ? Object : _dto.AprobarJustificacionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], SesionesClaseController.prototype, "aprobarJustificacion", null);
_ts_decorate([
    (0, _common.Patch)(":id/justificacion/rechazar"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_JUSTIFICACIONES_SESION),
    (0, _permisos.Permiso)("permiso.sesiones.resolver_justificacion"),
    (0, _swagger.ApiOperation)({
        summary: "Rechazar la justificación con un comentario"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.MensajeSesionResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.RechazarJustificacionDto === "undefined" ? Object : _dto.RechazarJustificacionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], SesionesClaseController.prototype, "rechazarJustificacion", null);
_ts_decorate([
    (0, _common.Get)("mi-jornada-hoy"),
    (0, _permisos.Permiso)("permiso.sesiones.firmar"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _swagger.ApiOperation)({
        summary: "Sesiones de hoy del docente autenticado para firma rápida en header"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.MiJornadaHoyResponseDto
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], SesionesClaseController.prototype, "miJornadaHoy", null);
_ts_decorate([
    (0, _common.Post)(":id/ingreso"),
    (0, _common.HttpCode)(200),
    (0, _permisos.Permiso)("permiso.sesiones.firmar"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _swagger.ApiOperation)({
        summary: "Firmar ingreso de una sesión desde la web del docente"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.FirmaSesionResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.TemaSesionDto === "undefined" ? Object : _dto.TemaSesionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], SesionesClaseController.prototype, "firmarIngresoWeb", null);
_ts_decorate([
    (0, _common.Post)(":id/sugerir-tema"),
    (0, _common.HttpCode)(200),
    (0, _permisos.Permiso)("permiso.sesiones.firmar"),
    (0, _throttler.Throttle)({
        long: {
            limit: 10,
            ttl: 60000
        }
    }),
    (0, _swagger.ApiBearerAuth)(),
    (0, _swagger.ApiOperation)({
        summary: "Sugerir o pulir el tema de la sesión con IA"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.SugerirTemaResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.SugerirTemaDto === "undefined" ? Object : _dto.SugerirTemaDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], SesionesClaseController.prototype, "sugerirTema", null);
_ts_decorate([
    (0, _common.Post)(":id/salida"),
    (0, _common.HttpCode)(200),
    (0, _permisos.Permiso)("permiso.sesiones.firmar"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _swagger.ApiOperation)({
        summary: "Firmar salida de una sesión desde la web del docente"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.FirmaSesionResponseDto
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
], SesionesClaseController.prototype, "firmarSalidaWeb", null);
_ts_decorate([
    (0, _common.Get)("mis-sesiones"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _swagger.ApiOperation)({
        summary: "Historial de mis sesiones con totales"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.MisSesionesResponseDto
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.RangoSesionesQueryDto === "undefined" ? Object : _dto.RangoSesionesQueryDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], SesionesClaseController.prototype, "misSesiones", null);
_ts_decorate([
    (0, _common.Get)(":id/comentarios"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_MIS_SESIONES, _constants.MENU_SESIONES_HOY),
    (0, _swagger.ApiOperation)({
        summary: "Historial de comentarios del seguimiento de una sesión"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.ComentariosSesionResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], SesionesClaseController.prototype, "comentariosDeSesion", null);
_ts_decorate([
    (0, _common.Post)(":id/comentarios"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_MIS_SESIONES, _constants.MENU_SESIONES_HOY),
    (0, _swagger.ApiOperation)({
        summary: "Dejar un comentario en la sesión: los roles de sesion.roles_comentar_seguimiento y el docente de la sesión"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        type: _dto.ComentariosSesionResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.ComentarSesionDto === "undefined" ? Object : _dto.ComentarSesionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], SesionesClaseController.prototype, "comentarSesion", null);
_ts_decorate([
    (0, _common.Patch)(":id/tema"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_MIS_SESIONES, _constants.MENU_SESIONES_HOY),
    (0, _swagger.ApiOperation)({
        summary: "Corregir el tema: el docente hasta que termine la sesión; los roles de sesion.roles_edicion_tema_cerrado, siempre"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.SesionResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.TemaSesionDto === "undefined" ? Object : _dto.TemaSesionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], SesionesClaseController.prototype, "corregirTema", null);
_ts_decorate([
    (0, _common.Post)(":id/justificacion"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _decorators.MenuAccess)(_constants.MENU_MIS_SESIONES),
    (0, _common.UseInterceptors)((0, _platformexpress.FileInterceptor)("archivo", {
        limits: {
            fileSize: _constants1.JUSTIFICACION_ARCHIVO_MAX_BYTES + 1024 * 1024
        }
    })),
    (0, _swagger.ApiConsumes)("application/json", "multipart/form-data"),
    (0, _swagger.ApiOperation)({
        summary: "Solicitar la justificación de una sesión no cumplida"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        type: _dto.MensajeSesionResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_param(4, (0, _common.UploadedFile)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.SolicitarJustificacionDto === "undefined" ? Object : _dto.SolicitarJustificacionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData,
        typeof Express === "undefined" || typeof Express.Multer === "undefined" || typeof Express.Multer.File === "undefined" ? Object : Express.Multer.File
    ]),
    _ts_metadata("design:returntype", Promise)
], SesionesClaseController.prototype, "solicitarJustificacion", null);
SesionesClaseController = _ts_decorate([
    (0, _swagger.ApiTags)("Sesiones de clase"),
    (0, _common.Controller)("sesiones-clase"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _sesionesclaseservice.SesionesClaseService === "undefined" ? Object : _sesionesclaseservice.SesionesClaseService,
        typeof _sesionescomentariosservice.SesionesComentariosService === "undefined" ? Object : _sesionescomentariosservice.SesionesComentariosService
    ])
], SesionesClaseController);

//# sourceMappingURL=sesiones-clase.controller.js.map