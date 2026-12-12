"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AniosAcademicosController", {
    enumerable: true,
    get: function() {
        return AniosAcademicosController;
    }
});
const _permisos = require("../../common/permisos");
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../../common/decorators");
const _aniosservice = require("./anios.service");
const _dto = require("./dto");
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
let AniosAcademicosController = class AniosAcademicosController {
    // Todos los perfiles lo necesitan para elegir el año de trabajo en el encabezado
    findAll() {
        return this.aniosService.findAll();
    }
    findEnCurso() {
        return this.aniosService.findEnCurso();
    }
    findById(id) {
        return this.aniosService.findById(id);
    }
    create(dto, user, clientInfo) {
        return this.aniosService.create(dto, user.id, clientInfo.ip);
    }
    update(id, dto, user, clientInfo) {
        return this.aniosService.update(id, dto, user.id, clientInfo.ip);
    }
    guardarBimestres(id, dto, user, clientInfo) {
        return this.aniosService.guardarBimestres(id, dto.bimestres, user.id, clientInfo.ip);
    }
    iniciar(id, user, clientInfo) {
        return this.aniosService.iniciar(id, user.id, clientInfo.ip);
    }
    cerrar(id, user, clientInfo) {
        return this.aniosService.cerrar(id, user.id, clientInfo.ip);
    }
    reabrir(id, dto, user, clientInfo) {
        return this.aniosService.reabrir(id, dto, user.id, clientInfo.ip);
    }
    iniciarBimestre(id, bimestreId, user, clientInfo) {
        return this.aniosService.iniciarBimestre(id, bimestreId, user.id, clientInfo.ip);
    }
    cerrarBimestre(id, bimestreId, user, clientInfo) {
        return this.aniosService.cerrarBimestre(id, bimestreId, user.id, clientInfo.ip);
    }
    constructor(aniosService){
        this.aniosService = aniosService;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _swagger.ApiOperation)({
        summary: "Listar años escolares"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: [
            _dto.AnioAcademicoResponseDto
        ]
    }),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], AniosAcademicosController.prototype, "findAll", null);
_ts_decorate([
    (0, _common.Get)("en-curso"),
    (0, _swagger.ApiOperation)({
        summary: "Año escolar vigente: en curso o, si no hay, el reabierto"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.AnioAcademicoResponseDto
    }),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], AniosAcademicosController.prototype, "findEnCurso", null);
_ts_decorate([
    (0, _common.Get)(":id"),
    (0, _permisos.Permiso)("permiso.anio_escolar.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Detalle de un año escolar con sus bimestres"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.AnioAcademicoResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String
    ]),
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], AniosAcademicosController.prototype, "findById", null);
_ts_decorate([
    (0, _common.Post)(),
    (0, _permisos.Permiso)("permiso.anio_escolar.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Crear el año escolar, con sus 4 bimestres si se envían las fechas"
    }),
    (0, _swagger.ApiResponse)({
        status: 201,
        type: _dto.AnioAcademicoResponseDto
    }),
    _ts_param(0, (0, _common.Body)()),
    _ts_param(1, (0, _decorators.CurrentUser)()),
    _ts_param(2, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dto.CreateAnioAcademicoDto === "undefined" ? Object : _dto.CreateAnioAcademicoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], AniosAcademicosController.prototype, "create", null);
_ts_decorate([
    (0, _common.Patch)(":id"),
    (0, _permisos.Permiso)("permiso.anio_escolar.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Ajustar denominación o fechas de un año planificado"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.AnioAcademicoResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.UpdateAnioAcademicoDto === "undefined" ? Object : _dto.UpdateAnioAcademicoDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], AniosAcademicosController.prototype, "update", null);
_ts_decorate([
    (0, _common.Put)(":id/bimestres"),
    (0, _permisos.Permiso)("permiso.anio_escolar.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Completar o corregir las fechas de los 4 bimestres"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.AnioAcademicoResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.GuardarBimestresDto === "undefined" ? Object : _dto.GuardarBimestresDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], AniosAcademicosController.prototype, "guardarBimestres", null);
_ts_decorate([
    (0, _common.Post)(":id/iniciar"),
    (0, _permisos.Permiso)("permiso.anio_escolar.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Iniciar el año escolar"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.AnioAcademicoResponseDto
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
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], AniosAcademicosController.prototype, "iniciar", null);
_ts_decorate([
    (0, _common.Post)(":id/cerrar"),
    (0, _permisos.Permiso)("permiso.anio_escolar.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Cerrar el año escolar cuando sus 4 bimestres están cerrados"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.AnioAcademicoResponseDto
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
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], AniosAcademicosController.prototype, "cerrar", null);
_ts_decorate([
    (0, _common.Post)(":id/reabrir"),
    (0, _permisos.Permiso)("permiso.anio_escolar.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Reabrir un año cerrado, con motivo y fecha límite"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.AnioAcademicoResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Body)()),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        typeof _dto.ReabrirAnioDto === "undefined" ? Object : _dto.ReabrirAnioDto,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], AniosAcademicosController.prototype, "reabrir", null);
_ts_decorate([
    (0, _common.Post)(":id/bimestres/:bimestreId/iniciar"),
    (0, _permisos.Permiso)("permiso.anio_escolar.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Iniciar un bimestre, en orden y uno a la vez"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.BimestreResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Param)("bimestreId", _common.ParseUUIDPipe)),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], AniosAcademicosController.prototype, "iniciarBimestre", null);
_ts_decorate([
    (0, _common.Post)(":id/bimestres/:bimestreId/cerrar"),
    (0, _permisos.Permiso)("permiso.anio_escolar.administrar"),
    (0, _swagger.ApiOperation)({
        summary: "Cerrar el bimestre en curso"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        type: _dto.BimestreResponseDto
    }),
    _ts_param(0, (0, _common.Param)("id", _common.ParseUUIDPipe)),
    _ts_param(1, (0, _common.Param)("bimestreId", _common.ParseUUIDPipe)),
    _ts_param(2, (0, _decorators.CurrentUser)()),
    _ts_param(3, (0, _decorators.ClientInfo)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        String,
        String,
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof ClientInfoData === "undefined" ? Object : ClientInfoData
    ]),
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], AniosAcademicosController.prototype, "cerrarBimestre", null);
AniosAcademicosController = _ts_decorate([
    (0, _swagger.ApiTags)("Año escolar"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _common.Controller)("anios-academicos"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _aniosservice.AniosAcademicosService === "undefined" ? Object : _aniosservice.AniosAcademicosService
    ])
], AniosAcademicosController);

//# sourceMappingURL=anios.controller.js.map