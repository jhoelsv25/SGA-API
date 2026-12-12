"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "DocentesModule", {
    enumerable: true,
    get: function() {
        return DocentesModule;
    }
});
const _catalogosmodule = require("../catalogos/catalogos.module");
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _cargosmodule = require("../cargos/cargos.module");
const _personasmodule = require("../personas/personas.module");
const _estudiantesrepository = require("../estudiantes/repositories/estudiantes.repository");
const _rolesmodule = require("../roles/roles.module");
const _docentescontroller = require("./docentes.controller");
const _docentesservice = require("./docentes.service");
const _docentesrepository = require("./repositories/docentes.repository");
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
let DocentesModule = class DocentesModule {
};
DocentesModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _catalogosmodule.CatalogosModule,
            _personasmodule.PersonasModule,
            _cargosmodule.CargosModule,
            _rolesmodule.RolesModule
        ],
        controllers: [
            _docentescontroller.DocentesController
        ],
        providers: [
            _docentesservice.DocentesService,
            _docentesrepository.DocentesRepository,
            _estudiantesrepository.EstudiantesRepository,
            _auditservice.AuditService
        ],
        exports: [
            _docentesservice.DocentesService,
            _docentesrepository.DocentesRepository
        ]
    })
], DocentesModule);

//# sourceMappingURL=docentes.module.js.map