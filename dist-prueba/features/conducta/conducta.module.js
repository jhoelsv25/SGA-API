"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ConductaModule", {
    enumerable: true,
    get: function() {
        return ConductaModule;
    }
});
const _catalogosmodule = require("../catalogos/catalogos.module");
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _notificacionesmodule = require("../notificaciones/notificaciones.module");
const _conductarepository = require("./repositories/conducta.repository");
const _conductaservice = require("./services/conducta.service");
const _conductacontroller = require("./controllers/conducta.controller");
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
let ConductaModule = class ConductaModule {
};
ConductaModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _catalogosmodule.CatalogosModule,
            _cierrebimestremodule.CierreBimestreModule,
            _notificacionesmodule.NotificacionesModule
        ],
        controllers: [
            _conductacontroller.ConductaController
        ],
        providers: [
            _conductarepository.ConductaRepository,
            _conductaservice.ConductaService,
            _auditservice.AuditService
        ],
        exports: [
            _conductaservice.ConductaService,
            _conductarepository.ConductaRepository
        ]
    })
], ConductaModule);

//# sourceMappingURL=conducta.module.js.map