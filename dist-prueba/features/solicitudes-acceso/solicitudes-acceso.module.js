"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SolicitudesAccesoModule", {
    enumerable: true,
    get: function() {
        return SolicitudesAccesoModule;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _notificaciones = require("../notificaciones");
const _repositories = require("./repositories");
const _solicitudesaccesocontroller = require("./solicitudes-acceso.controller");
const _solicitudesaccesoservice = require("./solicitudes-acceso.service");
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
let SolicitudesAccesoModule = class SolicitudesAccesoModule {
};
SolicitudesAccesoModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _notificaciones.NotificacionesModule
        ],
        controllers: [
            _solicitudesaccesocontroller.SolicitudesAccesoController
        ],
        providers: [
            _repositories.SolicitudesAccesoRepository,
            _solicitudesaccesoservice.SolicitudesAccesoService,
            _auditservice.AuditService
        ],
        exports: [
            _solicitudesaccesoservice.SolicitudesAccesoService
        ]
    })
], SolicitudesAccesoModule);

//# sourceMappingURL=solicitudes-acceso.module.js.map