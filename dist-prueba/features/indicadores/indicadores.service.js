"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "IndicadoresService", {
    enumerable: true,
    get: function() {
        return IndicadoresService;
    }
});
const _common = require("@nestjs/common");
const _comparacionservice = require("./services/comparacion.service");
const _exportacionservice = require("./services/exportacion.service");
const _indicadoresapoyoservice = require("./services/indicadores-apoyo.service");
const _indicadorescalculoservice = require("./services/indicadores-calculo.service");
const _medicionservice = require("./services/medicion.service");
const _panelservice = require("./services/panel.service");
const _pretestservice = require("./services/pretest.service");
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
let IndicadoresService = class IndicadoresService {
    /**
   * Consulta el tablero general con los indicadores CSP, ISA e IGM según filtros.
   */ async obtenerTablero(query) {
        return this.calculoService.obtenerTablero(query);
    }
    /**
   * Consulta los indicadores propios del docente autenticado desagregados por curso y sección.
   */ async obtenerMisIndicadores(personaId, periodoId) {
        return this.calculoService.obtenerMisIndicadores(personaId, periodoId);
    }
    /**
   * Registra el pretest manual de un indicador con fuente obligatoria y control de vigencia.
   */ async registrarPretest(dto, actorId, rol, ip) {
        return this.pretestService.registrar(dto, actorId, rol, ip);
    }
    /**
   * Obtiene el pretest vigente de un indicador.
   */ async obtenerPretestVigente(indicador) {
        return this.pretestService.obtenerVigente(indicador);
    }
    /**
   * Lista el histórico completo de pretests registrados.
   */ async listarPretests() {
        return this.pretestService.listarTodos();
    }
    /**
   * Cierra la medición de un bimestre cerrado y congela los valores de CSP, ISA e IGM.
   */ async cerrarMedicion(dto, actorId, rol, ip) {
        return this.medicionService.cerrar(dto, actorId, rol, ip);
    }
    /**
   * Crea una nueva versión de una medición cerrada con motivo de recalculo obligatorio.
   */ async crearNuevaVersionMedicion(id, dto, actorId, rol, ip) {
        return this.medicionService.crearNuevaVersion(id, dto, actorId, rol, ip);
    }
    /**
   * Consulta la medición congelada vigente de un período.
   */ async obtenerMedicionPeriodo(periodoId) {
        return this.medicionService.obtenerPorPeriodo(periodoId);
    }
    /**
   * Consulta el historial completo de versiones de la medición de un período.
   */ async obtenerHistorialMediciones(periodoId) {
        return this.medicionService.obtenerHistorial(periodoId);
    }
    /**
   * Obtiene la comparación pretest vs postest vigente y la evolución por bimestre.
   */ async obtenerComparacion(periodoId) {
        return this.comparacionService.obtenerComparacion(periodoId);
    }
    /**
   * Obtiene las métricas directivas del día para el panel general.
   */ async obtenerPanel() {
        return this.panelService.obtenerPanel();
    }
    /**
   * Exporta la evidencia de indicadores en datos crudos a una hoja de cálculo Excel.
   */ async exportarExcel(query, actorId, actorNombre, ip) {
        return this.exportacionService.exportarExcel(query, actorId, actorNombre, ip);
    }
    /**
   * Exporta el informe oficial de indicadores en PDF con membrete y gráfico de barras.
   */ async exportarPdf(query, actorId, actorNombre, ip) {
        return this.exportacionService.exportarPdf(query, actorId, actorNombre, ip);
    }
    /**
   * Indicadores de apoyo del seguimiento docente con ranking (RF-020 V2). Solo informativos.
   */ async obtenerApoyo(query) {
        return this.apoyoService.consultar(query);
    }
    /**
   * Indicadores de apoyo del docente autenticado, sin ranking ni datos de otros (RF-020 V2).
   */ async obtenerMisApoyo(personaId, query) {
        return this.apoyoService.consultarMios(personaId, query);
    }
    /**
   * Exporta a Excel los indicadores de apoyo con sus hojas de detalle (RF-020 V2).
   */ async exportarApoyoExcel(query, actorId, actorNombre, ip) {
        return this.apoyoService.exportarExcel(query, actorId, actorNombre, ip);
    }
    constructor(calculoService, pretestService, comparacionService, medicionService, panelService, exportacionService, apoyoService){
        this.calculoService = calculoService;
        this.pretestService = pretestService;
        this.comparacionService = comparacionService;
        this.medicionService = medicionService;
        this.panelService = panelService;
        this.exportacionService = exportacionService;
        this.apoyoService = apoyoService;
    }
};
IndicadoresService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _indicadorescalculoservice.IndicadoresCalculoService === "undefined" ? Object : _indicadorescalculoservice.IndicadoresCalculoService,
        typeof _pretestservice.PretestService === "undefined" ? Object : _pretestservice.PretestService,
        typeof _comparacionservice.ComparacionService === "undefined" ? Object : _comparacionservice.ComparacionService,
        typeof _medicionservice.MedicionService === "undefined" ? Object : _medicionservice.MedicionService,
        typeof _panelservice.PanelService === "undefined" ? Object : _panelservice.PanelService,
        typeof _exportacionservice.ExportacionService === "undefined" ? Object : _exportacionservice.ExportacionService,
        typeof _indicadoresapoyoservice.IndicadoresApoyoService === "undefined" ? Object : _indicadoresapoyoservice.IndicadoresApoyoService
    ])
], IndicadoresService);

//# sourceMappingURL=indicadores.service.js.map