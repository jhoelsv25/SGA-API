"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SesionesClaseRepository", {
    enumerable: true,
    get: function() {
        return SesionesClaseRepository;
    }
});
const _common = require("@nestjs/common");
const _database = require("../../../core/database");
const _sesionesfirmasrepository = require("./sesiones-firmas.repository");
const _sesionesjustificacionesrepository = require("./sesiones-justificaciones.repository");
const _sesioneslecturarepository = require("./sesiones-lectura.repository");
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
let SesionesClaseRepository = class SesionesClaseRepository {
    bloquesDelDia(...args) {
        return this.lecturaRepo.bloquesDelDia(...args);
    }
    insertarSesiones(...args) {
        return this.firmasRepo.insertarSesiones(...args);
    }
    cerrarDia(...args) {
        return this.firmasRepo.cerrarDia(...args);
    }
    cerrarVencidas(...args) {
        return this.firmasRepo.cerrarVencidas(...args);
    }
    findUsuariosDeDocentes(...args) {
        return this.lecturaRepo.findUsuariosDeDocentes(...args);
    }
    mapaUsuariosDeDocentes(...args) {
        return this.lecturaRepo.mapaUsuariosDeDocentes(...args);
    }
    findById(...args) {
        return this.lecturaRepo.findById(...args);
    }
    sesionesDelDia(...args) {
        return this.lecturaRepo.sesionesDelDia(...args);
    }
    sesionesEnRango(...args) {
        return this.lecturaRepo.sesionesEnRango(...args);
    }
    sesionesSinSalida(...args) {
        return this.lecturaRepo.sesionesSinSalida(...args);
    }
    sesionesDeDocente(...args) {
        return this.lecturaRepo.sesionesDeDocente(...args);
    }
    ultimosTemasDocente(...args) {
        return this.lecturaRepo.ultimosTemasDocente(...args);
    }
    cursoSeccionDeSesion(...args) {
        return this.lecturaRepo.cursoSeccionDeSesion(...args);
    }
    firmarIngreso(...args) {
        return this.firmasRepo.firmarIngreso(...args);
    }
    firmarSalida(...args) {
        return this.firmasRepo.firmarSalida(...args);
    }
    registrarSalidaReal(...args) {
        return this.firmasRepo.registrarSalidaReal(...args);
    }
    actualizarTema(...args) {
        return this.firmasRepo.actualizarTema(...args);
    }
    reemplazar(...args) {
        return this.firmasRepo.reemplazar(...args);
    }
    solicitarJustificacion(...args) {
        return this.justificacionesRepo.solicitarJustificacion(...args);
    }
    resolverJustificacion(id, estado, usuarioId, comentario, rol) {
        return this.justificacionesRepo.resolverJustificacion(id, estado, usuarioId, comentario, rol);
    }
    historialJustificaciones(...args) {
        return this.justificacionesRepo.historialJustificaciones(...args);
    }
    justificacionesPorEstado(...args) {
        return this.justificacionesRepo.justificacionesPorEstado(...args);
    }
    minutosPerdidosPorDocente(...args) {
        return this.justificacionesRepo.minutosPerdidosPorDocente(...args);
    }
    registrarAlertaEnviada(...args) {
        return this.justificacionesRepo.registrarAlertaEnviada(...args);
    }
    usuariosConRol(...args) {
        return this.lecturaRepo.usuariosConRol(...args);
    }
    diasSinClases(...args) {
        return this.justificacionesRepo.diasSinClases(...args);
    }
    diasPermisoPersonal(...args) {
        return this.justificacionesRepo.diasPermisoPersonal(...args);
    }
    docenteDePersona(...args) {
        return this.lecturaRepo.docenteDePersona(...args);
    }
    docenteActivo(...args) {
        return this.lecturaRepo.docenteActivo(...args);
    }
    valoresVariables(...args) {
        return this.lecturaRepo.valoresVariables(...args);
    }
    constructor(db, lecturaRepo, firmasRepo, justificacionesRepo){
        this.lecturaRepo = lecturaRepo ?? new _sesioneslecturarepository.SesionesLecturaRepository(db);
        this.firmasRepo = firmasRepo ?? new _sesionesfirmasrepository.SesionesFirmasRepository(db);
        this.justificacionesRepo = justificacionesRepo ?? new _sesionesjustificacionesrepository.SesionesJustificacionesRepository(db);
    }
};
SesionesClaseRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_param(1, (0, _common.Optional)()),
    _ts_param(2, (0, _common.Optional)()),
    _ts_param(3, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database,
        typeof _sesioneslecturarepository.SesionesLecturaRepository === "undefined" ? Object : _sesioneslecturarepository.SesionesLecturaRepository,
        typeof _sesionesfirmasrepository.SesionesFirmasRepository === "undefined" ? Object : _sesionesfirmasrepository.SesionesFirmasRepository,
        typeof _sesionesjustificacionesrepository.SesionesJustificacionesRepository === "undefined" ? Object : _sesionesjustificacionesrepository.SesionesJustificacionesRepository
    ])
], SesionesClaseRepository);

//# sourceMappingURL=sesiones-clase.repository.js.map