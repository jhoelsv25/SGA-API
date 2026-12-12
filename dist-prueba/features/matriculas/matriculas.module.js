"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MatriculasModule", {
    enumerable: true,
    get: function() {
        return MatriculasModule;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _notificacionesmodule = require("../notificaciones/notificaciones.module");
const _libretasmodule = require("../libretas/libretas.module");
const _repositories = require("./repositories");
const _services = require("./services");
const _matriculascontroller = require("./matriculas.controller");
const _matriculasservice = require("./matriculas.service");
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
let MatriculasModule = class MatriculasModule {
};
MatriculasModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _notificacionesmodule.NotificacionesModule,
            _libretasmodule.LibretasModule
        ],
        controllers: [
            _matriculascontroller.MatriculasController
        ],
        providers: [
            _matriculasservice.MatriculasService,
            _services.MatriculaOperacionesService,
            _services.MatriculaMasivaService,
            _services.PromocionService,
            _repositories.MatriculasRepository,
            _auditservice.AuditService
        ],
        exports: [
            _matriculasservice.MatriculasService,
            _repositories.MatriculasRepository,
            _services.PromocionService
        ]
    })
], MatriculasModule);

//# sourceMappingURL=matriculas.module.js.map