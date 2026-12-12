"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "HorariosJornadaRepository", {
    enumerable: true,
    get: function() {
        return HorariosJornadaRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
const _constants = require("../constants");
const _utils = require("../utils");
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
let HorariosJornadaRepository = class HorariosJornadaRepository {
    async horasPorCurso(seccionId) {
        const [{ minutosHoraPedagogica }, bloquesClase] = await Promise.all([
            this.obtenerParametrosJornada(),
            this.db.select({
                cursoSeccionId: _schema.horarios.cursoSeccionId,
                horaInicio: _schema.horarios.horaInicio,
                horaFin: _schema.horarios.horaFin
            }).from(_schema.horarios).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.horarios.seccionId, seccionId), (0, _drizzleorm.eq)(_schema.horarios.tipoBloque, "clase")))
        ]);
        const resultado = {};
        for (const b of bloquesClase){
            if (!b.cursoSeccionId) continue;
            const minInicio = (0, _utils.convertirHoraAMinutos)(b.horaInicio);
            const minFin = (0, _utils.convertirHoraAMinutos)(b.horaFin);
            const horasPedagogicas = Math.round((minFin - minInicio) / minutosHoraPedagogica);
            resultado[b.cursoSeccionId] = (resultado[b.cursoSeccionId] ?? 0) + horasPedagogicas;
        }
        return resultado;
    }
    async obtenerParametrosJornada() {
        const codigos = [
            _constants.VARIABLES_JORNADA.MINUTOS_HORA_PEDAGOGICA,
            _constants.VARIABLES_JORNADA.HORAS_PEDAGOGICAS_DIA,
            _constants.VARIABLES_JORNADA.RECREO_DESPUES_DE_HORA,
            _constants.VARIABLES_JORNADA.MINUTOS_RECREO
        ];
        const filas = await this.db.select({
            codigo: _schema.variablesSistema.codigo,
            valor: _schema.variablesSistema.valor
        }).from(_schema.variablesSistema).where((0, _drizzleorm.and)((0, _drizzleorm.inArray)(_schema.variablesSistema.codigo, codigos), (0, _drizzleorm.eq)(_schema.variablesSistema.vigente, true)));
        const mapa = new Map();
        for (const f of filas){
            if (f.valor !== null && f.valor !== undefined) {
                mapa.set(f.codigo, f.valor);
            }
        }
        for (const codigo of codigos){
            if (!mapa.has(codigo)) {
                throw new _common.InternalServerErrorException(`Variable de sistema obligatoria '${codigo}' no encontrada o no vigente.`);
            }
        }
        const minutosHoraPedagogica = parseInt(mapa.get(_constants.VARIABLES_JORNADA.MINUTOS_HORA_PEDAGOGICA), 10);
        const horasPedagogicasDia = parseInt(mapa.get(_constants.VARIABLES_JORNADA.HORAS_PEDAGOGICAS_DIA), 10);
        const recreoDespuesDeHora = parseInt(mapa.get(_constants.VARIABLES_JORNADA.RECREO_DESPUES_DE_HORA), 10);
        const minutosRecreo = parseInt(mapa.get(_constants.VARIABLES_JORNADA.MINUTOS_RECREO), 10);
        if (isNaN(minutosHoraPedagogica) || minutosHoraPedagogica <= 0 || isNaN(horasPedagogicasDia) || horasPedagogicasDia <= 0 || isNaN(recreoDespuesDeHora) || recreoDespuesDeHora <= 0 || isNaN(minutosRecreo) || minutosRecreo <= 0) {
            throw new _common.InternalServerErrorException("Una o más variables de jornada contienen valores inválidos o menores o iguales a cero.");
        }
        return {
            minutosHoraPedagogica,
            horasPedagogicasDia,
            recreoDespuesDeHora,
            minutosRecreo
        };
    }
    async horaEntradaEstudiantes() {
        const filas = await this.db.select({
            horaEntrada: _schema.turnos.horaEntrada
        }).from(_schema.turnos).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.turnos.aplicaA, "estudiantes"), (0, _drizzleorm.eq)(_schema.turnos.activo, true))).limit(1);
        if (filas.length === 0 || !filas[0].horaEntrada) {
            throw new _common.InternalServerErrorException("No se encontró un turno activo configurado para estudiantes.");
        }
        return (0, _utils.normalizarHora)(filas[0].horaEntrada);
    }
    async cursosSeccionPorSeccion(seccionId) {
        return this.db.select({
            cursoSeccionId: _schema.cursosSeccion.id,
            cursoId: _schema.cursosSeccion.cursoId,
            cursoNombre: _schema.cursos.nombre,
            docenteId: _schema.cursosSeccion.docenteId
        }).from(_schema.cursosSeccion).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursosSeccion.cursoId, _schema.cursos.id)).where((0, _drizzleorm.eq)(_schema.cursosSeccion.seccionId, seccionId)).orderBy((0, _drizzleorm.asc)(_schema.cursos.nombre));
    }
    async horasPlanPorCurso(seccionId) {
        const filas = await this.db.select({
            cursoSeccionId: _schema.cursosSeccion.id,
            cursoNombre: _schema.cursos.nombre,
            horasPlan: _schema.planEstudios.horasSemanales
        }).from(_schema.cursosSeccion).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.cursosSeccion.seccionId, _schema.secciones.id)).innerJoin(_schema.planEstudios, (0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.planEstudios.gradoId, _schema.secciones.gradoId), (0, _drizzleorm.eq)(_schema.planEstudios.cursoId, _schema.cursosSeccion.cursoId), (0, _drizzleorm.eq)(_schema.planEstudios.activo, true))).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursosSeccion.cursoId, _schema.cursos.id)).where((0, _drizzleorm.eq)(_schema.cursosSeccion.seccionId, seccionId));
        const resultado = {};
        for (const f of filas){
            resultado[f.cursoSeccionId] = {
                cursoNombre: f.cursoNombre,
                horasPlan: f.horasPlan
            };
        }
        return resultado;
    }
    constructor(db){
        this.db = db;
    }
};
HorariosJornadaRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], HorariosJornadaRepository);

//# sourceMappingURL=horarios-jornada.repository.js.map