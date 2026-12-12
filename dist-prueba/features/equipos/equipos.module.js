"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "EquiposModule", {
    enumerable: true,
    get: function() {
        return EquiposModule;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _equiposcontroller = require("./equipos.controller");
const _equiposrepository = require("./repositories/equipos.repository");
const _equiposservice = require("./equipos.service");
const _solicitudeskioskorepository = require("./repositories/solicitudes-kiosko.repository");
const _solicitudeskioskocontroller = require("./solicitudes-kiosko.controller");
const _solicitudeskioskoservice = require("./solicitudes-kiosko.service");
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
let EquiposModule = class EquiposModule {
};
EquiposModule = _ts_decorate([
    (0, _common.Module)({
        controllers: [
            _equiposcontroller.EquiposController,
            _solicitudeskioskocontroller.SolicitudesKioskoController
        ],
        providers: [
            _equiposservice.EquiposService,
            _equiposrepository.EquiposRepository,
            _solicitudeskioskoservice.SolicitudesKioskoService,
            _solicitudeskioskorepository.SolicitudesKioskoRepository,
            _auditservice.AuditService
        ],
        exports: [
            _equiposservice.EquiposService,
            _equiposrepository.EquiposRepository
        ]
    })
], EquiposModule);

//# sourceMappingURL=equipos.module.js.map