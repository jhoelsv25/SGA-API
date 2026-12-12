"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ComparacionService", {
    enumerable: true,
    get: function() {
        return ComparacionService;
    }
});
const _common = require("@nestjs/common");
const _aniolectivo = require("../../../common/anio-lectivo");
const _constants = require("../constants");
const _comparacionrepository = require("../repositories/comparacion.repository");
const _medicionservice = require("./medicion.service");
const _pretestservice = require("./pretest.service");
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
let ComparacionService = class ComparacionService {
    /**
   * HU2: Obtener la comparación pretest vs postest vigente y la evolución por bimestre.
   * Traza: CP-RF020-16, CP-RF020-17.
   */ async obtenerComparacion(periodoId) {
        const anioAcademicoId = this.anioLectivoCls.id() ?? await this.comparacionRepo.anioEnCurso();
        if (!anioAcademicoId) throw new _common.BadRequestException("No hay un año escolar en curso.");
        // 1. Obtener la medición postest congelada del período
        const medicionPostest = await this.medicionService.obtenerPorPeriodo(periodoId);
        // 2. Para cada indicador canónico (CSP, ISA, IGM), armar la comparación
        const comparaciones = [];
        for (const indicador of _constants.INDICADORES_LISTA){
            const pretestVigente = await this.pretestService.obtenerVigente(indicador);
            const postestItem = medicionPostest?.indicadores?.find((ind)=>ind.indicador === indicador);
            // Pretest
            let pretestDto;
            if (pretestVigente) {
                pretestDto = {
                    registrado: true,
                    porcentaje: pretestVigente.porcentaje,
                    porcentajeTexto: `${pretestVigente.porcentaje.toFixed(2)} %`,
                    fuente: pretestVigente.fuente,
                    periodoDescrito: pretestVigente.periodoDescrito
                };
            } else {
                pretestDto = {
                    registrado: false,
                    porcentaje: null,
                    porcentajeTexto: "Sin pretest",
                    mensaje: _constants.MENSAJES_INDICADORES.SIN_PRETEST
                };
            }
            // Postest
            let postestDto;
            if (medicionPostest && postestItem) {
                postestDto = {
                    medido: true,
                    porcentaje: postestItem.porcentaje,
                    porcentajeTexto: `${postestItem.porcentaje.toFixed(2)} %`,
                    version: medicionPostest.version,
                    cerradaEn: medicionPostest.cerradaEn
                };
            } else {
                postestDto = {
                    medido: false,
                    porcentaje: null,
                    porcentajeTexto: "Sin medición"
                };
            }
            // Variación en puntos porcentuales
            let variacionPuntos = null;
            let variacionPuntosTexto;
            if (!postestDto.medido || postestDto.porcentaje === null) {
                variacionPuntos = null;
                variacionPuntosTexto = "Sin postest";
            } else if (!pretestDto.registrado || pretestDto.porcentaje === null) {
                variacionPuntos = null;
                variacionPuntosTexto = "Sin pretest";
            } else {
                const dif = Number((postestDto.porcentaje - pretestDto.porcentaje).toFixed(2));
                variacionPuntos = dif;
                const signo = dif >= 0 ? "+" : "";
                variacionPuntosTexto = `${signo}${dif.toFixed(2)} pp`;
            }
            comparaciones.push({
                indicador,
                nombre: _constants.NOMBRES_INDICADORES[indicador],
                dimension: _constants.DIMENSIONES_INDICADORES[indicador],
                pretest: pretestDto,
                postest: postestDto,
                variacionPuntos,
                variacionPuntosTexto
            });
        }
        // 3. Obtener la serie de evolución por bimestres
        const filasEvolucion = await this.comparacionRepo.obtenerMedicionesVigentesPorAnio(anioAcademicoId);
        // Agrupar filas por período
        const mapaPeriodos = new Map();
        for (const fila of filasEvolucion){
            if (!mapaPeriodos.has(fila.periodoId)) {
                mapaPeriodos.set(fila.periodoId, {
                    periodoId: fila.periodoId,
                    periodoNombre: fila.periodoNombre,
                    numero: fila.numeroPeriodo,
                    csp: null,
                    isa: null,
                    igm: null
                });
            }
            const item = mapaPeriodos.get(fila.periodoId);
            if (fila.indicador === "CSP") item.csp = fila.porcentaje;
            if (fila.indicador === "ISA") item.isa = fila.porcentaje;
            if (fila.indicador === "IGM") item.igm = fila.porcentaje;
        }
        const evolucionBimestres = Array.from(mapaPeriodos.values()).sort((a, b)=>a.numero - b.numero);
        return {
            periodoId,
            periodoNombre: medicionPostest?.periodoNombre ?? "",
            comparaciones,
            evolucionBimestres
        };
    }
    constructor(pretestService, medicionService, comparacionRepo, anioLectivoCls){
        this.pretestService = pretestService;
        this.medicionService = medicionService;
        this.comparacionRepo = comparacionRepo;
        this.anioLectivoCls = anioLectivoCls;
    }
};
ComparacionService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _pretestservice.PretestService === "undefined" ? Object : _pretestservice.PretestService,
        typeof _medicionservice.MedicionService === "undefined" ? Object : _medicionservice.MedicionService,
        typeof _comparacionrepository.ComparacionRepository === "undefined" ? Object : _comparacionrepository.ComparacionRepository,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls
    ])
], ComparacionService);

//# sourceMappingURL=comparacion.service.js.map