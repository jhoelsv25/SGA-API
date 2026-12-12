"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ApoderadosModule", {
    enumerable: true,
    get: function() {
        return ApoderadosModule;
    }
});
const _catalogosmodule = require("../catalogos/catalogos.module");
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _cargosmodule = require("../cargos/cargos.module");
const _personasmodule = require("../personas/personas.module");
const _rolesmodule = require("../roles/roles.module");
const _apoderadoscontroller = require("./apoderados.controller");
const _apoderadosservice = require("./apoderados.service");
const _apoderadosrepository = require("./repositories/apoderados.repository");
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
let ApoderadosModule = class ApoderadosModule {
};
ApoderadosModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _catalogosmodule.CatalogosModule,
            _personasmodule.PersonasModule,
            _cargosmodule.CargosModule,
            _rolesmodule.RolesModule
        ],
        controllers: [
            _apoderadoscontroller.ApoderadosController
        ],
        providers: [
            _apoderadosservice.ApoderadosService,
            _apoderadosrepository.ApoderadosRepository,
            _auditservice.AuditService
        ],
        exports: [
            _apoderadosservice.ApoderadosService,
            _apoderadosrepository.ApoderadosRepository
        ]
    })
], ApoderadosModule);

//# sourceMappingURL=apoderados.module.js.map