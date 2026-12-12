"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CierreBimestreModule", {
    enumerable: true,
    get: function() {
        return CierreBimestreModule;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _autorizacionescontroller = require("./autorizaciones.controller");
const _autorizacionesrepository = require("./autorizaciones.repository");
const _autorizacionesservice = require("./autorizaciones.service");
const _bimestreabiertoguard = require("./bimestre-abierto.guard");
const _cierrebimestreservice = require("./cierre-bimestre.service");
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
let CierreBimestreModule = class CierreBimestreModule {
};
CierreBimestreModule = _ts_decorate([
    (0, _common.Module)({
        controllers: [
            _autorizacionescontroller.AutorizacionesBimestreController
        ],
        providers: [
            _cierrebimestreservice.CierreBimestreService,
            _bimestreabiertoguard.BimestreAbiertoGuard,
            _autorizacionesservice.AutorizacionesBimestreService,
            _autorizacionesrepository.AutorizacionesBimestreRepository,
            _auditservice.AuditService
        ],
        exports: [
            _cierrebimestreservice.CierreBimestreService,
            _bimestreabiertoguard.BimestreAbiertoGuard
        ]
    })
], CierreBimestreModule);

//# sourceMappingURL=cierre-bimestre.module.js.map