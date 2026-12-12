"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "DashboardController", {
    enumerable: true,
    get: function() {
        return DashboardController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _decorators = require("../../common/decorators");
const _dashboardservice = require("./dashboard.service");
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
let DashboardController = class DashboardController {
    async getResumen(user, filtros) {
        return this.dashboardService.getDashboardData(user, filtros);
    }
    constructor(dashboardService){
        this.dashboardService = dashboardService;
    }
};
_ts_decorate([
    (0, _common.Get)("resumen"),
    (0, _swagger.ApiOperation)({
        summary: "Obtener métricas, KPIs y gráficos del dashboard según el rol del usuario autenticado"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Métricas y datos analíticos del dashboard",
        type: _dto.DashboardResponseDto
    }),
    _ts_param(0, (0, _decorators.CurrentUser)()),
    _ts_param(1, (0, _common.Query)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof AuthenticatedUser === "undefined" ? Object : AuthenticatedUser,
        typeof _dto.DashboardFiltrosDto === "undefined" ? Object : _dto.DashboardFiltrosDto
    ]),
    _ts_metadata("design:returntype", Promise)
], DashboardController.prototype, "getResumen", null);
DashboardController = _ts_decorate([
    (0, _swagger.ApiTags)("Dashboard"),
    (0, _swagger.ApiBearerAuth)(),
    (0, _common.Controller)("dashboard"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dashboardservice.DashboardService === "undefined" ? Object : _dashboardservice.DashboardService
    ])
], DashboardController);

//# sourceMappingURL=dashboard.controller.js.map