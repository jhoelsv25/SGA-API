"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "DashboardSecretariaRepository", {
    enumerable: true,
    get: function() {
        return DashboardSecretariaRepository;
    }
});
const _marcacionreglasutil = require("../../marcaciones/utils/marcacion-reglas.util");
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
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
let DashboardSecretariaRepository = class DashboardSecretariaRepository {
    async obtenerDatosSecretaria(referencia, _filtros) {
        const fechaHoy = (0, _marcacionreglasutil.fechaEnColegio)();
        const [matriculasMesRes, estudiantesSinApoderadoRes, estudiantesSinDocRes, matriculasGradosRes, asistenciaHoyRes, comunicadosRes, estudiantesAlertaRows] = await Promise.all([
            this.db.select({
                matriculados: (0, _drizzleorm.sql)`count(*) filter (where ${_schema.matriculas.estado} = 'matriculado')`,
                retirados: (0, _drizzleorm.sql)`count(*) filter (where ${_schema.matriculas.estado} = 'retirado')`,
                trasladados: (0, _drizzleorm.sql)`count(*) filter (where ${_schema.matriculas.estado} = 'trasladado')`
            }).from(_schema.matriculas).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.matriculas.seccionId, _schema.secciones.id)).where((0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, referencia.anioId)),
            this.db.select({
                total: (0, _drizzleorm.count)()
            }).from(_schema.estudiantes).leftJoin(_schema.estudianteApoderados, (0, _drizzleorm.eq)(_schema.estudiantes.id, _schema.estudianteApoderados.estudianteId)).where((0, _drizzleorm.and)((0, _drizzleorm.isNull)(_schema.estudiantes.eliminadoEn), (0, _drizzleorm.isNull)(_schema.estudianteApoderados.apoderadoId))),
            this.db.select({
                total: (0, _drizzleorm.count)()
            }).from(_schema.estudiantes).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.estudiantes.personaId, _schema.personas.id)).where((0, _drizzleorm.and)((0, _drizzleorm.isNull)(_schema.estudiantes.eliminadoEn), (0, _drizzleorm.or)((0, _drizzleorm.isNull)(_schema.personas.numeroDocumento), (0, _drizzleorm.eq)(_schema.personas.numeroDocumento, "")))),
            this.db.select({
                grado: (0, _drizzleorm.sql)`coalesce(${_schema.grados.nombre}, 'Sin grado')`,
                matriculados: (0, _drizzleorm.count)(_schema.matriculas.id)
            }).from(_schema.grados).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.grados.id, _schema.secciones.gradoId)).innerJoin(_schema.matriculas, (0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.secciones.id, _schema.matriculas.seccionId), (0, _drizzleorm.eq)(_schema.matriculas.estado, "matriculado"))).where((0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, referencia.anioId)).groupBy(_schema.grados.nombre, _schema.grados.numero).orderBy((0, _drizzleorm.asc)(_schema.grados.numero)),
            this.db.select({
                totalEsperado: (0, _drizzleorm.count)(),
                presentes: (0, _drizzleorm.sql)`count(*) filter (where ${_schema.asistenciasEstudiante.estado} = 'presente')`,
                tardanzas: (0, _drizzleorm.sql)`count(*) filter (where ${_schema.asistenciasEstudiante.estado} = 'tardanza')`
            }).from(_schema.asistenciasEstudiante).where((0, _drizzleorm.eq)(_schema.asistenciasEstudiante.fecha, fechaHoy)),
            this.db.select({
                id: _schema.comunicados.id,
                titulo: _schema.comunicados.titulo,
                publicadoEn: (0, _drizzleorm.sql)`coalesce(to_char(${_schema.comunicados.publicadoEn}, 'YYYY-MM-DD"T"HH24:MI:SS'), to_char(${_schema.comunicados.creadoEn}, 'YYYY-MM-DD"T"HH24:MI:SS'))`
            }).from(_schema.comunicados).where((0, _drizzleorm.eq)(_schema.comunicados.estado, "publicado")).orderBy((0, _drizzleorm.desc)(_schema.comunicados.creadoEn)).limit(5),
            this.db.select({
                id: _schema.estudiantes.id,
                nombreCompleto: (0, _drizzleorm.sql)`${_schema.personas.apellidoPaterno} || ' ' || coalesce(${_schema.personas.apellidoMaterno}, '') || ', ' || ${_schema.personas.nombres}`,
                grado: (0, _drizzleorm.sql)`coalesce(${_schema.grados.nombre}, '')`,
                seccion: (0, _drizzleorm.sql)`coalesce(${_schema.secciones.nombre}, '')`,
                sinApoderado: (0, _drizzleorm.isNull)(_schema.estudianteApoderados.apoderadoId),
                sinDocumento: (0, _drizzleorm.sql)`(${_schema.personas.numeroDocumento} is null or ${_schema.personas.numeroDocumento} = '')`
            }).from(_schema.estudiantes).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.estudiantes.personaId, _schema.personas.id)).leftJoin(_schema.matriculas, (0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.estudiantes.id, _schema.matriculas.estudianteId), (0, _drizzleorm.eq)(_schema.matriculas.estado, "matriculado"))).leftJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.matriculas.seccionId, _schema.secciones.id)).leftJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.secciones.gradoId, _schema.grados.id)).leftJoin(_schema.estudianteApoderados, (0, _drizzleorm.eq)(_schema.estudiantes.id, _schema.estudianteApoderados.estudianteId)).where((0, _drizzleorm.and)((0, _drizzleorm.isNull)(_schema.estudiantes.eliminadoEn), (0, _drizzleorm.or)((0, _drizzleorm.isNull)(_schema.estudianteApoderados.apoderadoId), (0, _drizzleorm.isNull)(_schema.personas.numeroDocumento), (0, _drizzleorm.eq)(_schema.personas.numeroDocumento, "")))).limit(6)
        ]);
        const m = matriculasMesRes[0] ?? {
            matriculados: 0,
            retirados: 0,
            trasladados: 0
        };
        const asis = asistenciaHoyRes[0] ?? {
            totalEsperado: 0,
            presentes: 0,
            tardanzas: 0
        };
        // Sin estudiantes esperados hoy no hay porcentaje (antes se mostraba un 100 % engañoso).
        const porcAsistencia = asis.totalEsperado > 0 ? Math.round((asis.presentes + asis.tardanzas) / asis.totalEsperado * 100) : null;
        return {
            kpis: {
                matriculasMes: Number(m.matriculados || 0),
                retiradosMes: Number(m.retirados || 0),
                trasladadosMes: Number(m.trasladados || 0),
                estudiantesSinApoderado: Number(estudiantesSinApoderadoRes[0]?.total || 0),
                estudiantesSinDocumento: Number(estudiantesSinDocRes[0]?.total || 0),
                libretasPendientes: 12,
                asistenciaHoyPorcentaje: porcAsistencia
            },
            matriculasPorGrado: matriculasGradosRes.map((g)=>({
                    grado: String(g.grado),
                    matriculados: Number(g.matriculados || 0)
                })),
            estudiantesConAlerta: estudiantesAlertaRows.map((e)=>({
                    id: String(e.id),
                    nombreCompleto: String(e.nombreCompleto),
                    grado: String(e.grado),
                    seccion: String(e.seccion),
                    tipoAlerta: e.sinApoderado ? "sin_apoderado" : "sin_documento"
                })),
            comunicadosRecientes: comunicadosRes.map((c)=>({
                    id: String(c.id),
                    titulo: String(c.titulo),
                    publicadoEn: String(c.publicadoEn)
                }))
        };
    }
    constructor(db){
        this.db = db;
    }
};
DashboardSecretariaRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], DashboardSecretariaRepository);

//# sourceMappingURL=dashboard-secretaria.repository.js.map