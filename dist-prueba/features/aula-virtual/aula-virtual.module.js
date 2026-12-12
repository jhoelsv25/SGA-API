"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AulaVirtualModule", {
    enumerable: true,
    get: function() {
        return AulaVirtualModule;
    }
});
const _bullmq = require("@nestjs/bullmq");
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _queuesconstants = require("../../core/queues/queues.constants");
const _queuesmodule = require("../../core/queues/queues.module");
const _anioescolarmodule = require("../anio-escolar/anio-escolar.module");
const _authmodule = require("../auth/auth.module");
const _institucionmodule = require("../institucion/institucion.module");
const _notificacionesmodule = require("../notificaciones/notificaciones.module");
const _aulavirtualcontroller = require("./aula-virtual.controller");
const _aulavirtualservice = require("./aula-virtual.service");
const _controllers = require("./controllers");
const _chataulagateway = require("./gateways/chat-aula.gateway");
const _processors = require("./processors");
const _repositories = require("./repositories");
const _services = require("./services");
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
let AulaVirtualModule = class AulaVirtualModule {
};
AulaVirtualModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _cierrebimestremodule.CierreBimestreModule,
            _queuesmodule.QueuesModule,
            _bullmq.BullModule.registerQueue({
                name: _queuesconstants.QUEUES.AULA_VIRTUAL
            }),
            _anioescolarmodule.AnioEscolarModule,
            _authmodule.AuthModule,
            _notificacionesmodule.NotificacionesModule,
            _institucionmodule.InstitucionModule
        ],
        controllers: [
            _aulavirtualcontroller.AulaVirtualController,
            _controllers.AulaTareasController,
            _controllers.AulaInteraccionController
        ],
        providers: [
            _repositories.AulaAccesoRepository,
            _repositories.AulaMaterialesRepository,
            _repositories.AulaTareasRepository,
            _repositories.AulaEntregasRepository,
            _repositories.AulaInteraccionRepository,
            _repositories.AulaActividadRepository,
            _repositories.AulaVirtualRepository,
            _services.AulaContextoHelper,
            _services.AulaUnidadesService,
            _services.AulaMaterialesService,
            _services.AulaSolicitudesService,
            _services.AulaTareasService,
            _services.AulaTareasIaService,
            _services.AulaEntregasService,
            _services.AulaCalificacionesService,
            _services.AulaRecordatoriosService,
            _services.AulaInteraccionService,
            _services.AulaActividadService,
            _aulavirtualservice.AulaVirtualService,
            _processors.RecordatorioTareasProcessor,
            _auditservice.AuditService,
            _chataulagateway.ChatAulaGateway
        ],
        exports: [
            _aulavirtualservice.AulaVirtualService,
            _services.AulaUnidadesService,
            _services.AulaMaterialesService,
            _services.AulaSolicitudesService,
            _services.AulaTareasService,
            _services.AulaTareasIaService,
            _services.AulaEntregasService,
            _services.AulaCalificacionesService,
            _services.AulaRecordatoriosService,
            _services.AulaInteraccionService,
            _services.AulaActividadService,
            _chataulagateway.ChatAulaGateway
        ]
    })
], AulaVirtualModule);

//# sourceMappingURL=aula-virtual.module.js.map