"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CredencialesModule", {
    enumerable: true,
    get: function() {
        return CredencialesModule;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _personasmodule = require("../personas/personas.module");
const _variablessistemamodule = require("../variables-sistema/variables-sistema.module");
const _accesoscontroller = require("./accesos.controller");
const _accesosservice = require("./accesos.service");
const _clavesmarcadocontroller = require("./claves-marcado.controller");
const _clavesmarcadoservice = require("./claves-marcado.service");
const _credencialescontroller = require("./credenciales.controller");
const _credencialesservice = require("./credenciales.service");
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
let CredencialesModule = class CredencialesModule {
};
CredencialesModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _personasmodule.PersonasModule,
            _variablessistemamodule.VariablesSistemaModule
        ],
        controllers: [
            _credencialescontroller.CredencialesController,
            _accesoscontroller.AccesosController,
            _clavesmarcadocontroller.ClavesMarcadoController
        ],
        providers: [
            _credencialesservice.CredencialesService,
            _repositories.CredencialesRepository,
            _accesosservice.AccesosService,
            _repositories.AccesosRepository,
            _clavesmarcadoservice.ClavesMarcadoService,
            _repositories.ClavesMarcadoRepository,
            _auditservice.AuditService
        ],
        exports: [
            _credencialesservice.CredencialesService,
            _repositories.CredencialesRepository,
            _accesosservice.AccesosService
        ]
    })
], CredencialesModule);

//# sourceMappingURL=credenciales.module.js.map