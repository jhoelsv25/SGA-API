"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PlanificacionSesionesModule", {
    enumerable: true,
    get: function() {
        return PlanificacionSesionesModule;
    }
});
const _catalogosmodule = require("../catalogos/catalogos.module");
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _institucionmodule = require("../institucion/institucion.module");
const _variablessistemamodule = require("../variables-sistema/variables-sistema.module");
const _notificacionesmodule = require("../notificaciones/notificaciones.module");
const _catalogocurricularaltascontroller = require("./controllers/catalogo-curricular-altas.controller");
const _catalogocurricularaltasservice = require("./services/catalogo-curricular-altas.service");
const _catalogocurricularcontroller = require("./controllers/catalogo-curricular.controller");
const _catalogocurricularservice = require("./services/catalogo-curricular.service");
const _planificacionsesionescontroller = require("./controllers/planificacion-sesiones.controller");
const _planificacioniaservice = require("./services/planificacion-ia.service");
const _planificacionsesionesservice = require("./services/planificacion-sesiones.service");
const _repositories = require("./repositories");
const _supervisionplanificacioncontroller = require("./controllers/supervision-planificacion.controller");
const _supervisionplanificacionservice = require("./services/supervision-planificacion.service");
const _cierrebimestremodule = require("../cierre-bimestre/cierre-bimestre.module");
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
let PlanificacionSesionesModule = class PlanificacionSesionesModule {
};
PlanificacionSesionesModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _catalogosmodule.CatalogosModule,
            _cierrebimestremodule.CierreBimestreModule,
            _notificacionesmodule.NotificacionesModule,
            _institucionmodule.InstitucionModule,
            _variablessistemamodule.VariablesSistemaModule
        ],
        controllers: [
            _catalogocurricularcontroller.CatalogoCurricularController,
            _catalogocurricularaltascontroller.CatalogoCurricularAltasController,
            _planificacionsesionescontroller.PlanificacionSesionesController,
            _supervisionplanificacioncontroller.SupervisionPlanificacionController
        ],
        providers: [
            _repositories.PlanificacionSesionesRepository,
            _catalogocurricularservice.CatalogoCurricularService,
            _repositories.CatalogoCurricularAltasRepository,
            _catalogocurricularaltasservice.CatalogoCurricularAltasService,
            _planificacioniaservice.PlanificacionIaService,
            _planificacionsesionesservice.PlanificacionSesionesService,
            _supervisionplanificacionservice.SupervisionPlanificacionService,
            _auditservice.AuditService
        ],
        exports: [
            _planificacionsesionesservice.PlanificacionSesionesService
        ]
    })
], PlanificacionSesionesModule);

//# sourceMappingURL=planificacion-sesiones.module.js.map