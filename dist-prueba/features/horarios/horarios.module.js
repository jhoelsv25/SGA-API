"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "HorariosModule", {
    enumerable: true,
    get: function() {
        return HorariosModule;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _anioescolar = require("../anio-escolar");
const _docentesmodule = require("../docentes/docentes.module");
const _seccionesmodule = require("../secciones/secciones.module");
const _variablessistemamodule = require("../variables-sistema/variables-sistema.module");
const _horarioscontroller = require("./horarios.controller");
const _repositories = require("./repositories");
const _services = require("./services");
const _horariosservice = require("./horarios.service");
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
let HorariosModule = class HorariosModule {
};
HorariosModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _seccionesmodule.SeccionesModule,
            _docentesmodule.DocentesModule,
            _anioescolar.AnioEscolarModule,
            _variablessistemamodule.VariablesSistemaModule
        ],
        controllers: [
            _horarioscontroller.HorariosController
        ],
        providers: [
            _repositories.HorariosBloquesRepository,
            _repositories.HorariosConsultaRepository,
            _repositories.HorariosJornadaRepository,
            _repositories.HorariosRepository,
            _services.HorariosConsultaService,
            _services.HorariosPdfService,
            _services.HorariosPlanificacionService,
            _services.HorariosBloquesService,
            _horariosservice.HorariosService,
            _auditservice.AuditService
        ],
        exports: [
            _horariosservice.HorariosService,
            _repositories.HorariosRepository,
            _services.HorariosConsultaService,
            _services.HorariosPdfService,
            _services.HorariosPlanificacionService,
            _services.HorariosBloquesService
        ]
    })
], HorariosModule);

//# sourceMappingURL=horarios.module.js.map