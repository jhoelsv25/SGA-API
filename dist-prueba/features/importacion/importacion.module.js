"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ImportacionModule", {
    enumerable: true,
    get: function() {
        return ImportacionModule;
    }
});
const _catalogosmodule = require("../catalogos/catalogos.module");
const _institucionmodule = require("../institucion/institucion.module");
const _common = require("@nestjs/common");
const _bullmq = require("@nestjs/bullmq");
const _auditservice = require("../../common/services/audit.service");
const _queuesconstants = require("../../core/queues/queues.constants");
const _queuesmodule = require("../../core/queues/queues.module");
const _apoderadosmodule = require("../apoderados/apoderados.module");
const _docentesmodule = require("../docentes/docentes.module");
const _estudiantesmodule = require("../estudiantes/estudiantes.module");
const _matriculasmodule = require("../matriculas/matriculas.module");
const _personasmodule = require("../personas/personas.module");
const _importacioncontroller = require("./importacion.controller");
const _importacionprocessor = require("./processors/importacion.processor");
const _importacionservice = require("./importacion.service");
const _repositories = require("./repositories");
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
let ImportacionModule = class ImportacionModule {
};
ImportacionModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _catalogosmodule.CatalogosModule,
            _personasmodule.PersonasModule,
            _estudiantesmodule.EstudiantesModule,
            _docentesmodule.DocentesModule,
            _apoderadosmodule.ApoderadosModule,
            _matriculasmodule.MatriculasModule,
            _queuesmodule.QueuesModule,
            _institucionmodule.InstitucionModule,
            _bullmq.BullModule.registerQueue({
                name: _queuesconstants.QUEUES.IMPORTACION
            })
        ],
        controllers: [
            _importacioncontroller.ImportacionController
        ],
        providers: [
            _services.LoteTemporalImportService,
            _services.TrabajosImportService,
            _importacionservice.ImportacionService,
            _importacionprocessor.ImportacionProcessor,
            _auditservice.AuditService,
            _repositories.ImportacionAcademicaRepository,
            _services.PersonasImportService,
            _services.EstudiantesImportService,
            _services.DocentesImportService,
            _services.ApoderadosImportService,
            _services.FotosImportService,
            _services.MatriculasImportService,
            _services.CargaAcademicaImportService,
            _services.HorariosImportService
        ],
        exports: [
            _importacionservice.ImportacionService,
            _services.PersonasImportService,
            _services.EstudiantesImportService,
            _services.DocentesImportService,
            _services.ApoderadosImportService,
            _services.FotosImportService,
            _services.MatriculasImportService,
            _services.CargaAcademicaImportService,
            _services.HorariosImportService
        ]
    })
], ImportacionModule);

//# sourceMappingURL=importacion.module.js.map