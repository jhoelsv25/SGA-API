"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "BiometricoController", {
    enumerable: true,
    get: function() {
        return BiometricoController;
    }
});
const _permisos = require("../../common/permisos");
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../../common/decorators");
const _constants = require("../equipos-acceso/constants");
const _dto = require("../equipos-acceso/dto");
const _equiposaccesoservice = require("../equipos-acceso/equipos-acceso.service");
const _biometricoservice = require("./biometrico.service");
const _dto1 = require("./dto");
const _usuariosrelojservice = require("./usuarios-reloj.service");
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
let BiometricoController = class BiometricoController {
    listarUsuariosReloj(query) {
        return this.usuariosReloj.listar(query);
    }
    // Antes de las rutas con parámetros, para que «resumen» no se tome como uno.
    resumenUsuariosReloj(query) {
        return this.usuariosReloj.resumen(query);
    }
    personasSinCodigo(query) {
        return this.usuariosReloj.personasSinCodigo(query);
    }
    async obtenerCodigo(personaId) {
        return this.service.obtenerCodigo(personaId);
    }
    async asignarCodigo(personaId, dto, usuario, clientInfo) {
        return this.service.asignarCodigo(personaId, dto, usuario.id, clientInfo.ip);
    }
    async quitarCodigo(personaId, usuario, clientInfo) {
        return this.service.quitarCodigo(personaId, usuario.id, clientInfo.ip);
    }
    async obtenerProgramacion() {
        return this.service.obtenerProgramacion();
    }
    async guardarProgramacion(dto, usuario, clientInfo) {
        return this.service.guardarProgramacion(dto, usuario.id, clientInfo.ip);
    }
    async listarSincronizaciones() {
        return this.service.listarSincronizaciones();
    }
    listarEquipos(estado) {
        return this.equiposService.findAll(_constants.ESTADOS_EQUIPO_ACCESO.find((e)=>e === estado), _constants.PLATAFORMA_AGENTE_BIOMETRICO);
    }
    async aprobarEquipo(id, dto, usuario, clientInfo) {
        await this.equiposService.asegurarEquipoAgente(id);
        return this.equiposService.autorizar(id, usuario.id, dto.vigenteHasta, clientInfo.ip);
    }
    async rechazarEquipo(id, dto, usuario, clientInfo) {
        await this.equiposService.asegurarEquipoAgente(id);
        return this.equiposService.rechazar(id, usuario.id, dto.motivo, clientInfo.ip);
    }
    async revocarEquipo(id, dto, usuario, clientInfo) {
        await this.equiposService.asegurarEquipoAgente(id);
        return this.equiposService.revocar(id, usuario.id, dto.motivo, clientInfo.ip);
    }
    constructor(service, equiposService, usuariosReloj){
        this.service = service;
        this.equiposService = equiposService;
        this.usuariosReloj = usuariosReloj;
    }
};
_ts_decorate([
    (0, _common.Get)("usuarios-reloj"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _permisos.Permiso)("permiso.biometrico.usuarios"),
    (0, _swagger.ApiOperation)({
        summary: "Usuarios del reloj cruzados con las personas del SGA (por código biométrico)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto1.UsuariosRelojPaginadosResponseDto
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto1.ListarUsuariosRelojQueryDto === "undefined" ? Object : _dto1.ListarUsuariosRelojQueryDto
    ]),
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], BiometricoController.prototype, "listarUsuariosReloj", null);
_ts_decorate([
    (0, _common.Get)("usuarios-reloj/resumen"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _permisos.Permiso)("permiso.biometrico.usuarios"),
    (0, _swagger.ApiOperation)({
        summary: "Totales de usuarios del reloj por estado y personal sin código"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto1.ResumenUsuariosRelojResponseDto
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto1.ResumenUsuariosRelojQueryDto === "undefined" ? Object : _dto1.ResumenUsuariosRelojQueryDto
    ]),
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], BiometricoController.prototype, "resumenUsuariosReloj", null);
_ts_decorate([
    (0, _common.Get)("personas-sin-codigo"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _permisos.Permiso)("permiso.biometrico.usuarios"),
    (0, _swagger.ApiOperation)({
        summary: "Personal vigente (docentes y administrativos) sin código biométrico"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto1.PersonasSinCodigoPaginadasResponseDto
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto1.ListarPersonasSinCodigoQueryDto === "undefined" ? Object : _dto1.ListarPersonasSinCodigoQueryDto
    ]),
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], BiometricoController.prototype, "personasSinCodigo", null);
_ts_decorate([
    (0, _common.Get)("personas/:personaId/codigo"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _permisos.Permiso)("permiso.biometrico.codigos"),
    (0, _swagger.ApiOperation)({
        summary: "Consultar el código biométrico de una persona"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto1.CodigoBiometricoResponseDto
    }),
    _ts_param(0, (0, _common.Param)("personaId", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], BiometricoController.prototype, "obtenerCodigo", null);
_ts_decorate([
    (0, _common.Put)("personas/:personaId/codigo"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _permisos.Permiso)("permiso.biometrico.codigos"),
    (0, _swagger.ApiOperation)({
        summary: "Asignar el código biométrico (ID del reloj) a una persona"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto1.CodigoBiometricoResponseDto
    }),
    _ts_param(0, (0, _common.Param)("personaId", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto1.AsignarCodigoBiometricoDto === "undefined" ? Object : _dto1.AsignarCodigoBiometricoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], BiometricoController.prototype, "asignarCodigo", null);
_ts_decorate([
    (0, _common.Delete)("personas/:personaId/codigo"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _permisos.Permiso)("permiso.biometrico.codigos"),
    (0, _swagger.ApiOperation)({
        summary: "Quitar el código biométrico de una persona"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto1.CodigoBiometricoResponseDto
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
], BiometricoController.prototype, "quitarCodigo", null);
_ts_decorate([
    (0, _common.Get)("programacion"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _permisos.Permiso)("permiso.biometrico.consultar"),
    (0, _swagger.ApiOperation)({
        summary: "Horas en que el programa del reloj debe sincronizar"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto1.ProgramacionResponseDto
    }),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], BiometricoController.prototype, "obtenerProgramacion", null);
_ts_decorate([
    (0, _common.Put)("programacion"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _permisos.Permiso)("permiso.biometrico.programar"),
    (0, _swagger.ApiOperation)({
        summary: "Guardar las horas de sincronización (reemplaza la lista completa)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto1.ProgramacionResponseDto
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto1.GuardarProgramacionDto === "undefined" ? Object : _dto1.GuardarProgramacionDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], BiometricoController.prototype, "guardarProgramacion", null);
_ts_decorate([
    (0, _common.Get)("sincronizaciones"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _permisos.Permiso)("permiso.biometrico.consultar"),
    (0, _swagger.ApiOperation)({
        summary: "Última sincronización de cada reloj"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: [
            _dto1.SincronizacionRelojResponseDto
        ]
    }),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", Promise)
], BiometricoController.prototype, "listarSincronizaciones", null);
_ts_decorate([
    (0, _common.Get)("equipos"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _permisos.Permiso)("permiso.biometrico.equipos"),
    (0, _swagger.ApiOperation)({
        summary: "Listar los equipos del programa del reloj (agente biométrico)"
    }),
    (0, _swagger.ApiQuery)({
        name: "estado",
        required: false,
        enum: _constants.ESTADOS_EQUIPO_ACCESO
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: [
            _dto.EquipoAccesoResponseDto
        ]
    }),
    _ts_param(0, (0, _common.Query)("estado", new _common.ParseIntPipe({
        optional: true
    }))),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Number
    ]),
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], BiometricoController.prototype, "listarEquipos", null);
_ts_decorate([
    (0, _common.Post)("equipos/:id/aprobar"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _permisos.Permiso)("permiso.biometrico.equipos"),
    (0, _swagger.ApiOperation)({
        summary: "Aprobar un equipo del agente (vigencia opcional)"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        type: _dto.EquipoAccesoResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.AutorizarEquipoAccesoDto === "undefined" ? Object : _dto.AutorizarEquipoAccesoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], BiometricoController.prototype, "aprobarEquipo", null);
_ts_decorate([
    (0, _common.Post)("equipos/:id/rechazar"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _permisos.Permiso)("permiso.biometrico.equipos"),
    (0, _swagger.ApiOperation)({
        summary: "Rechazar la solicitud de un equipo del agente"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        type: _dto.EquipoAccesoResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.MotivoEquipoAccesoDto === "undefined" ? Object : _dto.MotivoEquipoAccesoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], BiometricoController.prototype, "rechazarEquipo", null);
_ts_decorate([
    (0, _common.Post)("equipos/:id/revocar"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _permisos.Permiso)("permiso.biometrico.equipos"),
    (0, _swagger.ApiOperation)({
        summary: "Revocar un equipo aprobado del agente"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        type: _dto.EquipoAccesoResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.MotivoEquipoAccesoDto === "undefined" ? Object : _dto.MotivoEquipoAccesoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], BiometricoController.prototype, "revocarEquipo", null);
BiometricoController = _ts_decorate([
    (0, _swagger.ApiTags)("Biométrico (RF-022)"),
    (0, _common.Controller)("biometrico"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _biometricoservice.BiometricoService === "undefined" ? Object : _biometricoservice.BiometricoService,
        typeof _equiposaccesoservice.EquiposAccesoService === "undefined" ? Object : _equiposaccesoservice.EquiposAccesoService,
        typeof _usuariosrelojservice.UsuariosRelojService === "undefined" ? Object : _usuariosrelojservice.UsuariosRelojService
    ])
], BiometricoController);

//# sourceMappingURL=biometrico.controller.js.map