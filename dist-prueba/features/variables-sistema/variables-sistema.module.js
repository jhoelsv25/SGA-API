"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "VariablesSistemaModule", {
    enumerable: true,
    get: function() {
        return VariablesSistemaModule;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _repositories = require("./repositories");
const _variablessistemacontroller = require("./variables-sistema.controller");
const _variablessistemaservice = require("./variables-sistema.service");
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
let VariablesSistemaModule = class VariablesSistemaModule {
};
VariablesSistemaModule = _ts_decorate([
    (0, _common.Module)({
        controllers: [
            _variablessistemacontroller.VariablesSistemaController
        ],
        providers: [
            _variablessistemaservice.VariablesSistemaService,
            _repositories.VariablesSistemaRepository,
            _auditservice.AuditService
        ],
        exports: [
            _variablessistemaservice.VariablesSistemaService,
            _repositories.VariablesSistemaRepository
        ]
    })
], VariablesSistemaModule);

//# sourceMappingURL=variables-sistema.module.js.map