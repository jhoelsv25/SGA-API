"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MarcacionesModule", {
    enumerable: true,
    get: function() {
        return MarcacionesModule;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _anioescolarmodule = require("../anio-escolar/anio-escolar.module");
const _calendariomodule = require("../calendario/calendario.module");
const _equiposaccesomodule = require("../equipos-acceso/equipos-acceso.module");
const _equiposmodule = require("../equipos/equipos.module");
const _notificacionesmodule = require("../notificaciones/notificaciones.module");
const _turnosmodule = require("../turnos/turnos.module");
const _variablessistemamodule = require("../variables-sistema/variables-sistema.module");
const _biometricoagenteservice = require("./services/biometrico-agente.service");
const _marcacionesbiometricasservice = require("./services/marcaciones-biometricas.service");
const _controldiarioservice = require("./control-diario.service");
const _conciliacionservice = require("./conciliacion/conciliacion.service");
const _biometricomodule = require("../biometrico/biometrico.module");
const _controldiariorepository = require("./repositories/control-diario.repository");
const _biometricoagentecontroller = require("./controllers/biometrico-agente.controller");
const _marcasrechazadascontroller = require("./controllers/marcas-rechazadas.controller");
const _marcasrechazadasservice = require("./services/marcas-rechazadas.service");
const _marcacionescontroller = require("./controllers/marcaciones.controller");
const _marcacionesservice = require("./services/marcaciones.service");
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
let MarcacionesModule = class MarcacionesModule {
};
MarcacionesModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _cierrebimestremodule.CierreBimestreModule,
            _biometricomodule.BiometricoModule,
            _equiposaccesomodule.EquiposAccesoModule,
            _equiposmodule.EquiposModule,
            _turnosmodule.TurnosModule,
            _calendariomodule.CalendarioModule,
            _anioescolarmodule.AnioEscolarModule,
            _notificacionesmodule.NotificacionesModule,
            _variablessistemamodule.VariablesSistemaModule
        ],
        controllers: [
            _marcacionescontroller.MarcacionesController,
            _biometricoagentecontroller.BiometricoAgenteController,
            _marcasrechazadascontroller.MarcasRechazadasController
        ],
        providers: [
            _marcacionesservice.MarcacionesService,
            _controldiarioservice.ControlDiarioService,
            _conciliacionservice.ConciliacionService,
            _controldiariorepository.ControlDiarioRepository,
            _repositories.MarcacionesRepository,
            _repositories.MarcacionesBiometricasRepository,
            _marcacionesbiometricasservice.MarcacionesBiometricasService,
            _biometricoagenteservice.BiometricoAgenteService,
            _marcasrechazadasservice.MarcasRechazadasService,
            // MarcacionesBiometricasProcesador,
            _auditservice.AuditService
        ],
        exports: [
            _marcacionesservice.MarcacionesService,
            _repositories.MarcacionesRepository,
            _repositories.MarcacionesBiometricasRepository
        ]
    })
], MarcacionesModule);

//# sourceMappingURL=marcaciones.module.js.map