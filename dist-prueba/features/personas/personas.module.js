"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PersonasModule", {
    enumerable: true,
    get: function() {
        return PersonasModule;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _cargosmodule = require("../cargos/cargos.module");
const _personascontroller = require("./personas.controller");
const _personasservice = require("./personas.service");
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
let PersonasModule = class PersonasModule {
};
PersonasModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _cargosmodule.CargosModule
        ],
        controllers: [
            _personascontroller.PersonasController
        ],
        providers: [
            _personasservice.PersonasService,
            _repositories.PersonasRepository,
            _auditservice.AuditService
        ],
        exports: [
            _personasservice.PersonasService,
            _repositories.PersonasRepository
        ]
    })
], PersonasModule);

//# sourceMappingURL=personas.module.js.map