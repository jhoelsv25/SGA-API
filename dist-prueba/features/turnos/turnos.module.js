"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "TurnosModule", {
    enumerable: true,
    get: function() {
        return TurnosModule;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _turnosrepository = require("./repositories/turnos.repository");
const _turnoscontroller = require("./turnos.controller");
const _turnosservice = require("./turnos.service");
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
let TurnosModule = class TurnosModule {
};
TurnosModule = _ts_decorate([
    (0, _common.Module)({
        controllers: [
            _turnoscontroller.TurnosController
        ],
        providers: [
            _turnosservice.TurnosService,
            _turnosrepository.TurnosRepository,
            _auditservice.AuditService
        ],
        exports: [
            _turnosservice.TurnosService,
            _turnosrepository.TurnosRepository
        ]
    })
], TurnosModule);

//# sourceMappingURL=turnos.module.js.map