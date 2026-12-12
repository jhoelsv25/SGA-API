"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CargosModule", {
    enumerable: true,
    get: function() {
        return CargosModule;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _cargoscontroller = require("./cargos.controller");
const _cargosservice = require("./cargos.service");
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
let CargosModule = class CargosModule {
};
CargosModule = _ts_decorate([
    (0, _common.Module)({
        controllers: [
            _cargoscontroller.CargosController
        ],
        providers: [
            _cargosservice.CargosService,
            _repositories.CargosRepository,
            _auditservice.AuditService
        ],
        exports: [
            _cargosservice.CargosService,
            _repositories.CargosRepository
        ]
    })
], CargosModule);

//# sourceMappingURL=cargos.module.js.map