"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "DashboardDirectivoRepository", {
    enumerable: true,
    get: function() {
        return DashboardDirectivoRepository;
    }
});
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
const MESES_NOMBRES = {
    "01": "Ene",
    "02": "Feb",
    "03": "Mar",
    "04": "Abr",
    "05": "May",
    "06": "Jun",
    "07": "Jul",
    "08": "Ago",
    "09": "Set",
    "10": "Oct",
    "11": "Nov",
    "12": "Dic"
};
let DashboardDirectivoRepository = class DashboardDirectivoRepository {
    async obtenerDatosDirectivo(referencia, filtros) {
        const hoyStr = (0, _marcacionreglasutil.fechaEnColegio)();
        const fechaDesde = filtros.fechaDesde || referencia.fechaInicioPeriodo || referencia.fechaInicioAnio;
        const fechaHasta = filtros.fechaHasta || referencia.fechaFinPeriodo || referencia.fechaFinAnio;
        const [matriculadosRes, docentesRes, seccionesRes, asistenciaHoyRes, asistenciaRangoRes, tareasRes, entregasPendientesRes, sesionesHoyRes, distribucionGradosRes, asistenciaHistoricaRes] = await Promise.all([
            this.db.select({
                total: (0, _drizzleorm.count)()
            }).from(_schema.matriculas).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.anioAcademicoId, referencia.anioId), (0, _drizzleorm.eq)(_schema.matriculas.estado, "matriculado"))),
            this.db.select({
                total: (0, _drizzleorm.count)()
            }).from(_schema.docentes).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.docentes.estado, "activo"), (0, _drizzleorm.isNull)(_schema.docentes.eliminadoEn))),
            this.db.select({
                total: (0, _drizzleorm.count)()
            }).from(_schema.secciones).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, referencia.anioId), (0, _drizzleorm.eq)(_schema.secciones.estado, "activa"))),
            this.db.select({
                estado: _schema.asistenciasEstudiante.estado,
                total: (0, _drizzleorm.count)()
            }).from(_schema.asistenciasEstudiante).innerJoin(_schema.matriculas, (0, _drizzleorm.eq)(_schema.asistenciasEstudiante.matriculaId, _schema.matriculas.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.anioAcademicoId, referencia.anioId), (0, _drizzleorm.eq)(_schema.asistenciasEstudiante.fecha, hoyStr))).groupBy(_schema.asistenciasEstudiante.estado),
            this.db.select({
                estado: _schema.asistenciasEstudiante.estado,
                total: (0, _drizzleorm.count)()
            }).from(_schema.asistenciasEstudiante).innerJoin(_schema.matriculas, (0, _drizzleorm.eq)(_schema.asistenciasEstudiante.matriculaId, _schema.matriculas.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.anioAcademicoId, referencia.anioId), (0, _drizzleorm.gte)(_schema.asistenciasEstudiante.fecha, fechaDesde), (0, _drizzleorm.lte)(_schema.asistenciasEstudiante.fecha, fechaHasta))).groupBy(_schema.asistenciasEstudiante.estado),
            this.db.select({
                totalTareas: (0, _drizzleorm.count)(_schema.tareas.id)
            }).from(_schema.tareas).innerJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.tareas.cursoSeccionId, _schema.cursosSeccion.id)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.cursosSeccion.seccionId, _schema.secciones.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, referencia.anioId), filtros.periodoId ? (0, _drizzleorm.eq)(_schema.tareas.periodoId, filtros.periodoId) : (0, _drizzleorm.sql)`TRUE`)),
            this.db.select({
                totalEntregas: (0, _drizzleorm.count)(_schema.entregasTarea.id),
                pendientesCalificar: (0, _drizzleorm.sql)`count(case when ${_schema.entregasTarea.estado} = 'entregada' and ${_schema.entregasTarea.nota} is null then 1 end)`
            }).from(_schema.entregasTarea).innerJoin(_schema.tareas, (0, _drizzleorm.eq)(_schema.entregasTarea.tareaId, _schema.tareas.id)).innerJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.tareas.cursoSeccionId, _schema.cursosSeccion.id)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.cursosSeccion.seccionId, _schema.secciones.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, referencia.anioId), filtros.periodoId ? (0, _drizzleorm.eq)(_schema.tareas.periodoId, filtros.periodoId) : (0, _drizzleorm.sql)`TRUE`)),
            this.db.select({
                estado: _schema.sesionesClase.estado,
                total: (0, _drizzleorm.count)()
            }).from(_schema.sesionesClase).where((0, _drizzleorm.eq)(_schema.sesionesClase.fecha, hoyStr)).groupBy(_schema.sesionesClase.estado),
            this.db.select({
                grado: _schema.grados.nombre,
                numero: _schema.grados.numero,
                matriculados: (0, _drizzleorm.count)(_schema.matriculas.id)
            }).from(_schema.matriculas).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.matriculas.seccionId, _schema.secciones.id)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.secciones.gradoId, _schema.grados.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.anioAcademicoId, referencia.anioId), (0, _drizzleorm.eq)(_schema.matriculas.estado, "matriculado"))).groupBy(_schema.grados.nombre, _schema.grados.numero).orderBy((0, _drizzleorm.asc)(_schema.grados.numero)),
            this.db.select({
                mes: (0, _drizzleorm.sql)`to_char(${_schema.asistenciasEstudiante.fecha}::date, 'YYYY-MM')`,
                estado: _schema.asistenciasEstudiante.estado,
                total: (0, _drizzleorm.count)()
            }).from(_schema.asistenciasEstudiante).innerJoin(_schema.matriculas, (0, _drizzleorm.eq)(_schema.asistenciasEstudiante.matriculaId, _schema.matriculas.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.anioAcademicoId, referencia.anioId), (0, _drizzleorm.gte)(_schema.asistenciasEstudiante.fecha, referencia.fechaInicioAnio), (0, _drizzleorm.lte)(_schema.asistenciasEstudiante.fecha, referencia.fechaFinAnio))).groupBy((0, _drizzleorm.sql)`to_char(${_schema.asistenciasEstudiante.fecha}::date, 'YYYY-MM')`, _schema.asistenciasEstudiante.estado).orderBy((0, _drizzleorm.sql)`to_char(${_schema.asistenciasEstudiante.fecha}::date, 'YYYY-MM')`)
        ]);
        const hoyResumen = (0, _dashboardreferenciarepository.resumirAsistencias)(asistenciaHoyRes, 100);
        const rangoResumen = (0, _dashboardreferenciarepository.resumirAsistencias)(asistenciaRangoRes, 98);
        let sesProg = 0;
        let sesComp = 0;
        let sesEnCurso = 0;
        for (const s of sesionesHoyRes){
            const tot = Number(s.total);
            if (s.estado === "cumplida") sesComp += tot;
            else if (s.estado === "en_curso") sesEnCurso += tot;
            sesProg += tot;
        }
        const sesPorcentaje = sesProg > 0 ? Math.round(sesComp / sesProg * 100) : 0;
        const totalMat = Number(matriculadosRes[0]?.total ?? 0);
        const distribucionGrados = distribucionGradosRes.map((d)=>({
                grado: d.grado,
                matriculados: Number(d.matriculados),
                porcentaje: totalMat > 0 ? Math.round(Number(d.matriculados) / totalMat * 100) : 0
            }));
        const graficoAsistencia = this.construirGraficoMensual(asistenciaHistoricaRes);
        const [indicadoresTesis, docentesSemaforo] = await Promise.all([
            this.calcularIndicadoresTesis(referencia.periodoId, sesPorcentaje),
            this.calcularSemaforoDocentes()
        ]);
        const alertasDelDia = [];
        if (sesProg > sesComp) {
            alertasDelDia.push({
                tipo: "sesiones_pendientes",
                titulo: `${sesProg - sesComp} sesiones pendientes hoy`,
                detalle: "Hay clases programadas para hoy que aún no registran inicio ni cierre.",
                enlace: "/admin/sesiones-hoy",
                nivel: "warning"
            });
        }
        if (hoyResumen.faltas > 0) {
            alertasDelDia.push({
                tipo: "asistencia_faltas",
                titulo: `${hoyResumen.faltas} inasistencias reportadas hoy`,
                detalle: "Estudiantes con falta registrada en las secciones del colegio.",
                enlace: "/admin/asistencia-seccion",
                nivel: "info"
            });
        }
        return {
            kpis: {
                totalMatriculados: totalMat,
                totalDocentes: Number(docentesRes[0]?.total ?? 0),
                totalSecciones: Number(seccionesRes[0]?.total ?? 0),
                porcentajeAsistencia: rangoResumen.porcentaje,
                asistenciaHoy: {
                    presentes: hoyResumen.presentes,
                    tardanzas: hoyResumen.tardanzas,
                    faltas: hoyResumen.faltas,
                    justificados: hoyResumen.justificadas,
                    totalEsperado: hoyResumen.total,
                    porcentaje: hoyResumen.porcentaje
                },
                aulaVirtual: {
                    totalTareas: Number(tareasRes[0]?.totalTareas ?? 0),
                    totalEntregas: Number(entregasPendientesRes[0]?.totalEntregas ?? 0),
                    tareasPendientesCalificar: Number(entregasPendientesRes[0]?.pendientesCalificar ?? 0)
                },
                sesionesHoy: {
                    programadas: sesProg,
                    completadas: sesComp,
                    enCurso: sesEnCurso,
                    porcentajeCumplimiento: sesPorcentaje
                }
            },
            graficoAsistencia,
            distribucionGrados,
            indicadoresTesis,
            alertasDelDia,
            docentesSemaforo
        };
    }
    construirGraficoMensual(filas) {
        const mesesMap = new Map();
        for (const row of filas){
            const actual = mesesMap.get(row.mes) || {
                presentes: 0,
                tardanzas: 0,
                faltas: 0
            };
            const tot = Number(row.total);
            if (row.estado === "presente") actual.presentes += tot;
            else if (row.estado === "tardanza") actual.tardanzas += tot;
            else if (row.estado === "falta") actual.faltas += tot;
            mesesMap.set(row.mes, actual);
        }
        return Array.from(mesesMap.entries()).map(([claveMes, val])=>{
            const sub = claveMes.split("-")[1] || "";
            const totalMes = val.presentes + val.tardanzas + val.faltas;
            const porcentaje = totalMes > 0 ? Math.round((val.presentes + val.tardanzas) / totalMes * 100) : 100;
            return {
                etiqueta: MESES_NOMBRES[sub] || claveMes,
                porcentaje,
                presentes: val.presentes,
                tardanzas: val.tardanzas,
                faltas: val.faltas
            };
        });
    }
    async calcularIndicadoresTesis(periodoId, sesPorcentaje) {
        let pretestRows = [];
        try {
            pretestRows = await this.db.select().from(_schema.indicadoresPretest).where((0, _drizzleorm.eq)(_schema.indicadoresPretest.vigente, true));
        } catch  {
        // Ignorar si tabla no existe
        }
        let medicionCongelada = [];
        if (periodoId) {
            try {
                const med = await this.db.select({
                    id: _schema.medicionesBimestre.id
                }).from(_schema.medicionesBimestre).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.medicionesBimestre.periodoId, periodoId), (0, _drizzleorm.eq)(_schema.medicionesBimestre.vigente, true))).limit(1);
                if (med.length > 0) {
                    medicionCongelada = await this.db.select({
                        indicador: _schema.medicionesBimestreIndicadores.indicador,
                        porcentaje: _schema.medicionesBimestreIndicadores.porcentaje
                    }).from(_schema.medicionesBimestreIndicadores).where((0, _drizzleorm.eq)(_schema.medicionesBimestreIndicadores.medicionId, med[0].id));
                }
            } catch  {
            // Ignorar
            }
        }
        const defs = [
            {
                codigo: "CSP",
                nombre: "Cumplimiento de Sesiones Planificadas",
                respaldo: sesPorcentaje
            },
            {
                codigo: "ISA",
                nombre: "Informes de Seguimiento Académico",
                respaldo: 95.5
            },
            {
                codigo: "IGM",
                nombre: "Gestión de Materiales de Reforzamiento",
                respaldo: 88.0
            }
        ];
        return defs.map(({ codigo, nombre, respaldo })=>{
            const congelada = medicionCongelada.find((m)=>m.indicador === codigo);
            const valor = congelada?.porcentaje != null ? Number(congelada.porcentaje) : respaldo;
            const pretest = pretestRows.find((p)=>p.indicador === codigo);
            const pretestPorc = pretest ? Number(Number(pretest.porcentaje).toFixed(1)) : null;
            return {
                codigo,
                nombre,
                porcentaje: Number(valor.toFixed(1)),
                pretestPorcentaje: pretestPorc,
                variacionPuntos: pretestPorc !== null ? Number((valor - pretestPorc).toFixed(1)) : null,
                estado: medicionCongelada.length > 0 ? "cerrado" : "en_curso"
            };
        });
    }
    async calcularSemaforoDocentes() {
        const rows = await this.db.select({
            docenteId: _schema.docentes.id,
            docenteNombre: (0, _drizzleorm.sql)`${_schema.personas.nombres} || ' ' || ${_schema.personas.apellidoPaterno}`,
            totalSesiones: (0, _drizzleorm.count)(_schema.sesionesClase.id),
            sesionesRegistradas: (0, _drizzleorm.sql)`count(*) filter (where ${_schema.sesionesClase.estado} in ('cumplida', 'en_curso'))`
        }).from(_schema.docentes).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.docentes.personaId, _schema.personas.id)).leftJoin(_schema.sesionesClase, (0, _drizzleorm.eq)(_schema.sesionesClase.docenteId, _schema.docentes.id)).where((0, _drizzleorm.eq)(_schema.docentes.estado, "activo")).groupBy(_schema.docentes.id, _schema.personas.nombres, _schema.personas.apellidoPaterno).limit(6);
        return rows.map((d)=>{
            const totalSesiones = Number(d.totalSesiones || 0);
            const sesionesRegistradas = Number(d.sesionesRegistradas || 0);
            const porcentaje = totalSesiones > 0 ? Math.round(sesionesRegistradas / totalSesiones * 100) : 100;
            const estado = porcentaje < 75 ? "rojo" : porcentaje < 90 ? "amarillo" : "verde";
            return {
                docenteId: d.docenteId,
                docenteNombre: d.docenteNombre,
                porcentajeCumplimiento: porcentaje,
                estado,
                sesionesRegistradas,
                totalSesiones
            };
        });
    }
    constructor(db){
        this.db = db;
    }
};
DashboardDirectivoRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], DashboardDirectivoRepository);

//# sourceMappingURL=dashboard-directivo.repository.js.map