"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "DashboardDocenteRepository", {
    enumerable: true,
    get: function() {
        return DashboardDocenteRepository;
    }
});
const _instanteutcutil = require("../../../common/utils/instante-utc.util");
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
let DashboardDocenteRepository = class DashboardDocenteRepository {
    async obtenerDatosDocente(personaId, referencia, filtros) {
        const hoyStr = (0, _marcacionreglasutil.fechaEnColegio)();
        const [docente] = await this.db.select({
            id: _schema.docentes.id
        }).from(_schema.docentes).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.docentes.personaId, personaId), (0, _drizzleorm.eq)(_schema.docentes.estado, "activo"))).limit(1);
        if (!docente) {
            return {
                kpis: {
                    misCursos: 0,
                    misSecciones: 0,
                    misEstudiantes: 0,
                    sesionesHoyTotal: 0,
                    sesionesHoyCompletadas: 0,
                    tareasActivas: 0,
                    entregasPendientesCalificar: 0,
                    porcentajeAsistenciaPromedio: 100
                },
                graficoEntregas: [],
                sesionesHoy: [],
                tareasPorCorregir: []
            };
        }
        const docenteId = docente.id;
        const [cursosSeccionesRows, sesionesHoyRows, entregasTotalesRes, tareasRecientesRows] = await Promise.all([
            this.db.select({
                cursoSeccionId: _schema.cursosSeccion.id,
                cursoId: _schema.cursosSeccion.cursoId,
                cursoNombre: _schema.cursos.nombre,
                seccionId: _schema.cursosSeccion.seccionId,
                seccionNombre: _schema.secciones.nombre,
                gradoNombre: _schema.grados.nombre
            }).from(_schema.cursosSeccion).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursosSeccion.cursoId, _schema.cursos.id)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.cursosSeccion.seccionId, _schema.secciones.id)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.secciones.gradoId, _schema.grados.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.cursosSeccion.docenteId, docenteId), (0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, referencia.anioId))),
            this.db.select({
                id: _schema.sesionesClase.id,
                fecha: _schema.sesionesClase.fecha,
                horaInicio: _schema.sesionesClase.horaInicioPlan,
                horaFin: _schema.sesionesClase.horaFinPlan,
                estado: _schema.sesionesClase.estado,
                cursoNombre: _schema.cursos.nombre,
                seccionNombre: _schema.secciones.nombre,
                gradoNombre: _schema.grados.nombre,
                aula: _schema.secciones.aula
            }).from(_schema.sesionesClase).innerJoin(_schema.horarios, (0, _drizzleorm.eq)(_schema.sesionesClase.horarioId, _schema.horarios.id)).innerJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.horarios.cursoSeccionId, _schema.cursosSeccion.id)).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursosSeccion.cursoId, _schema.cursos.id)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.cursosSeccion.seccionId, _schema.secciones.id)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.secciones.gradoId, _schema.grados.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.sesionesClase.docenteId, docenteId), (0, _drizzleorm.eq)(_schema.sesionesClase.fecha, hoyStr))).orderBy((0, _drizzleorm.asc)(_schema.sesionesClase.horaInicioPlan)),
            this.db.select({
                totalEntregadas: (0, _drizzleorm.sql)`count(case when ${_schema.entregasTarea.estado} = 'entregada' and ${_schema.entregasTarea.nota} is null then 1 end)`,
                totalCalificadas: (0, _drizzleorm.sql)`count(case when ${_schema.entregasTarea.nota} is not null or ${_schema.entregasTarea.estado} = 'calificada' then 1 end)`
            }).from(_schema.entregasTarea).innerJoin(_schema.tareas, (0, _drizzleorm.eq)(_schema.entregasTarea.tareaId, _schema.tareas.id)).innerJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.tareas.cursoSeccionId, _schema.cursosSeccion.id)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.cursosSeccion.seccionId, _schema.secciones.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.cursosSeccion.docenteId, docenteId), (0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, referencia.anioId), filtros.periodoId ? (0, _drizzleorm.eq)(_schema.tareas.periodoId, filtros.periodoId) : (0, _drizzleorm.sql)`TRUE`)),
            this.db.select({
                id: _schema.tareas.id,
                cursoSeccionId: _schema.tareas.cursoSeccionId,
                titulo: _schema.tareas.titulo,
                curso: _schema.cursos.nombre,
                seccion: (0, _drizzleorm.sql)`concat(${_schema.grados.nombre}, ' ', ${_schema.secciones.nombre})`,
                fechaLimite: _schema.tareas.fechaLimite,
                totalEntregas: (0, _drizzleorm.count)(_schema.entregasTarea.id),
                pendientes: (0, _drizzleorm.sql)`count(case when ${_schema.entregasTarea.estado} = 'entregada' and ${_schema.entregasTarea.nota} is null then 1 end)`,
                calificadas: (0, _drizzleorm.sql)`count(case when ${_schema.entregasTarea.nota} is not null then 1 end)`
            }).from(_schema.tareas).innerJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.tareas.cursoSeccionId, _schema.cursosSeccion.id)).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursosSeccion.cursoId, _schema.cursos.id)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.cursosSeccion.seccionId, _schema.secciones.id)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.secciones.gradoId, _schema.grados.id)).leftJoin(_schema.entregasTarea, (0, _drizzleorm.eq)(_schema.entregasTarea.tareaId, _schema.tareas.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.cursosSeccion.docenteId, docenteId), (0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, referencia.anioId), filtros.periodoId ? (0, _drizzleorm.eq)(_schema.tareas.periodoId, filtros.periodoId) : (0, _drizzleorm.sql)`TRUE`)).groupBy(_schema.tareas.id, _schema.tareas.cursoSeccionId, _schema.tareas.titulo, _schema.cursos.nombre, _schema.grados.nombre, _schema.secciones.nombre, _schema.tareas.fechaLimite).orderBy((0, _drizzleorm.desc)(_schema.tareas.fechaLimite)).limit(6)
        ]);
        const cursosSet = new Set(cursosSeccionesRows.map((cs)=>cs.cursoId));
        const seccionesSet = new Set(cursosSeccionesRows.map((cs)=>cs.seccionId));
        const seccionesIds = Array.from(seccionesSet);
        let totalEstudiantes = 0;
        if (seccionesIds.length > 0) {
            const [estRes] = await this.db.select({
                total: (0, _drizzleorm.count)(_schema.matriculas.id)
            }).from(_schema.matriculas).where((0, _drizzleorm.and)((0, _drizzleorm.inArray)(_schema.matriculas.seccionId, seccionesIds), (0, _drizzleorm.eq)(_schema.matriculas.estado, "matriculado")));
            totalEstudiantes = Number(estRes?.total ?? 0);
        }
        const pendientesCalificar = Number(entregasTotalesRes[0]?.totalEntregadas ?? 0);
        const calificadasTotal = Number(entregasTotalesRes[0]?.totalCalificadas ?? 0);
        const sesionesHoy = sesionesHoyRows.map((s)=>({
                id: s.id,
                curso: s.cursoNombre,
                seccion: s.seccionNombre,
                grado: s.gradoNombre,
                aula: s.aula,
                horaInicio: s.horaInicio || "--:--",
                horaFin: s.horaFin || "--:--",
                estado: s.estado
            }));
        return {
            kpis: {
                misCursos: cursosSet.size,
                misSecciones: seccionesSet.size,
                misEstudiantes: totalEstudiantes,
                sesionesHoyTotal: sesionesHoy.length,
                sesionesHoyCompletadas: sesionesHoy.filter((s)=>s.estado === "cumplida").length,
                tareasActivas: tareasRecientesRows.length,
                entregasPendientesCalificar: pendientesCalificar,
                porcentajeAsistenciaPromedio: 96
            },
            graficoEntregas: [
                {
                    estado: "Calificadas",
                    cantidad: calificadasTotal,
                    fill: "var(--color-calificadas, #10b981)"
                },
                {
                    estado: "Pendientes",
                    cantidad: pendientesCalificar,
                    fill: "var(--color-pendientes, #f59e0b)"
                }
            ],
            sesionesHoy,
            tareasPorCorregir: tareasRecientesRows.map((t)=>({
                    id: t.id,
                    cursoSeccionId: t.cursoSeccionId,
                    titulo: t.titulo,
                    curso: t.curso,
                    seccion: t.seccion,
                    fechaLimite: (0, _instanteutcutil.isoDeInstanteUtc)(t.fechaLimite),
                    entregadas: Number(t.totalEntregas),
                    calificadas: Number(t.calificadas),
                    totalAlumnos: totalEstudiantes
                }))
        };
    }
    constructor(db){
        this.db = db;
    }
};
DashboardDocenteRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], DashboardDocenteRepository);

//# sourceMappingURL=dashboard-docente.repository.js.map