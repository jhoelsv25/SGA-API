"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ComunicadosModule", {
    enumerable: true,
    get: function() {
        return ComunicadosModule;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _notificacionesmodule = require("../notificaciones/notificaciones.module");
const _comunicadosrepository = require("./repositories/comunicados.repository");
const _comunicadosservice = require("./services/comunicados.service");
const _comunicadoscontroller = require("./controllers/comunicados.controller");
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
let ComunicadosModule = class ComunicadosModule {
};
ComunicadosModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _notificacionesmodule.NotificacionesModule
        ],
        controllers: [
            _comunicadoscontroller.ComunicadosController
        ],
        providers: [
            _comunicadosrepository.ComunicadosRepository,
            _comunicadosservice.ComunicadosService,
            _auditservice.AuditService
        ],
        exports: [
            _comunicadosservice.ComunicadosService,
            _comunicadosrepository.ComunicadosRepository
        ]
    })
], ComunicadosModule);

//# sourceMappingURL=comunicados.module.js.map