"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "GradosModule", {
    enumerable: true,
    get: function() {
        return GradosModule;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _gradoscontroller = require("./grados.controller");
const _gradosrepository = require("./repositories/grados.repository");
const _gradosservice = require("./grados.service");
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
let GradosModule = class GradosModule {
};
GradosModule = _ts_decorate([
    (0, _common.Module)({
        controllers: [
            _gradoscontroller.GradosController
        ],
        providers: [
            _gradosrepository.GradosRepository,
            _gradosservice.GradosService,
            _auditservice.AuditService
        ],
        exports: [
            _gradosservice.GradosService,
            _gradosrepository.GradosRepository
        ]
    })
], GradosModule);

//# sourceMappingURL=grados.module.js.map