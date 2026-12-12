"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AsistenciaUgelModule", {
    enumerable: true,
    get: function() {
        return AsistenciaUgelModule;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _calendariomodule = require("../calendario/calendario.module");
const _institucionmodule = require("../institucion/institucion.module");
const _marcacionesmodule = require("../marcaciones/marcaciones.module");
const _turnosmodule = require("../turnos/turnos.module");
const _variablessistemamodule = require("../variables-sistema/variables-sistema.module");
const _asistenciaugelcontroller = require("./asistencia-ugel.controller");
const _asistenciaugelservice = require("./asistencia-ugel.service");
const _asistenciaugelrepository = require("./repositories/asistencia-ugel.repository");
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
let AsistenciaUgelModule = class AsistenciaUgelModule {
};
AsistenciaUgelModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _cierrebimestremodule.CierreBimestreModule,
            _marcacionesmodule.MarcacionesModule,
            _turnosmodule.TurnosModule,
            _calendariomodule.CalendarioModule,
            _institucionmodule.InstitucionModule,
            _variablessistemamodule.VariablesSistemaModule
        ],
        controllers: [
            _asistenciaugelcontroller.AsistenciaUgelController
        ],
        providers: [
            _asistenciaugelservice.AsistenciaUgelService,
            _asistenciaugelrepository.AsistenciaUgelRepository,
            _auditservice.AuditService
        ]
    })
], AsistenciaUgelModule);

//# sourceMappingURL=asistencia-ugel.module.js.map