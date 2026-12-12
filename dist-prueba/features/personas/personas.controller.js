"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PersonasController", {
    enumerable: true,
    get: function() {
        return PersonasController;
    }
});
const _permisos = require("../../common/permisos");
const _menualternativodecorator = require("../../common/decorators/menu-alternativo.decorator");
const _menurutasconstants = require("../../common/constants/menu-rutas.constants");
const _common = require("@nestjs/common");
const _platformexpress = require("@nestjs/platform-express");
const _swagger = require("@nestjs/swagger");
const _throttler = require("@nestjs/throttler");
const _decorators = require("../../common/decorators");
const _dto = require("./dto");
const _personasservice = require("./personas.service");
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
let PersonasController = class PersonasController {
    async findAll(query) {
        return this.personasService.findAll(query);
    }
    async obtenerResumen(query) {
        return this.personasService.obtenerResumen(query);
    }
    async search(query) {
        return this.personasService.search(query);
    }
    async findById(id) {
        return this.personasService.findById(id);
    }
    async findHistorialCritico(id) {
        return this.personasService.findHistorialCritico(id);
    }
    async leerDocumentoOcr(archivo, user, client) {
        return this.personasService.extraerDatosDocumentoOcr(archivo, user.id, client.ip);
    }
    async create(dto, user, client) {
        return this.personasService.create(dto, user.id, client.ip);
    }
    async update(id, dto, user, client) {
        return this.personasService.update(id, dto, user, client.ip);
    }
    async changeCargo(id, dto, user, client) {
        return this.personasService.changeCargo(id, dto.cargoId, dto.fechaInicio, user.id, client.ip);
    }
    async delete(id, user, client) {
        return this.personasService.delete(id, user.id, client.ip);
    }
    constructor(personasService){
        this.personasService = personasService;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _menualternativodecorator.MenuAlternativo)(_menurutasconstants.MENU_PERSONAS, _menurutasconstants.MENU_MARCACION_MANUAL),
    (0, _swagger.ApiOperation)({
        summary: "Listar personas del padrón único con paginación por cursor y filtros"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.PaginatedPersonasResponseDto
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.PersonaQueryDto === "undefined" ? Object : _dto.PersonaQueryDto
    ]),
    _ts_metadata("design:returntype", Promise)
], PersonasController.prototype, "findAll", null);
_ts_decorate([
    (0, _common.Get)("resumen"),
    (0, _swagger.ApiOperation)({
        summary: "Resumen de totales del padrón único de personas"
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.PersonaQueryDto === "undefined" ? Object : _dto.PersonaQueryDto
    ]),
    _ts_metadata("design:returntype", Promise)
], PersonasController.prototype, "obtenerResumen", null);
_ts_decorate([
    (0, _common.Get)("buscar"),
    (0, _swagger.ApiOperation)({
        summary: "Búsqueda preventiva de personas por documento o nombre antes de crear una ficha"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.SearchPersonaResultDto
    }),
    _ts_param(0, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.PersonaQueryDto === "undefined" ? Object : _dto.PersonaQueryDto
    ]),
    _ts_metadata("design:returntype", Promise)
], PersonasController.prototype, "search", null);
_ts_decorate([
    (0, _common.Get)(":id"),
    (0, _swagger.ApiOperation)({
        summary: "Obtener detalle de una persona por ID"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.PersonaResponseDto
    }),
    (0, _swagger.ApiResponse)({
        status: 404,
        description: "Persona no encontrada"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], PersonasController.prototype, "findById", null);
_ts_decorate([
    (0, _common.Get)(":id/historial-critico"),
    (0, _swagger.ApiOperation)({
        summary: "Consultar historial de correcciones de datos críticos de una persona",
        description: "Retorna la bitácora de modificaciones realizadas a los datos protegidos con motivo, autor y fecha."
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: [
            _dto.HistorialCorreccionCriticaDto
        ]
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", Promise)
], PersonasController.prototype, "findHistorialCritico", null);
_ts_decorate([
    (0, _common.Post)("ocr-documento"),
    (0, _common.HttpCode)(_common.HttpStatus.OK),
    (0, _throttler.Throttle)({
        long: {
            limit: 10,
            ttl: 60000
        }
    }),
    (0, _common.UseInterceptors)((0, _platformexpress.FileInterceptor)("archivo", {
        limits: {
            fileSize: 10 * 1024 * 1024
        }
    })),
    (0, _swagger.ApiConsumes)("multipart/form-data"),
    (0, _swagger.ApiOperation)({
        summary: "Extraer datos de DNI o documento de identidad desde imagen/PDF usando OCR"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.OcrDocumentoPersonaResponseDto
    }),
    _ts_param(0, (0, _common.UploadedFile)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Object,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], PersonasController.prototype, "leerDocumentoOcr", null);
_ts_decorate([
    (0, _common.Post)(),
    (0, _common.HttpCode)(_common.HttpStatus.CREATED),
    (0, _swagger.ApiOperation)({
        summary: "Registrar una persona (provisional o en padrón único)"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        type: _dto.PersonaResponseDto
    }),
    (0, _swagger.ApiResponse)({
        status: 400,
        description: "Datos inválidos o fecha futura"
    }),
    (0, _swagger.ApiResponse)({
        status: 409,
        description: "Documento o correo duplicado"
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.CreatePersonaDto === "undefined" ? Object : _dto.CreatePersonaDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], PersonasController.prototype, "create", null);
_ts_decorate([
    (0, _common.Patch)(":id"),
    (0, _swagger.ApiOperation)({
        summary: "Actualizar datos de una persona. Si es crítica y no provisional, exige rol Administrador y motivo"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.PersonaResponseDto
    }),
    (0, _swagger.ApiResponse)({
        status: 400,
        description: "Motivo requerido si se editan datos críticos"
    }),
    (0, _swagger.ApiResponse)({
        status: 403,
        description: "Rol no autorizado para corregir datos críticos"
    }),
    (0, _swagger.ApiResponse)({
        status: 404,
        description: "Persona no encontrada"
    }),
    (0, _swagger.ApiResponse)({
        status: 409,
        description: "Documento o correo duplicado"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.UpdatePersonaDto === "undefined" ? Object : _dto.UpdatePersonaDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], PersonasController.prototype, "update", null);
_ts_decorate([
    (0, _common.Patch)(":id/cargo"),
    (0, _swagger.ApiOperation)({
        summary: "Cambiar el cargo vigente de una persona: el cargo anterior termina y queda en el historial"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.CargoAsignadoResponseDto
    }),
    (0, _swagger.ApiResponse)({
        status: 404,
        description: "Persona o cargo no encontrado"
    }),
    (0, _swagger.ApiResponse)({
        status: 409,
        description: "La persona ya tiene vigente ese cargo"
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.ChangeCargoDto === "undefined" ? Object : _dto.ChangeCargoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", Promise)
], PersonasController.prototype, "changeCargo", null);
_ts_decorate([
    (0, _common.Delete)(":id"),
    (0, _swagger.ApiOperation)({
        summary: "Eliminar persona provisional (sin fichas, sin cuentas ni relaciones activas)"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Persona eliminada"
    }),
    (0, _swagger.ApiResponse)({
        status: 404,
        description: "Persona no encontrada"
    }),
    (0, _swagger.ApiResponse)({
        status: 409,
        description: "No se puede eliminar una persona con fichas o cuenta asociadas"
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
], PersonasController.prototype, "delete", null);
PersonasController = _ts_decorate([
    (0, _swagger.ApiTags)("Comunidad - Personas"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _permisos.Permiso)("permiso.personas.administrar"),
    (0, _menualternativodecorator.MenuAlternativo)(_menurutasconstants.MENU_PERSONAS),
    (0, _common.Controller)("personas"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _personasservice.PersonasService === "undefined" ? Object : _personasservice.PersonasService
    ])
], PersonasController);

//# sourceMappingURL=personas.controller.js.map