"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "IndicadoresApoyoService", {
    enumerable: true,
    get: function() {
        return IndicadoresApoyoService;
    }
});
const _fichadocenteutil = require("../../../common/utils/ficha-docente.util");
const _common = require("@nestjs/common");
const _aniolectivo = require("../../../common/anio-lectivo");
const _auditservice = require("../../../common/services/audit.service");
const _database = require("../../../core/database");
const _utils = require("../../marcaciones/utils");
const _constants = require("../constants");
const _indicadoresapoyorepository = require("../repositories/indicadores-apoyo.repository");
const _indicadorescalculorepository = require("../repositories/indicadores-calculo.repository");
const _utils1 = require("../utils");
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
let IndicadoresApoyoService = class IndicadoresApoyoService {
    /** Director y Subdirector: indicadores del colegio (o de un docente) con ranking. */ async consultar(query) {
        return (await this.armar(query, {
            conRanking: true
        })).response;
    }
    /** Docente con alcance propio: solo sus indicadores, sin ranking ni datos de otros. */ async consultarMios(personaId, query) {
        const docente = await this.calculoRepository.obtenerDocentePorPersonaId(personaId);
        if (!docente) throw (0, _fichadocenteutil.sinFichaDocente)();
        return (await this.armar({
            ...query,
            docenteId: docente.id
        }, {
            conRanking: false
        })).response;
    }
    async exportarExcel(query, actorId, actorNombre, ip) {
        const datos = await this.armar(query, {
            conRanking: true
        });
        const buffer = await (0, _utils1.generarExcelApoyo)({
            generadoPor: actorNombre,
            institucion: await this.datosInstitucion(),
            periodoNombre: datos.response.periodoNombre,
            ctx: datos.ctx,
            resumenPorDocente: (0, _utils1.ordenarRanking)((0, _utils1.rankingDeDocentes)(datos.filas.sesiones, datos.filas.ausencias, datos.filas.justificaciones, datos.ctx), query.ordenarPor ?? "jornadasEfectivas", query.orden ?? "desc"),
            sesiones: datos.filas.sesiones,
            ausencias: datos.filas.ausencias,
            justificaciones: datos.filas.justificaciones
        });
        const slug = (datos.response.periodoNombre ?? "general").toLowerCase().replace(/[^a-z0-9]+/g, "-");
        await this.auditService.log({
            usuarioId: actorId,
            accion: "crear",
            tabla: "exportaciones_indicadores_apoyo_excel",
            direccionIp: ip
        });
        return {
            buffer,
            nombreArchivo: `indicadores-apoyo-${slug}.xlsx`
        };
    }
    async armar(query, opciones) {
        if (query.fechaInicio && query.fechaFin && query.fechaFin < query.fechaInicio) {
            throw new _common.BadRequestException(_constants.MENSAJES_INDICADORES.FECHAS_INCOHERENTES);
        }
        const anioAcademicoId = this.anioLectivoCls.id() ?? await this.repository.anioEnCurso();
        if (!anioAcademicoId) throw new _common.BadRequestException("No hay un año escolar en curso.");
        const periodos = await this.repository.listarPeriodos(anioAcademicoId);
        const hoy = (0, _utils.ahoraEnColegio)().fecha;
        // Rango consultado: bimestre elegido, fechas, o el bimestre en curso; si no hay, todo el año.
        let periodo = null;
        if (query.periodoId) {
            periodo = periodos.find((p)=>p.id === query.periodoId) ?? null;
            if (!periodo) throw new _common.NotFoundException(_constants.MENSAJES_INDICADORES.PERIODO_NO_ENCONTRADO);
        } else if (!query.fechaInicio && !query.fechaFin) {
            periodo = periodos.find((p)=>p.estado === "en_curso") ?? null;
        }
        const inicioAnio = periodos[0]?.fechaInicio ?? hoy;
        const finAnio = periodos[periodos.length - 1]?.fechaFin ?? hoy;
        const desde = periodo?.fechaInicio ?? query.fechaInicio ?? inicioAnio;
        const hasta = periodo?.fechaFin ?? query.fechaFin ?? finAnio;
        // Se cargan las filas de todo el año una sola vez: sirven al resumen, al ranking y a la evolución.
        const filtros = {
            anioAcademicoId,
            desde: inicioAnio < desde ? inicioAnio : desde,
            hasta: finAnio > hasta ? finAnio : hasta,
            docenteId: query.docenteId,
            cursoId: query.cursoId,
            seccionId: query.seccionId
        };
        const filas = await this.cargarFilas(filtros);
        const avisoDias = await this.repository.avisoDiasJustificacion() ?? _constants.AVISO_DIAS_POR_DEFECTO;
        const diasSinClases = new Set(await this.repository.diasSinClases(filtros.desde, filtros.hasta > hoy ? filtros.hasta : hoy));
        const ctx = {
            desde,
            hasta,
            hoy,
            diasSinClases,
            avisoDias
        };
        const enCurso = desde <= hoy && hoy <= hasta;
        const ranking = opciones.conRanking ? (0, _utils1.ordenarRanking)((0, _utils1.rankingDeDocentes)(filas.sesiones, filas.ausencias, filas.justificaciones, ctx), query.ordenarPor ?? "jornadasEfectivas", query.orden ?? "desc") : null;
        const evolucion = periodos.map((p)=>{
            const enCursoP = p.fechaInicio <= hoy && hoy <= p.fechaFin;
            return {
                periodoId: p.id,
                periodoNombre: p.nombre,
                enCurso: enCursoP,
                mensajeEnCurso: enCursoP ? _constants.MENSAJES_APOYO.EN_CURSO : null,
                resumen: (0, _utils1.calcularApoyo)(filas.sesiones, filas.ausencias, filas.justificaciones, {
                    ...ctx,
                    desde: p.fechaInicio,
                    hasta: p.fechaFin
                })
            };
        });
        const response = {
            titulo: "Indicadores de apoyo",
            mensaje: _constants.MENSAJES_APOYO.SECCION,
            etiquetaSinDatos: _constants.MENSAJES_APOYO.SIN_DATOS,
            periodoId: periodo?.id ?? null,
            periodoNombre: periodo?.nombre ?? null,
            desde,
            hasta,
            enCurso,
            mensajeEnCurso: enCurso ? _constants.MENSAJES_APOYO.EN_CURSO : null,
            resumen: (0, _utils1.calcularApoyo)(filas.sesiones, filas.ausencias, filas.justificaciones, ctx),
            ranking,
            evolucion
        };
        return {
            response,
            ctx,
            periodo,
            filas,
            filtros
        };
    }
    async cargarFilas(filtros) {
        const [sesiones, ausencias, justificaciones] = await Promise.all([
            this.repository.sesiones(filtros),
            this.repository.ausencias(filtros),
            this.repository.justificaciones(filtros)
        ]);
        return {
            sesiones,
            ausencias,
            justificaciones
        };
    }
    async datosInstitucion() {
        const porDefecto = {
            nombre: "I.E."
        };
        try {
            const registro = await this.db.query?.institucion?.findFirst?.();
            if (registro) {
                return {
                    nombre: registro.nombre || porDefecto.nombre,
                    codigoModular: registro.codigoModular,
                    ugel: registro.ugel,
                    dre: registro.dre,
                    direccion: registro.direccion
                };
            }
        } catch  {
        // Se usan los datos por defecto.
        }
        return porDefecto;
    }
    constructor(repository, calculoRepository, anioLectivoCls, auditService, db){
        this.repository = repository;
        this.calculoRepository = calculoRepository;
        this.anioLectivoCls = anioLectivoCls;
        this.auditService = auditService;
        this.db = db;
    }
};
IndicadoresApoyoService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(4, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _indicadoresapoyorepository.IndicadoresApoyoRepository === "undefined" ? Object : _indicadoresapoyorepository.IndicadoresApoyoRepository,
        typeof _indicadorescalculorepository.IndicadoresCalculoRepository === "undefined" ? Object : _indicadorescalculorepository.IndicadoresCalculoRepository,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof Database === "undefined" ? Object : Database
    ])
], IndicadoresApoyoService);

//# sourceMappingURL=indicadores-apoyo.service.js.map