"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "LibretasModule", {
    enumerable: true,
    get: function() {
        return LibretasModule;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _notificacionesmodule = require("../notificaciones/notificaciones.module");
const _libretascontroller = require("./libretas.controller");
const _libretasservice = require("./libretas.service");
const _repositories = require("./repositories");
const _utils = require("./utils");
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
let LibretasModule = class LibretasModule {
};
LibretasModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _notificacionesmodule.NotificacionesModule
        ],
        controllers: [
            _libretascontroller.LibretasController
        ],
        providers: [
            _repositories.LibretasRepository,
            _utils.LibretaArchivoStore,
            _libretasservice.LibretasService,
            _auditservice.AuditService
        ],
        exports: [
            _libretasservice.LibretasService
        ]
    })
], LibretasModule);

//# sourceMappingURL=libretas.module.js.map