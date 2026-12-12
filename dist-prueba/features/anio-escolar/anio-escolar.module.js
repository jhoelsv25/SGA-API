"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AnioEscolarModule", {
    enumerable: true,
    get: function() {
        return AnioEscolarModule;
    }
});
const _common = require("@nestjs/common");
const _bullmq = require("@nestjs/bullmq");
const _auditservice = require("../../common/services/audit.service");
const _queuesmodule = require("../../core/queues/queues.module");
const _queuesconstants = require("../../core/queues/queues.constants");
const _notificacionesmodule = require("../notificaciones/notificaciones.module");
const _anioscontroller = require("./anios.controller");
const _aniosservice = require("./anios.service");
const _reaperturaprocessor = require("./processors/reapertura.processor");
const _repositories = require("./repositories");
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
let AnioEscolarModule = class AnioEscolarModule {
};
AnioEscolarModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _queuesmodule.QueuesModule,
            _bullmq.BullModule.registerQueue({
                name: _queuesconstants.QUEUES.ANIO_ESCOLAR
            }),
            _notificacionesmodule.NotificacionesModule
        ],
        controllers: [
            _anioscontroller.AniosAcademicosController
        ],
        providers: [
            _aniosservice.AniosAcademicosService,
            _repositories.AniosAcademicosRepository,
            _reaperturaprocessor.ReaperturaProcessor,
            _auditservice.AuditService
        ],
        exports: [
            _aniosservice.AniosAcademicosService
        ]
    })
], AnioEscolarModule);

//# sourceMappingURL=anio-escolar.module.js.map