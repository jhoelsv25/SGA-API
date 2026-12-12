"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PendientesProyectoModule", {
    enumerable: true,
    get: function() {
        return PendientesProyectoModule;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _pendientesproyectocontroller = require("./pendientes-proyecto.controller");
const _pendientesproyectoservice = require("./pendientes-proyecto.service");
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
let PendientesProyectoModule = class PendientesProyectoModule {
};
PendientesProyectoModule = _ts_decorate([
    (0, _common.Module)({
        controllers: [
            _pendientesproyectocontroller.PendientesProyectoController
        ],
        providers: [
            _pendientesproyectoservice.PendientesProyectoService,
            _repositories.PendientesProyectoRepository,
            _auditservice.AuditService
        ]
    })
], PendientesProyectoModule);

//# sourceMappingURL=pendientes-proyecto.module.js.map