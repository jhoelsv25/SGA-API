"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AsistenciaClaseModule", {
    enumerable: true,
    get: function() {
        return AsistenciaClaseModule;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _anioescolarmodule = require("../anio-escolar/anio-escolar.module");
const _notificacionesmodule = require("../notificaciones/notificaciones.module");
const _variablessistemamodule = require("../variables-sistema/variables-sistema.module");
const _asistenciaclasecontroller = require("./asistencia-clase.controller");
const _asistenciaclaseservice = require("./asistencia-clase.service");
const _repositories = require("./repositories");
const _turnos = require("../turnos");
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
let AsistenciaClaseModule = class AsistenciaClaseModule {
};
AsistenciaClaseModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _cierrebimestremodule.CierreBimestreModule,
            _turnos.TurnosModule,
            _anioescolarmodule.AnioEscolarModule,
            _notificacionesmodule.NotificacionesModule,
            _variablessistemamodule.VariablesSistemaModule
        ],
        controllers: [
            _asistenciaclasecontroller.AsistenciaClaseController
        ],
        providers: [
            _asistenciaclaseservice.AsistenciaClaseService,
            _repositories.AsistenciaClaseRepository,
            _auditservice.AuditService
        ],
        exports: [
            _asistenciaclaseservice.AsistenciaClaseService
        ]
    })
], AsistenciaClaseModule);

//# sourceMappingURL=asistencia-clase.module.js.map