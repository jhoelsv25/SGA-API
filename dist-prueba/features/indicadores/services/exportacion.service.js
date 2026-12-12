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
const _database = require("../../../core/database");
const _auditservice = require("../../../common/services/audit.service");
const _aniolectivo = require("../../../common/anio-lectivo");
const _constants = require("../constants");
const _indicadorescalculoservice = require("./indicadores-calculo.service");
const _comparacionservice = require("./comparacion.service");
const _medicionservice = require("./medicion.service");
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
let ExportacionService = class ExportacionService {
    /**
   * HU3: Exportar datos crudos a Excel (hojas de detalle por sesión, libreta o material).
   * Traza: CP-RF020-18.
   */ async exportarExcel(query, actorId, actorNombre, ip) {
        if (!query.periodoId) {
            this.anioLectivoCls.id();
        }
        const filtrosTablero = {};
        if (query.periodoId) {
            filtrosTablero.periodoId = query.periodoId;
        }
        if (query.fechaInicio) {
            filtrosTablero.fechaInicio = query.fechaInicio;
        }
        if (query.fechaFin) {
            filtrosTablero.fechaFin = query.fechaFin;
        }
        if (query.docenteId) {
            filtrosTablero.docenteId = query.docenteId;
        }
        const tablero = await this.calculoService.obtenerTablero(filtrosTablero);
        const institucionDatos = await this.obtenerDatosInstitucion();
        const buffer = await (0, _utils.generarExcelIndicadores)({
            institucion: institucionDatos,
            tablero,
            filtroIndicador: query.indicador,
            filtroDocenteId: query.docenteId,
            generadoPor: actorNombre
        });
        const slugPeriodo = (tablero.periodoNombre || query.periodoId || "general").toLowerCase().replace(/[^a-z0-9]+/g, "-");
        const nombreArchivo = `reporte-indicadores-${slugPeriodo}.xlsx`;
        await this.auditService.log({
            usuarioId: actorId,
            accion: "crear",
            tabla: "exportaciones_indicadores_excel",
            direccionIp: ip
        });
        return {
            buffer,
            nombreArchivo
        };
    }
    /**
   * HU3: Exportar informe formal en PDF con gráfico de barras dibujado con pdfkit.
   * Traza: CP-RF020-19.
   */ async exportarPdf(query, actorId, actorNombre, ip) {
        // El informe compara un bimestre con el pretest: sin bimestre no hay qué comparar.
        if (!query.periodoId) {
            throw new _common.BadRequestException(_constants.MENSAJES_INDICADORES.PDF_SIN_BIMESTRE);
        }
        const comparacion = await this.comparacionService.obtenerComparacion(query.periodoId);
        const medicion = await this.medicionService.obtenerPorPeriodo(query.periodoId).catch(()=>null);
        const institucionDatos = await this.obtenerDatosInstitucion();
        const buffer = await (0, _utils.generarPdfIndicadores)({
            institucion: institucionDatos,
            comparacion,
            medicion,
            actorNombre
        });
        const slugPeriodo = (comparacion?.periodoNombre || query.periodoId || "general").toLowerCase().replace(/[^a-z0-9]+/g, "-");
        const nombreArchivo = `informe-indicadores-tesis-${slugPeriodo}.pdf`;
        await this.auditService.log({
            usuarioId: actorId,
            accion: "crear",
            tabla: "exportaciones_indicadores_pdf",
            direccionIp: ip
        });
        return {
            buffer,
            nombreArchivo
        };
    }
    async obtenerDatosInstitucion() {
        const defaultInstitucion = {
            nombre: "I.E. Simón Bolívar",
            codigoModular: "0345678",
            ugel: "UGEL 03",
            dre: "DRE Lima Metropolitana",
            direccion: "Av. La Marina 123"
        };
        try {
            const registro = await this.db.query?.institucion?.findFirst?.();
            if (registro) {
                return {
                    nombre: registro.nombre || defaultInstitucion.nombre,
                    codigoModular: registro.codigoModular || defaultInstitucion.codigoModular,
                    ugel: registro.ugel || defaultInstitucion.ugel,
                    dre: registro.dre || defaultInstitucion.dre,
                    direccion: registro.direccion || defaultInstitucion.direccion
                };
            }
        } catch  {
        // Usar metadatos por defecto
        }
        return defaultInstitucion;
    }
    constructor(calculoService, comparacionService, medicionService, auditService, anioLectivoCls, db){
        this.calculoService = calculoService;
        this.comparacionService = comparacionService;
        this.medicionService = medicionService;
        this.auditService = auditService;
        this.anioLectivoCls = anioLectivoCls;
        this.db = db;
    }
};
ExportacionService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(5, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _indicadorescalculoservice.IndicadoresCalculoService === "undefined" ? Object : _indicadorescalculoservice.IndicadoresCalculoService,
        typeof _comparacionservice.ComparacionService === "undefined" ? Object : _comparacionservice.ComparacionService,
        typeof _medicionservice.MedicionService === "undefined" ? Object : _medicionservice.MedicionService,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls,
        typeof Database === "undefined" ? Object : Database
    ])
], ExportacionService);

//# sourceMappingURL=exportacion.service.js.map