"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CargaAcademicaModule", {
    enumerable: true,
    get: function() {
        return CargaAcademicaModule;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _anioescolarmodule = require("../anio-escolar/anio-escolar.module");
const _docentesmodule = require("../docentes/docentes.module");
const _cargaacademicacontroller = require("./carga-academica.controller");
const _repositories = require("./repositories");
const _cargaacademicaservice = require("./carga-academica.service");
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
let CargaAcademicaModule = class CargaAcademicaModule {
};
CargaAcademicaModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _docentesmodule.DocentesModule,
            _anioescolarmodule.AnioEscolarModule
        ],
        controllers: [
            _cargaacademicacontroller.CargaAcademicaController
        ],
        providers: [
            _cargaacademicaservice.CargaAcademicaService,
            _repositories.CargaAcademicaRepository,
            _auditservice.AuditService
        ],
        exports: [
            _cargaacademicaservice.CargaAcademicaService,
            _repositories.CargaAcademicaRepository
        ]
    })
], CargaAcademicaModule);

//# sourceMappingURL=carga-academica.module.js.map