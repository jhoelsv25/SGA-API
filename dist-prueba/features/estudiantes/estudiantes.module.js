"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "EstudiantesModule", {
    enumerable: true,
    get: function() {
        return EstudiantesModule;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _cargosmodule = require("../cargos/cargos.module");
const _docentesrepository = require("../docentes/repositories/docentes.repository");
const _personasmodule = require("../personas/personas.module");
const _rolesmodule = require("../roles/roles.module");
const _estudiantescontroller = require("./estudiantes.controller");
const _estudiantesservice = require("./estudiantes.service");
const _estudiantesrepository = require("./repositories/estudiantes.repository");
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
let EstudiantesModule = class EstudiantesModule {
};
EstudiantesModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _personasmodule.PersonasModule,
            _cargosmodule.CargosModule,
            _rolesmodule.RolesModule
        ],
        controllers: [
            _estudiantescontroller.EstudiantesController
        ],
        providers: [
            _estudiantesservice.EstudiantesService,
            _estudiantesrepository.EstudiantesRepository,
            _docentesrepository.DocentesRepository,
            _auditservice.AuditService
        ],
        exports: [
            _estudiantesservice.EstudiantesService,
            _estudiantesrepository.EstudiantesRepository
        ]
    })
], EstudiantesModule);

//# sourceMappingURL=estudiantes.module.js.map