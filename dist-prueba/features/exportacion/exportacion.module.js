"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ExportacionModule", {
    enumerable: true,
    get: function() {
        return ExportacionModule;
    }
});
const _bullmq = require("@nestjs/bullmq");
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _queuesconstants = require("../../core/queues/queues.constants");
const _anioescolarmodule = require("../anio-escolar/anio-escolar.module");
const _apoderadosmodule = require("../apoderados/apoderados.module");
const _asistenciaclasemodule = require("../asistencia-clase/asistencia-clase.module");
const _docentesmodule = require("../docentes/docentes.module");
const _estudiantesmodule = require("../estudiantes/estudiantes.module");
const _horariosmodule = require("../horarios/horarios.module");
const _institucionmodule = require("../institucion/institucion.module");
const _libretasmodule = require("../libretas/libretas.module");
const _marcacionesmodule = require("../marcaciones/marcaciones.module");
const _matriculasmodule = require("../matriculas/matriculas.module");
const _personasmodule = require("../personas/personas.module");
const _seccionesmodule = require("../secciones/secciones.module");
const _usersmodule = require("../users/users.module");
const _exportacioncontroller = require("./exportacion.controller");
const _exportacionservice = require("./exportacion.service");
const _reportesprocessor = require("./processors/reportes.processor");
const _services = require("./services");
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
let ExportacionModule = class ExportacionModule {
};
ExportacionModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _bullmq.BullModule.registerQueue({
                name: _queuesconstants.QUEUES.REPORTS
            }),
            _anioescolarmodule.AnioEscolarModule,
            _personasmodule.PersonasModule,
            _estudiantesmodule.EstudiantesModule,
            _docentesmodule.DocentesModule,
            _apoderadosmodule.ApoderadosModule,
            _usersmodule.UsersModule,
            _institucionmodule.InstitucionModule,
            _matriculasmodule.MatriculasModule,
            _marcacionesmodule.MarcacionesModule,
            _libretasmodule.LibretasModule,
            _asistenciaclasemodule.AsistenciaClaseModule,
            _seccionesmodule.SeccionesModule,
            _horariosmodule.HorariosModule
        ],
        controllers: [
            _exportacioncontroller.ExportacionController
        ],
        providers: [
            _services.ExportacionContextoHelper,
            _services.ExportacionPadronService,
            _services.ExportacionAcademicaService,
            _services.ExportacionAsistenciaService,
            _exportacionservice.ExportacionService,
            _services.ReportesColaService,
            _reportesprocessor.ReportesProcessor,
            _auditservice.AuditService
        ]
    })
], ExportacionModule);

//# sourceMappingURL=exportacion.module.js.map