"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ObservacionesAulaModule", {
    enumerable: true,
    get: function() {
        return ObservacionesAulaModule;
    }
});
const _bullmq = require("@nestjs/bullmq");
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _queuesconstants = require("../../core/queues/queues.constants");
const _queuesmodule = require("../../core/queues/queues.module");
const _institucionmodule = require("../institucion/institucion.module");
const _notificacionesmodule = require("../notificaciones/notificaciones.module");
const _controllers = require("./controllers");
const _observacionesaulacontroller = require("./observaciones-aula.controller");
const _processors = require("./processors");
const _repositories = require("./repositories");
const _services = require("./services");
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
let ObservacionesAulaModule = class ObservacionesAulaModule {
};
ObservacionesAulaModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _queuesmodule.QueuesModule,
            _bullmq.BullModule.registerQueue({
                name: _queuesconstants.QUEUES.OBSERVACIONES_AULA
            }),
            _notificacionesmodule.NotificacionesModule,
            _institucionmodule.InstitucionModule
        ],
        controllers: [
            _observacionesaulacontroller.ObservacionesAulaController,
            _controllers.MisObservacionesController,
            _controllers.InstrumentosObservacionController
        ],
        providers: [
            _repositories.ObservacionesBaseRepository,
            _repositories.ObservacionesEvaluacionRepository,
            _repositories.ObservacionesCatalogoRepository,
            _repositories.ObservacionesAulaRepository,
            _services.ObservacionesComunService,
            _services.ObservacionesProgramacionService,
            _services.ObservacionesNotasService,
            _services.ObservacionesRetroalimentacionService,
            _services.ObservacionesEjecucionService,
            _services.ObservacionesReporteService,
            _services.MisObservacionesService,
            _services.InstrumentoObservacionService,
            _processors.ObservacionesAulaProcessor,
            _auditservice.AuditService
        ],
        exports: [
            _services.ObservacionesReporteService
        ]
    })
], ObservacionesAulaModule);

//# sourceMappingURL=observaciones-aula.module.js.map