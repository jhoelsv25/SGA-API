"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ConsolidadoDocenteModule", {
    enumerable: true,
    get: function() {
        return ConsolidadoDocenteModule;
    }
});
const _bullmq = require("@nestjs/bullmq");
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _queuesconstants = require("../../core/queues/queues.constants");
const _queuesmodule = require("../../core/queues/queues.module");
const _institucionmodule = require("../institucion/institucion.module");
const _notificacionesmodule = require("../notificaciones/notificaciones.module");
const _compromisosconsolidadocontroller = require("./controllers/compromisos-consolidado.controller");
const _compromisosconsolidadoservice = require("./services/compromisos-consolidado.service");
const _consolidadodocentecontroller = require("./controllers/consolidado-docente.controller");
const _consolidadodocenteservice = require("./services/consolidado-docente.service");
const _processors = require("./processors");
const _repositories = require("./repositories");
const _seguimientoreportescontroller = require("./controllers/seguimiento-reportes.controller");
const _seguimientoreportesservice = require("./services/seguimiento-reportes.service");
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
let ConsolidadoDocenteModule = class ConsolidadoDocenteModule {
};
ConsolidadoDocenteModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _queuesmodule.QueuesModule,
            _bullmq.BullModule.registerQueue({
                name: _queuesconstants.QUEUES.CONSOLIDADO_DOCENTE
            }),
            _notificacionesmodule.NotificacionesModule,
            _institucionmodule.InstitucionModule
        ],
        controllers: [
            _compromisosconsolidadocontroller.CompromisosConsolidadoController,
            _consolidadodocentecontroller.ConsolidadoDocenteController,
            _seguimientoreportescontroller.SeguimientoReportesController
        ],
        providers: [
            _repositories.ConsolidadoDocenteRepository,
            _repositories.CompromisosConsolidadoRepository,
            _repositories.SeguimientoReportesRepository,
            _consolidadodocenteservice.ConsolidadoDocenteService,
            _seguimientoreportesservice.SeguimientoReportesService,
            _compromisosconsolidadoservice.CompromisosConsolidadoService,
            _processors.ConsolidadoDocenteProcessor,
            _auditservice.AuditService
        ],
        exports: [
            _consolidadodocenteservice.ConsolidadoDocenteService
        ]
    })
], ConsolidadoDocenteModule);

//# sourceMappingURL=consolidado-docente.module.js.map