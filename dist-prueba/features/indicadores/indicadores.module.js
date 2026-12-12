"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "IndicadoresModule", {
    enumerable: true,
    get: function() {
        return IndicadoresModule;
    }
});
const _common = require("@nestjs/common");
const _anioescolarmodule = require("../anio-escolar/anio-escolar.module");
const _auditservice = require("../../common/services/audit.service");
const _indicadorescontroller = require("./indicadores.controller");
const _indicadoresservice = require("./indicadores.service");
const _repositories = require("./repositories");
const _services = require("./services");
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
let IndicadoresModule = class IndicadoresModule {
};
IndicadoresModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _anioescolarmodule.AnioEscolarModule
        ],
        controllers: [
            _indicadorescontroller.IndicadoresController
        ],
        providers: [
            // Repositorios
            _repositories.IndicadoresCalculoRepository,
            _repositories.IndicadoresApoyoRepository,
            _repositories.PretestRepository,
            _repositories.ComparacionRepository,
            _repositories.MedicionRepository,
            _repositories.PanelRepository,
            // Subservicios especializados
            _services.IndicadoresCalculoService,
            _services.PretestService,
            _services.ComparacionService,
            _services.MedicionService,
            _services.PanelService,
            _services.ExportacionService,
            _services.IndicadoresApoyoService,
            // Fachada principal
            _indicadoresservice.IndicadoresService,
            // Auditoría asíncrona
            _auditservice.AuditService
        ],
        exports: [
            _indicadoresservice.IndicadoresService,
            _services.IndicadoresCalculoService,
            _services.PretestService,
            _services.ComparacionService,
            _services.MedicionService,
            _services.PanelService,
            _services.ExportacionService,
            _repositories.IndicadoresCalculoRepository,
            _repositories.PretestRepository,
            _repositories.ComparacionRepository,
            _repositories.MedicionRepository,
            _repositories.PanelRepository
        ]
    })
], IndicadoresModule);

//# sourceMappingURL=indicadores.module.js.map