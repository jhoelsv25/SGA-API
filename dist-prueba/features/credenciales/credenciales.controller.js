"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CredencialesController", {
    enumerable: true,
    get: function() {
        return CredencialesController;
    }
});
const _permisos = require("../../common/permisos");
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../../common/decorators");
const _dto = require("./dto");
const _credencialesservice = require("./credenciales.service");
const _accesocredencialutil = require("./utils/acceso-credencial.util");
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
let CredencialesController = class CredencialesController {
    async reemitir(dto, user, clientInfo) {
        return this.credencialesService.reemitir(dto, user.id, clientInfo.ip);
    }
    async cambiarPinPersona(personaId, dto, user, clientInfo) {
        return this.credencialesService.cambiarPin(dto, personaId, user.id, clientInfo.ip);
    }
    async desbloquearPin(personaId, user, clientInfo) {
        return this.credencialesService.desbloquearPin(personaId, user.id, clientInfo.ip);
    }
    async miCarne(user) {
        return this.credencialesService.obtenerCarne(user.personaId);
    }
    async obtenerCarne(personaId, user) {
        (0, _accesocredencialutil.exigirAccesoACredencial)(user, personaId);
        return this.credencialesService.obtenerCarne(personaId);
    }
    async descargarCarnePdf(personaId, user, res) {
        (0, _accesocredencialutil.exigirAccesoACredencial)(user, personaId);
        const buffer = await this.credencialesService.generarCarnePdf(personaId);
        res.setHeader("Content-Type", "application/pdf");
        res.setHeader("Content-Disposition", `inline; filename="carnet-${personaId}.pdf"`);
        res.setHeader("Content-Length", buffer.length.toString());
        res.end(buffer);
    }
    async descargarCarnesSeccionPdf(seccionId, res) {
        const buffer = await this.credencialesService.generarCarnesSeccionPdf(seccionId);
        res.setHeader("Content-Type", "application/pdf");
        res.setHeader("Content-Disposition", `inline; filename="carnes-seccion-${seccionId}.pdf"`);
        res.setHeader("Content-Length", buffer.length.toString());
        res.end(buffer);
    }
    async descargarCarnesDocentesPdf(res) {
        const buffer = await this.credencialesService.generarCarnesDocentesPdf();
        res.setHeader("Content-Type", "application/pdf");
        res.setHeader("Content-Disposition", `inline; filename="carnes-docentes.pdf"`);
        res.setHeader("Content-Length", buffer.length.toString());
        res.end(buffer);
    }
    async obtenerActiva(personaId, user) {
        (0, _accesocredencialutil.exigirAccesoACredencial)(user, personaId);
        return this.credencialesService.obtenerActiva(personaId);
    }
    constructor(credencialesService){
        this.credencialesService = credencialesService;
    }
};
_ts_decorate([
    (0, _common.Post)("reemitir"),
    (0, _permisos.Permiso)("permiso.carnes.reemitir"),
    (0, _common.HttpCode)(_common.HttpStatus.OK),
    (0, _swagger.ApiOperation)({
        summary: "Anular credencial anterior por pérdida/deterioro y emitir una nueva",
        description: "Anula la credencial activa con motivo y genera un nuevo código. El PIN se conserva; si la anterior no tenía, se genera uno que se muestra una sola vez."
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.CredencialResponseDto
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.ReemitirCredencialDto === "undefined" ? Object : _dto.ReemitirCredencialDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], CredencialesController.prototype, "reemitir", null);
_ts_decorate([
    (0, _common.Patch)("personas/:personaId/pin"),
    (0, _permisos.Permiso)("permiso.pin.cambiar"),
    (0, _swagger.ApiOperation)({
        summary: "Cambiar o restablecer el PIN de marcación de una persona (solo Soporte TI)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "PIN actualizado correctamente"
    }),
    _ts_param(0, (0, _common.Param)("personaId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.CambiarPinDto === "undefined" ? Object : _dto.CambiarPinDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], CredencialesController.prototype, "cambiarPinPersona", null);
_ts_decorate([
    (0, _common.Post)("personas/:personaId/pin/desbloquear"),
    (0, _permisos.Permiso)("permiso.pin.cambiar"),
    (0, _common.HttpCode)(_common.HttpStatus.OK),
    (0, _swagger.ApiOperation)({
        summary: "Levantar el bloqueo por PIN errado (solo Soporte TI)"
    }),
    _ts_param(0, (0, _common.Param)("personaId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], CredencialesController.prototype, "desbloquearPin", null);
_ts_decorate([
    (0, _common.Get)("mi-carne"),
    (0, _swagger.ApiOperation)({
        summary: "Carné virtual de quien inició sesión, con el QR para marcar en el kiosko"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.CarneDatosDto
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], CredencialesController.prototype, "miCarne", null);
_ts_decorate([
    (0, _common.Get)("personas/:personaId/carne"),
    (0, _swagger.ApiOperation)({
        summary: "Obtener datos completos para la emisión o impresión del carné con QR"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.CarneDatosDto
    }),
    _ts_param(0, (0, _common.Param)("personaId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], CredencialesController.prototype, "obtenerCarne", null);
_ts_decorate([
    (0, _common.Get)("personas/:personaId/carne/pdf"),
    (0, _swagger.ApiOperation)({
        summary: "Descargar o previsualizar el Carné Oficial con QR en PDF estándar PVC"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Buffer del archivo PDF del carné PVC"
    }),
    _ts_param(0, (0, _common.Param)("personaId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _common.Res)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], CredencialesController.prototype, "descargarCarnePdf", null);
_ts_decorate([
    (0, _common.Get)("secciones/:seccionId/carnes/pdf"),
    (0, _permisos.Permiso)("permiso.carnes.imprimir"),
    (0, _swagger.ApiOperation)({
        summary: "Descargar en PDF A4 los carnés con QR de toda una sección listos para impresión",
        description: "Genera una planilla A4 con cuadrícula de 8 carnés por hoja con guías de corte punteadas."
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Buffer del archivo PDF A4 con los carnés de la sección"
    }),
    _ts_param(0, (0, _common.Param)("seccionId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Res)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], CredencialesController.prototype, "descargarCarnesSeccionPdf", null);
_ts_decorate([
    (0, _common.Get)("docentes/carnes/pdf"),
    (0, _permisos.Permiso)("permiso.carnes.imprimir"),
    (0, _swagger.ApiOperation)({
        summary: "Descargar en PDF A4 los carnés con QR de todo el personal docente activo",
        description: "Genera una planilla A4 con cuadrícula de 8 carnés por hoja con guías de corte punteadas."
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Buffer del archivo PDF A4 con los carnés de los docentes"
    }),
    _ts_param(0, (0, _common.Res)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Response === "undefined" ? Object : Response
    ]),
    _ts_metadata("design:returntype", Promise)
], CredencialesController.prototype, "descargarCarnesDocentesPdf", null);
_ts_decorate([
    (0, _common.Get)("personas/:personaId"),
    (0, _swagger.ApiOperation)({
        summary: "Consultar la credencial activa de una persona"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.CredencialResponseDto
    }),
    _ts_param(0, (0, _common.Param)("personaId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser
    ]),
    _ts_metadata("design:returntype", Promise)
], CredencialesController.prototype, "obtenerActiva", null);
CredencialesController = _ts_decorate([
    (0, _swagger.ApiTags)("Comunidad - Credenciales de Marcación"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _common.Controller)("credenciales"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _credencialesservice.CredencialesService === "undefined" ? Object : _credencialesservice.CredencialesService
    ])
], CredencialesController);

//# sourceMappingURL=credenciales.controller.js.map