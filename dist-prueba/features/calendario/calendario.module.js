"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CalendarioModule", {
    enumerable: true,
    get: function() {
        return CalendarioModule;
    }
});
const _catalogosmodule = require("../catalogos/catalogos.module");
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _anioescolarmodule = require("../anio-escolar/anio-escolar.module");
const _calendariocontroller = require("./calendario.controller");
const _calendarioservice = require("./calendario.service");
const _repositories = require("./repositories");
const _cierrebimestremodule = require("../cierre-bimestre/cierre-bimestre.module");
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
let CalendarioModule = class CalendarioModule {
};
CalendarioModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _catalogosmodule.CatalogosModule,
            _cierrebimestremodule.CierreBimestreModule,
            _anioescolarmodule.AnioEscolarModule
        ],
        controllers: [
            _calendariocontroller.CalendarioController
        ],
        providers: [
            _calendarioservice.CalendarioService,
            _repositories.CalendarioRepository,
            _auditservice.AuditService
        ],
        exports: [
            _calendarioservice.CalendarioService
        ]
    })
], CalendarioModule);

//# sourceMappingURL=calendario.module.js.map