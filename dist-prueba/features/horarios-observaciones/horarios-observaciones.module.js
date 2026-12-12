"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "HorariosObservacionesModule", {
    enumerable: true,
    get: function() {
        return HorariosObservacionesModule;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _horariosobservacionescontroller = require("./horarios-observaciones.controller");
const _horariosobservacionesservice = require("./horarios-observaciones.service");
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
let HorariosObservacionesModule = class HorariosObservacionesModule {
};
HorariosObservacionesModule = _ts_decorate([
    (0, _common.Module)({
        controllers: [
            _horariosobservacionescontroller.HorariosObservacionesController
        ],
        providers: [
            _repositories.HorariosObservacionesRepository,
            _horariosobservacionesservice.HorariosObservacionesService,
            _auditservice.AuditService
        ],
        exports: [
            _horariosobservacionesservice.HorariosObservacionesService,
            _repositories.HorariosObservacionesRepository
        ]
    })
], HorariosObservacionesModule);

//# sourceMappingURL=horarios-observaciones.module.js.map