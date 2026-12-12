"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "InstitucionModule", {
    enumerable: true,
    get: function() {
        return InstitucionModule;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _institucioncontroller = require("./institucion.controller");
const _institucionrepository = require("./repositories/institucion.repository");
const _institucionservice = require("./institucion.service");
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
let InstitucionModule = class InstitucionModule {
};
InstitucionModule = _ts_decorate([
    (0, _common.Module)({
        controllers: [
            _institucioncontroller.InstitucionController
        ],
        providers: [
            _institucionservice.InstitucionService,
            _institucionrepository.InstitucionRepository,
            _auditservice.AuditService
        ],
        exports: [
            _institucionservice.InstitucionService,
            _institucionrepository.InstitucionRepository
        ]
    })
], InstitucionModule);

//# sourceMappingURL=institucion.module.js.map