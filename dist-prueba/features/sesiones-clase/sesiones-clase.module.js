"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SesionesClaseModule", {
    enumerable: true,
    get: function() {
        return SesionesClaseModule;
    }
});
const _catalogosmodule = require("../catalogos/catalogos.module");
const _bullmq = require("@nestjs/bullmq");
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _queuesconstants = require("../../core/queues/queues.constants");
const _queuesmodule = require("../../core/queues/queues.module");
const _anioescolarmodule = require("../anio-escolar/anio-escolar.module");
const _aulavirtualmodule = require("../aula-virtual/aula-virtual.module");
const _calendariomodule = require("../calendario/calendario.module");
const _consolidadodocentemodule = require("../consolidado-docente/consolidado-docente.module");
const _equiposmodule = require("../equipos/equipos.module");
const _marcacionesmodule = require("../marcaciones/marcaciones.module");
const _notificacionesmodule = require("../notificaciones/notificaciones.module");
const _planificacionsesionesmodule = require("../planificacion-sesiones/planificacion-sesiones.module");
const _variablessistemamodule = require("../variables-sistema/variables-sistema.module");
const _processors = require("./processors");
const _repositories = require("./repositories");
const _services = require("./services");
const _sesionesclasecontroller = require("./sesiones-clase.controller");
const _sesionesclaseservice = require("./sesiones-clase.service");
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
let SesionesClaseModule = class SesionesClaseModule {
};
SesionesClaseModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _catalogosmodule.CatalogosModule,
            _queuesmodule.QueuesModule,
            _bullmq.BullModule.registerQueue({
                name: _queuesconstants.QUEUES.SESIONES_CLASE
            }),
            _equiposmodule.EquiposModule,
            _marcacionesmodule.MarcacionesModule,
            _anioescolarmodule.AnioEscolarModule,
            _aulavirtualmodule.AulaVirtualModule,
            _calendariomodule.CalendarioModule,
            _consolidadodocentemodule.ConsolidadoDocenteModule,
            _notificacionesmodule.NotificacionesModule,
            _planificacionsesionesmodule.PlanificacionSesionesModule,
            _variablessistemamodule.VariablesSistemaModule
        ],
        controllers: [
            _sesionesclasecontroller.SesionesClaseController
        ],
        providers: [
            _repositories.SesionesLecturaRepository,
            _repositories.SesionesFirmasRepository,
            _repositories.SesionesJustificacionesRepository,
            _repositories.SesionesClaseRepository,
            _repositories.SesionesComentariosRepository,
            _services.SesionesComentariosService,
            _services.SesionesContextoHelper,
            _services.SesionesCicloService,
            _services.SesionesIaService,
            _services.SesionesFirmasService,
            _services.SesionesPanelService,
            _services.SesionesJustificacionesService,
            _sesionesclaseservice.SesionesClaseService,
            _processors.SesionesClaseProcessor,
            _auditservice.AuditService
        ],
        exports: [
            _sesionesclaseservice.SesionesClaseService
        ]
    })
], SesionesClaseModule);

//# sourceMappingURL=sesiones-clase.module.js.map