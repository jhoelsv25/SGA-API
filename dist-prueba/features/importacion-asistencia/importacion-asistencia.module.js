"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ImportacionAsistenciaModule", {
    enumerable: true,
    get: function() {
        return ImportacionAsistenciaModule;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _biometricomodule = require("../biometrico/biometrico.module");
const _credencialesmodule = require("../credenciales/credenciales.module");
const _calendariomodule = require("../calendario/calendario.module");
const _marcacionesmodule = require("../marcaciones/marcaciones.module");
const _variablessistemamodule = require("../variables-sistema/variables-sistema.module");
const _importacionasistenciacontroller = require("./controllers/importacion-asistencia.controller");
const _importacionasistenciarepository = require("./repositories/importacion-asistencia.repository");
const _importacionasistenciaservice = require("./services/importacion-asistencia.service");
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
let ImportacionAsistenciaModule = class ImportacionAsistenciaModule {
};
ImportacionAsistenciaModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _credencialesmodule.CredencialesModule,
            _marcacionesmodule.MarcacionesModule,
            _biometricomodule.BiometricoModule,
            _calendariomodule.CalendarioModule,
            _variablessistemamodule.VariablesSistemaModule
        ],
        controllers: [
            _importacionasistenciacontroller.ImportacionAsistenciaController
        ],
        providers: [
            _importacionasistenciaservice.ImportacionAsistenciaService,
            _importacionasistenciarepository.ImportacionAsistenciaRepository,
            _auditservice.AuditService
        ]
    })
], ImportacionAsistenciaModule);

//# sourceMappingURL=importacion-asistencia.module.js.map