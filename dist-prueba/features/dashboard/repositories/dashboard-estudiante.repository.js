"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "DashboardEstudianteRepository", {
    enumerable: true,
    get: function() {
        return DashboardEstudianteRepository;
    }
});
const _instanteutcutil = require("../../../common/utils/instante-utc.util");
const _marcacionreglasutil = require("../../marcaciones/utils/marcacion-reglas.util");
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
const _dashboardreferenciarepository = require("./dashboard-referencia.repository");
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
let DashboardEstudianteRepository = class DashboardEstudianteRepository {
    respuestaVacia(estudiantesAsociados) {
        return {
            kpis: {
                porcentajeAsistencia: 100,
                presentes: 0,
                tardanzas: 0,
                faltas: 0,
                justificadas: 0,
                cursosInscritos: 0,
                tareasPendientes: 0,
                tareasEntregadas: 0
            },
            graficoTareas: [],
            proximasTareas: [],
            horarioHoy: [],
            estudiantesAsociados
        };
    }
    async obtenerDatosEstudiante(personaId, esApoderado, referencia, filtros) {
        const hoyStr = (0, _marcacionreglasutil.fechaEnColegio)();
        let estudianteId = filtros.estudianteId;
        let estudiantesAsociados = [];
        if (esApoderado) {
            const [apoderado] = await this.db.select({
                id: _schema.apoderados.id
            }).from(_schema.apoderados).where((0, _drizzleorm.eq)(_schema.apoderados.personaId, personaId)).limit(1);
            if (apoderado) {
                const hijosRows = await this.db.select({
                    id: _schema.estudiantes.id,
                    nombres: _schema.personas.nombres,
                    apellidoPaterno: _schema.personas.apellidoPaterno,
                    apellidoMaterno: _schema.personas.apellidoMaterno,
                    gradoNombre: _schema.grados.nombre,
                    seccionNombre: _schema.secciones.nombre
                }).from(_schema.estudianteApoderados).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.estudianteApoderados.estudianteId, _schema.estudiantes.id)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.estudiantes.personaId, _schema.personas.id)).leftJoin(_schema.matriculas, (0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.estudianteId, _schema.estudiantes.id), (0, _drizzleorm.eq)(_schema.matriculas.anioAcademicoId, referencia.anioId), (0, _drizzleorm.eq)(_schema.matriculas.estado, "matriculado"))).leftJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.matriculas.seccionId, _schema.secciones.id)).leftJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.secciones.gradoId, _schema.grados.id)).where((0, _drizzleorm.eq)(_schema.estudianteApoderados.apoderadoId, apoderado.id));
                estudiantesAsociados = hijosRows.map((h)=>({
                        id: h.id,
                        nombreCompleto: [
                            h.nombres,
                            h.apellidoPaterno,
                            h.apellidoMaterno
                        ].filter(Boolean).join(" "),
                        grado: h.gradoNombre || "Sin asignar",
                        seccion: h.seccionNombre || "-"
                    }));
                if (!estudianteId && estudiantesAsociados.length > 0) {
                    estudianteId = estudiantesAsociados[0].id;
                }
            }
        } else {
            const [estudiante] = await this.db.select({
                id: _schema.estudiantes.id
            }).from(_schema.estudiantes).where((0, _drizzleorm.eq)(_schema.estudiantes.personaId, personaId)).limit(1);
            if (estudiante) estudianteId = estudiante.id;
        }
        if (!estudianteId) return this.respuestaVacia(estudiantesAsociados);
        const [matricula] = await this.db.select({
            id: _schema.matriculas.id,
            seccionId: _schema.matriculas.seccionId
        }).from(_schema.matriculas).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.estudianteId, estudianteId), (0, _drizzleorm.eq)(_schema.matriculas.anioAcademicoId, referencia.anioId), (0, _drizzleorm.eq)(_schema.matriculas.estado, "matriculado"))).limit(1);
        if (!matricula) return this.respuestaVacia(estudiantesAsociados);
        const [asistenciasRes, tareasPublicadasRows, entregasRealizadasRows, horarioHoyRows] = await Promise.all([
            this.db.select({
                estado: _schema.asistenciasEstudiante.estado,
                total: (0, _drizzleorm.count)()
            }).from(_schema.asistenciasEstudiante).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.asistenciasEstudiante.matriculaId, matricula.id), referencia.fechaInicioPeriodo ? (0, _drizzleorm.gte)(_schema.asistenciasEstudiante.fecha, referencia.fechaInicioPeriodo) : (0, _drizzleorm.sql)`TRUE`, referencia.fechaFinPeriodo ? (0, _drizzleorm.lte)(_schema.asistenciasEstudiante.fecha, referencia.fechaFinPeriodo) : (0, _drizzleorm.sql)`TRUE`)).groupBy(_schema.asistenciasEstudiante.estado),
            this.db.select({
                id: _schema.tareas.id,
                cursoSeccionId: _schema.tareas.cursoSeccionId,
                titulo: _schema.tareas.titulo,
                cursoNombre: _schema.cursos.nombre,
                fechaLimite: _schema.tareas.fechaLimite,
                tipo: _schema.tareas.tipo,
                puntajeMaximo: _schema.tareas.puntajeMaximo
            }).from(_schema.tareas).innerJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.tareas.cursoSeccionId, _schema.cursosSeccion.id)).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursosSeccion.cursoId, _schema.cursos.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.cursosSeccion.seccionId, matricula.seccionId), (0, _drizzleorm.eq)(_schema.tareas.estado, "publicada"), filtros.periodoId ? (0, _drizzleorm.eq)(_schema.tareas.periodoId, filtros.periodoId) : (0, _drizzleorm.sql)`TRUE`)).orderBy((0, _drizzleorm.asc)(_schema.tareas.fechaLimite)),
            this.db.select({
                tareaId: _schema.entregasTarea.tareaId,
                estado: _schema.entregasTarea.estado,
                nota: _schema.entregasTarea.nota,
                entregadaEn: _schema.entregasTarea.entregadaEn
            }).from(_schema.entregasTarea).where((0, _drizzleorm.eq)(_schema.entregasTarea.matriculaId, matricula.id)),
            this.db.select({
                id: _schema.sesionesClase.id,
                cursoNombre: _schema.cursos.nombre,
                docenteNombre: (0, _drizzleorm.sql)`concat(${_schema.personas.nombres}, ' ', ${_schema.personas.apellidoPaterno})`,
                aula: _schema.secciones.aula,
                horaInicio: _schema.sesionesClase.horaInicioPlan,
                horaFin: _schema.sesionesClase.horaFinPlan,
                estado: _schema.sesionesClase.estado
            }).from(_schema.sesionesClase).innerJoin(_schema.horarios, (0, _drizzleorm.eq)(_schema.sesionesClase.horarioId, _schema.horarios.id)).innerJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.horarios.cursoSeccionId, _schema.cursosSeccion.id)).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursosSeccion.cursoId, _schema.cursos.id)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.cursosSeccion.seccionId, _schema.secciones.id)).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.sesionesClase.docenteId, _schema.docentes.id)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.docentes.personaId, _schema.personas.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.cursosSeccion.seccionId, matricula.seccionId), (0, _drizzleorm.eq)(_schema.sesionesClase.fecha, hoyStr))).orderBy((0, _drizzleorm.asc)(_schema.sesionesClase.horaInicioPlan))
        ]);
        const asistenciaResumen = (0, _dashboardreferenciarepository.resumirAsistencias)(asistenciasRes, 100);
        const entregasMap = new Map(entregasRealizadasRows.map((e)=>[
                e.tareaId,
                e
            ]));
        let tareasPendientes = 0;
        let tareasEntregadas = 0;
        const proximasTareas = tareasPublicadasRows.map((t)=>{
            const entrega = entregasMap.get(t.id);
            let estadoEntrega = "pendiente";
            let nota = null;
            if (entrega) {
                tareasEntregadas++;
                if (entrega.nota !== null && entrega.nota !== undefined) {
                    estadoEntrega = "calificada";
                    nota = Number(entrega.nota);
                } else {
                    estadoEntrega = "entregada";
                }
            } else {
                tareasPendientes++;
            }
            return {
                id: t.id,
                cursoSeccionId: t.cursoSeccionId,
                titulo: t.titulo,
                curso: t.cursoNombre,
                fechaLimite: (0, _instanteutcutil.isoDeInstanteUtc)(t.fechaLimite),
                tipo: t.tipo,
                puntajeMaximo: Number(t.puntajeMaximo),
                estadoEntrega,
                nota
            };
        });
        return {
            kpis: {
                porcentajeAsistencia: asistenciaResumen.porcentaje,
                presentes: asistenciaResumen.presentes,
                tardanzas: asistenciaResumen.tardanzas,
                faltas: asistenciaResumen.faltas,
                justificadas: asistenciaResumen.justificadas,
                cursosInscritos: 10,
                tareasPendientes,
                tareasEntregadas
            },
            graficoTareas: [
                {
                    estado: "Entregadas",
                    cantidad: tareasEntregadas,
                    fill: "var(--color-entregadas, #10b981)"
                },
                {
                    estado: "Pendientes",
                    cantidad: tareasPendientes,
                    fill: "var(--color-pendientes, #f59e0b)"
                }
            ],
            proximasTareas: proximasTareas.slice(0, 6),
            horarioHoy: horarioHoyRows.map((h)=>({
                    id: h.id,
                    curso: h.cursoNombre,
                    docente: h.docenteNombre,
                    aula: h.aula,
                    horaInicio: h.horaInicio || "--:--",
                    horaFin: h.horaFin || "--:--",
                    estado: h.estado
                })),
            estudiantesAsociados
        };
    }
    constructor(db){
        this.db = db;
    }
};
DashboardEstudianteRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], DashboardEstudianteRepository);

//# sourceMappingURL=dashboard-estudiante.repository.js.map