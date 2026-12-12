"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AusenciasDocenteModule", {
    enumerable: true,
    get: function() {
        return AusenciasDocenteModule;
    }
});
const _catalogosmodule = require("../catalogos/catalogos.module");
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _notificacionesmodule = require("../notificaciones/notificaciones.module");
const _ausenciasconsultaservice = require("./services/ausencias-consulta.service");
const _ausenciascorreccionservice = require("./services/ausencias-correccion.service");
const _ausenciasdocentecontroller = require("./controllers/ausencias-docente.controller");
const _ausenciasdocenteservice = require("./services/ausencias-docente.service");
const _ausenciasregistroservice = require("./services/ausencias-registro.service");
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
let AusenciasDocenteModule = class AusenciasDocenteModule {
};
AusenciasDocenteModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _catalogosmodule.CatalogosModule,
            _notificacionesmodule.NotificacionesModule
        ],
        controllers: [
            _ausenciasdocentecontroller.AusenciasDocenteController
        ],
        providers: [
            _repositories.AusenciasDocenteRepository,
            _ausenciasregistroservice.AusenciasRegistroService,
            _ausenciascorreccionservice.AusenciasCorreccionService,
            _ausenciasconsultaservice.AusenciasConsultaService,
            _ausenciasdocenteservice.AusenciasDocenteService,
            _auditservice.AuditService
        ],
        exports: [
            _ausenciasdocenteservice.AusenciasDocenteService,
            _repositories.AusenciasDocenteRepository
        ]
    })
], AusenciasDocenteModule);

//# sourceMappingURL=ausencias-docente.module.js.map