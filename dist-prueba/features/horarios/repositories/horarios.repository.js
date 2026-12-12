"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "HorariosRepository", {
    enumerable: true,
    get: function() {
        return HorariosRepository;
    }
});
const _common = require("@nestjs/common");
const _database = require("../../../core/database");
const _horariosbloquesrepository = require("./horarios-bloques.repository");
const _horariosconsultarepository = require("./horarios-consulta.repository");
const _horariosjornadarepository = require("./horarios-jornada.repository");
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
let HorariosRepository = class HorariosRepository {
    findBySeccion(seccionId) {
        return this.bloquesRepo.findBySeccion(seccionId);
    }
    consultarHorarioSeccionSql(seccionId) {
        return this.consultaRepo.consultarHorarioSeccionSql(seccionId);
    }
    findById(id) {
        return this.bloquesRepo.findById(id);
    }
    findSolapados(seccionId, dia, inicio, fin, exceptoId) {
        return this.bloquesRepo.findSolapados(seccionId, dia, inicio, fin, exceptoId);
    }
    findCruceDocente(anioId, docenteIdOCursoSeccionId, dia, inicio, fin, exceptoSeccionId) {
        return this.bloquesRepo.findCruceDocente(anioId, docenteIdOCursoSeccionId, dia, inicio, fin, exceptoSeccionId);
    }
    horasPorCurso(seccionId) {
        return this.jornadaRepo.horasPorCurso(seccionId);
    }
    obtenerParametrosJornada() {
        return this.jornadaRepo.obtenerParametrosJornada();
    }
    horaEntradaEstudiantes() {
        return this.jornadaRepo.horaEntradaEstudiantes();
    }
    cursosSeccionPorSeccion(seccionId) {
        return this.jornadaRepo.cursosSeccionPorSeccion(seccionId);
    }
    horasPlanPorCurso(seccionId) {
        return this.jornadaRepo.horasPlanPorCurso(seccionId);
    }
    create(data) {
        return this.bloquesRepo.create(data);
    }
    crearLote(seccionId, bloques, reemplazarExistentes) {
        return this.bloquesRepo.crearLote(seccionId, bloques, reemplazarExistentes);
    }
    update(id, data) {
        return this.bloquesRepo.update(id, data);
    }
    delete(id) {
        return this.bloquesRepo.delete(id);
    }
    tieneSesiones(id) {
        return this.bloquesRepo.tieneSesiones(id);
    }
    findByDocente(anioId, docenteId) {
        return this.consultaRepo.findByDocente(anioId, docenteId);
    }
    docentePorPersonaId(personaId) {
        return this.consultaRepo.docentePorPersonaId(personaId);
    }
    matriculaEstudiante(anioId, estudianteId) {
        return this.consultaRepo.matriculaEstudiante(anioId, estudianteId);
    }
    esApoderadoDeEstudiante(apoderadoPersonaId, estudianteId) {
        return this.consultaRepo.esApoderadoDeEstudiante(apoderadoPersonaId, estudianteId);
    }
    infoSeccion(seccionId) {
        return this.consultaRepo.infoSeccion(seccionId);
    }
    listarSeccionesYBloquesDeAnio(anioId, filtros) {
        return this.consultaRepo.listarSeccionesYBloquesDeAnio(anioId, filtros);
    }
    constructor(db, bloquesRepo, consultaRepo, jornadaRepo){
        this.db = db;
        this.bloquesRepo = bloquesRepo ?? new _horariosbloquesrepository.HorariosBloquesRepository(db);
        this.consultaRepo = consultaRepo ?? new _horariosconsultarepository.HorariosConsultaRepository(db);
        this.jornadaRepo = jornadaRepo ?? new _horariosjornadarepository.HorariosJornadaRepository(db);
    }
};
HorariosRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_param(1, (0, _common.Optional)()),
    _ts_param(2, (0, _common.Optional)()),
    _ts_param(3, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database,
        typeof _horariosbloquesrepository.HorariosBloquesRepository === "undefined" ? Object : _horariosbloquesrepository.HorariosBloquesRepository,
        typeof _horariosconsultarepository.HorariosConsultaRepository === "undefined" ? Object : _horariosconsultarepository.HorariosConsultaRepository,
        typeof _horariosjornadarepository.HorariosJornadaRepository === "undefined" ? Object : _horariosjornadarepository.HorariosJornadaRepository
    ])
], HorariosRepository);

//# sourceMappingURL=horarios.repository.js.map