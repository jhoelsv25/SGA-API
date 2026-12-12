"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "BiometricoModule", {
    enumerable: true,
    get: function() {
        return BiometricoModule;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _equiposaccesomodule = require("../equipos-acceso/equipos-acceso.module");
const _variablessistemamodule = require("../variables-sistema/variables-sistema.module");
const _biometricocontroller = require("./biometrico.controller");
const _biometricoservice = require("./biometrico.service");
const _biometricoapikeyguard = require("./guards/biometrico-api-key.guard");
const _repositories = require("./repositories");
const _usuariosrelojservice = require("./usuarios-reloj.service");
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
let BiometricoModule = class BiometricoModule {
};
BiometricoModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _equiposaccesomodule.EquiposAccesoModule,
            _variablessistemamodule.VariablesSistemaModule
        ],
        controllers: [
            _biometricocontroller.BiometricoController
        ],
        providers: [
            _biometricoservice.BiometricoService,
            _repositories.BiometricoRepository,
            _repositories.UsuariosBiometricoRepository,
            _usuariosrelojservice.UsuariosRelojService,
            _biometricoapikeyguard.BiometricoApiKeyGuard,
            _auditservice.AuditService
        ],
        exports: [
            _biometricoservice.BiometricoService,
            _repositories.BiometricoRepository,
            _usuariosrelojservice.UsuariosRelojService,
            _biometricoapikeyguard.BiometricoApiKeyGuard
        ]
    })
], BiometricoModule);

//# sourceMappingURL=biometrico.module.js.map