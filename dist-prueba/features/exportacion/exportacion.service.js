"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ExportacionService", {
    enumerable: true,
    get: function() {
        return ExportacionService;
    }
});
const _common = require("@nestjs/common");
const _aniolectivo = require("../../common/anio-lectivo");
const _aniosservice = require("../anio-escolar/anios.service");
const _apoderadosservice = require("../apoderados/apoderados.service");
const _asistenciaclaseservice = require("../asistencia-clase/asistencia-clase.service");
const _docentesservice = require("../docentes/docentes.service");
const _estudiantesservice = require("../estudiantes/estudiantes.service");
const _horariosservice = require("../horarios/horarios.service");
const _institucionservice = require("../institucion/institucion.service");
const _libretasservice = require("../libretas/libretas.service");
const _marcacionesservice = require("../marcaciones/services/marcaciones.service");
const _matriculasservice = require("../matriculas/matriculas.service");
const _personasservice = require("../personas/personas.service");
const _seccionesservice = require("../secciones/secciones.service");
const _usersservice = require("../users/users.service");
const _exportacionacademicaservice = require("./services/exportacion-academica.service");
const _exportacionasistenciaservice = require("./services/exportacion-asistencia.service");
const _exportacionbasehelper = require("./services/exportacion-base.helper");
const _exportacionpadronservice = require("./services/exportacion-padron.service");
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
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}
function _ts_param(paramIndex, decorator) {
    return function(target, key) {
        decorator(target, key, paramIndex);
    };
}
let ExportacionService = class ExportacionService {
    personasExcel(...args) {
        return this.padronSvc.personasExcel(...args);
    }
    estudiantesExcel(...args) {
        return this.padronSvc.estudiantesExcel(...args);
    }
    docentesExcel(...args) {
        return this.padronSvc.docentesExcel(...args);
    }
    apoderadosExcel(...args) {
        return this.padronSvc.apoderadosExcel(...args);
    }
    usuariosExcel(...args) {
        return this.padronSvc.usuariosExcel(...args);
    }
    matriculasExcel(...args) {
        return this.academicaSvc.matriculasExcel(...args);
    }
    marcacionesExcel(...args) {
        return this.asistenciaSvc.marcacionesExcel(...args);
    }
    libretasExcel(...args) {
        return this.academicaSvc.libretasExcel(...args);
    }
    asistenciaSeccionExcel(...args) {
        return this.asistenciaSvc.asistenciaSeccionExcel(...args);
    }
    asistenciaPersonalExcel(...args) {
        return this.asistenciaSvc.asistenciaPersonalExcel(...args);
    }
    horariosExcel(...args) {
        return this.academicaSvc.horariosExcel(...args);
    }
    constructor(personas, estudiantes, docentes, apoderados, users, institucion, matriculas, marcaciones, libretas, anios, anioLectivo, asistenciaClase, secciones, horarios, padronSvc, academicaSvc, asistenciaSvc){
        const ctx = new _exportacionbasehelper.ExportacionContextoHelper(institucion, anios, anioLectivo);
        this.padronSvc = padronSvc ?? new _exportacionpadronservice.ExportacionPadronService(personas, estudiantes, docentes, apoderados, users, institucion, ctx);
        this.academicaSvc = academicaSvc ?? new _exportacionacademicaservice.ExportacionAcademicaService(institucion, matriculas, libretas, secciones, horarios, anios, anioLectivo, ctx);
        this.asistenciaSvc = asistenciaSvc ?? new _exportacionasistenciaservice.ExportacionAsistenciaService(docentes, institucion, marcaciones, asistenciaClase, secciones, anios, anioLectivo, ctx);
    }
};
ExportacionService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(6, (0, _common.Optional)()),
    _ts_param(7, (0, _common.Optional)()),
    _ts_param(8, (0, _common.Optional)()),
    _ts_param(9, (0, _common.Optional)()),
    _ts_param(10, (0, _common.Optional)()),
    _ts_param(11, (0, _common.Optional)()),
    _ts_param(12, (0, _common.Optional)()),
    _ts_param(13, (0, _common.Optional)()),
    _ts_param(14, (0, _common.Optional)()),
    _ts_param(15, (0, _common.Optional)()),
    _ts_param(16, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _personasservice.PersonasService === "undefined" ? Object : _personasservice.PersonasService,
        typeof _estudiantesservice.EstudiantesService === "undefined" ? Object : _estudiantesservice.EstudiantesService,
        typeof _docentesservice.DocentesService === "undefined" ? Object : _docentesservice.DocentesService,
        typeof _apoderadosservice.ApoderadosService === "undefined" ? Object : _apoderadosservice.ApoderadosService,
        typeof _usersservice.UsersService === "undefined" ? Object : _usersservice.UsersService,
        typeof _institucionservice.InstitucionService === "undefined" ? Object : _institucionservice.InstitucionService,
        typeof _matriculasservice.MatriculasService === "undefined" ? Object : _matriculasservice.MatriculasService,
        typeof _marcacionesservice.MarcacionesService === "undefined" ? Object : _marcacionesservice.MarcacionesService,
        typeof _libretasservice.LibretasService === "undefined" ? Object : _libretasservice.LibretasService,
        typeof _aniosservice.AniosAcademicosService === "undefined" ? Object : _aniosservice.AniosAcademicosService,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls,
        typeof _asistenciaclaseservice.AsistenciaClaseService === "undefined" ? Object : _asistenciaclaseservice.AsistenciaClaseService,
        typeof _seccionesservice.SeccionesService === "undefined" ? Object : _seccionesservice.SeccionesService,
        typeof _horariosservice.HorariosService === "undefined" ? Object : _horariosservice.HorariosService,
        typeof _exportacionpadronservice.ExportacionPadronService === "undefined" ? Object : _exportacionpadronservice.ExportacionPadronService,
        typeof _exportacionacademicaservice.ExportacionAcademicaService === "undefined" ? Object : _exportacionacademicaservice.ExportacionAcademicaService,
        typeof _exportacionasistenciaservice.ExportacionAsistenciaService === "undefined" ? Object : _exportacionasistenciaservice.ExportacionAsistenciaService
    ])
], ExportacionService);

//# sourceMappingURL=exportacion.service.js.map