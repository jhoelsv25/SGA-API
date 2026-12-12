"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PanelService", {
    enumerable: true,
    get: function() {
        return PanelService;
    }
});
const _common = require("@nestjs/common");
const _aniolectivo = require("../../../common/anio-lectivo");
const _fechalimautil = require("../../../common/utils/fecha-lima.util");
const _panelrepository = require("../repositories/panel.repository");
const _indicadorescalculoservice = require("./indicadores-calculo.service");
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
let PanelService = class PanelService {
    /**
   * HU4: Obtener el resumen del panel general con métricas del día y los 3 indicadores.
   * Traza: CP-RF020-20.
   */ async obtenerPanel() {
        const fecha = (0, _fechalimautil.fechaHoyLima)();
        const anioAcademicoId = this.anioLectivoCls.id() ?? await this.repository.anioEnCurso();
        if (!anioAcademicoId) throw new _common.BadRequestException("No hay un año escolar en curso.");
        const [totalEstudiantesMatriculados, estudiantesConIngreso, totalTardanzas, sesionesPorEstado, libretasPendientesConteo, tablero] = await Promise.all([
            this.repository.contarEstudiantesMatriculadosActivos(anioAcademicoId),
            this.repository.contarEstudiantesConMarcacionIngresoHoy(fecha),
            this.repository.contarTardanzasHoy(fecha),
            this.repository.contarSesionesHoyPorEstado(fecha),
            this.repository.contarLibretasPendientes(anioAcademicoId, fecha),
            this.calculoService.obtenerTablero({})
        ]);
        const porcentajeAsistencia = totalEstudiantesMatriculados > 0 ? Math.round(estudiantesConIngreso / totalEstudiantesMatriculados * 100 * 100) / 100 : 0;
        const totalSesiones = sesionesPorEstado.cumplidas + sesionesPorEstado.enCurso + sesionesPorEstado.pendientes + sesionesPorEstado.noCumplidas + sesionesPorEstado.justificadas;
        const totalPendientes = libretasPendientesConteo.vencidas + libretasPendientesConteo.porVencer;
        return {
            fecha,
            asistenciaHoy: {
                totalEstudiantesMatriculados,
                estudiantesConIngreso,
                porcentajeAsistencia,
                porcentajeAsistenciaTexto: `${porcentajeAsistencia.toFixed(2)} %`
            },
            tardanzasHoy: {
                totalTardanzas
            },
            sesionesHoy: {
                totalSesiones,
                cumplidas: sesionesPorEstado.cumplidas,
                enCurso: sesionesPorEstado.enCurso,
                pendientes: sesionesPorEstado.pendientes,
                noCumplidas: sesionesPorEstado.noCumplidas,
                justificadas: sesionesPorEstado.justificadas
            },
            libretasPendientes: {
                totalPendientes,
                vencidas: libretasPendientesConteo.vencidas,
                porVencer: libretasPendientesConteo.porVencer
            },
            indicadoresBimestreActual: {
                periodoId: tablero.periodoId ?? null,
                periodoNombre: tablero.periodoNombre ?? null,
                enCurso: tablero.enCurso,
                cspPorcentaje: tablero.csp?.porcentaje ?? null,
                isaPorcentaje: tablero.isa?.porcentaje ?? null,
                igmPorcentaje: tablero.igm?.porcentaje ?? null
            }
        };
    }
    constructor(repository, calculoService, anioLectivoCls){
        this.repository = repository;
        this.calculoService = calculoService;
        this.anioLectivoCls = anioLectivoCls;
    }
};
PanelService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _panelrepository.PanelRepository === "undefined" ? Object : _panelrepository.PanelRepository,
        typeof _indicadorescalculoservice.IndicadoresCalculoService === "undefined" ? Object : _indicadorescalculoservice.IndicadoresCalculoService,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls
    ])
], PanelService);

//# sourceMappingURL=panel.service.js.map