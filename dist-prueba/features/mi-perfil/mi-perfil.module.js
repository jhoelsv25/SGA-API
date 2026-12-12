"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MiPerfilModule", {
    enumerable: true,
    get: function() {
        return MiPerfilModule;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _variablessistemamodule = require("../variables-sistema/variables-sistema.module");
const _miperfilcontroller = require("./mi-perfil.controller");
const _miperfilrepository = require("./mi-perfil.repository");
const _miperfilservice = require("./mi-perfil.service");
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
let MiPerfilModule = class MiPerfilModule {
};
MiPerfilModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _variablessistemamodule.VariablesSistemaModule
        ],
        controllers: [
            _miperfilcontroller.MiPerfilController
        ],
        providers: [
            _miperfilservice.MiPerfilService,
            _miperfilrepository.MiPerfilRepository,
            _auditservice.AuditService
        ]
    })
], MiPerfilModule);

//# sourceMappingURL=mi-perfil.module.js.map