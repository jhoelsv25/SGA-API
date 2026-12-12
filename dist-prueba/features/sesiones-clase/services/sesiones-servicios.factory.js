"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "inicializarSubServiciosSesiones", {
    enumerable: true,
    get: function() {
        return inicializarSubServiciosSesiones;
    }
});
const _sesionescicloservice = require("./sesiones-ciclo.service");
const _sesionescontextohelper = require("./sesiones-contexto.helper");
const _sesionesfirmasservice = require("./sesiones-firmas.service");
const _sesionesiaservice = require("./sesiones-ia.service");
const _sesionesjustificacionesservice = require("./sesiones-justificaciones.service");
const _sesionespanelservice = require("./sesiones-panel.service");
function inicializarSubServiciosSesiones(deps, inyectados = {}) {
    const ctx = new _sesionescontextohelper.SesionesContextoHelper(deps.repository, deps.aniosService, deps.consolidadoService, deps.variablesService);
    const cicloSvc = inyectados.cicloSvc ?? new _sesionescicloservice.SesionesCicloService(deps.repository, deps.aniosService, deps.calendarioService, deps.auditService, ctx, deps.notificacionesService, deps.variablesService, deps.cacheService);
    const iaSvc = inyectados.iaSvc ?? new _sesionesiaservice.SesionesIaService(deps.repository, deps.aniosService, ctx, deps.aulaVirtualService, deps.iaService, deps.cacheService);
    const firmasSvc = inyectados.firmasSvc ?? new _sesionesfirmasservice.SesionesFirmasService(deps.repository, deps.equiposService, deps.marcacionesService, deps.auditService, ctx, cicloSvc, iaSvc, deps.cacheService, deps.planificacionesService);
    const panelSvc = inyectados.panelSvc ?? new _sesionespanelservice.SesionesPanelService(deps.repository, deps.auditService, ctx, cicloSvc, deps.notificacionesService, deps.variablesService);
    const justificacionesSvc = inyectados.justificacionesSvc ?? new _sesionesjustificacionesservice.SesionesJustificacionesService(deps.repository, deps.auditService, ctx, deps.catalogos, deps.notificacionesService);
    return {
        cicloSvc,
        iaSvc,
        firmasSvc,
        panelSvc,
        justificacionesSvc
    };
}

//# sourceMappingURL=sesiones-servicios.factory.js.map