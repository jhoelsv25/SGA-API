"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PlanEstudiosModule", {
    enumerable: true,
    get: function() {
        return PlanEstudiosModule;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _cursos = require("../cursos");
const _grados = require("../grados");
const _planestudioscontroller = require("./plan-estudios.controller");
const _planestudiosrepository = require("./repositories/plan-estudios.repository");
const _planestudiosservice = require("./plan-estudios.service");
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
let PlanEstudiosModule = class PlanEstudiosModule {
};
PlanEstudiosModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _grados.GradosModule,
            _cursos.CursosModule
        ],
        controllers: [
            _planestudioscontroller.PlanEstudiosController
        ],
        providers: [
            _planestudiosrepository.PlanEstudiosRepository,
            _planestudiosservice.PlanEstudiosService,
            _auditservice.AuditService
        ],
        exports: [
            _planestudiosservice.PlanEstudiosService,
            _planestudiosrepository.PlanEstudiosRepository
        ]
    })
], PlanEstudiosModule);

//# sourceMappingURL=plan-estudios.module.js.map