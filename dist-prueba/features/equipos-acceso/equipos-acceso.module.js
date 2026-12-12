"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "EquiposAccesoModule", {
    enumerable: true,
    get: function() {
        return EquiposAccesoModule;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _equiposaccesocontroller = require("./equipos-acceso.controller");
const _equiposaccesoservice = require("./equipos-acceso.service");
const _equiposaccesorepository = require("./repositories/equipos-acceso.repository");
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
let EquiposAccesoModule = class EquiposAccesoModule {
};
EquiposAccesoModule = _ts_decorate([
    (0, _common.Module)({
        controllers: [
            _equiposaccesocontroller.EquiposAccesoController
        ],
        providers: [
            _equiposaccesoservice.EquiposAccesoService,
            _equiposaccesorepository.EquiposAccesoRepository,
            _auditservice.AuditService
        ],
        exports: [
            _equiposaccesoservice.EquiposAccesoService,
            _equiposaccesorepository.EquiposAccesoRepository
        ]
    })
], EquiposAccesoModule);

//# sourceMappingURL=equipos-acceso.module.js.map