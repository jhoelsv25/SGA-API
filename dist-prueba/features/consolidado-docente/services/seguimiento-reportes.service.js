"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SeguimientoReportesService", {
    enumerable: true,
    get: function() {
        return SeguimientoReportesService;
    }
});
const _common = require("@nestjs/common");
const _constants = require("../../../common/constants");
const _institucionservice = require("../../institucion/institucion.service");
const _utils = require("../../marcaciones/utils");
const _constants1 = require("../constants");
const _repositories = require("../repositories");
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
const TOLERANCIA_DEFECTO = 15;
const PLAZO_DESCARGO_DEFECTO = 7;
const DIAS_DECIDIR_DEFECTO = 0;
function entero(valor, defecto) {
    const n = Number.parseInt(valor ?? "", 10);
    return Number.isNaN(n) ? defecto : n;
}
let SeguimientoReportesService = class SeguimientoReportesService {
    exigirDirectivo(actor) {
        if (![
            "Director",
            "Subdirector",
            "Administrador"
        ].includes(actor.role)) {
            throw new _common.ForbiddenException(_constants1.MENSAJES_CONSOLIDADO.NO_TIENE_PERMISO);
        }
    }
    async nombreInstitucion() {
        const institucion = await this.institucionService.get().catch(()=>null);
        return institucion?.nombre ?? "SGA Colegio";
    }
    enlaceDe(c) {
        const periodo = c.periodoId ? `periodoId=${c.periodoId}` : "";
        switch(c.tipo){
            case "justificacion_sin_resolver":
                return `${_constants.MENU_JUSTIFICACIONES_SESION}?sesionId=${c.referenciaId}`;
            case "descargo_vencido":
                return `${_constants.MENU_AUSENCIAS_DOCENTES}?ausenciaId=${c.referenciaId}`;
            case "consolidado_sin_generar":
                return `${_constants.MENU_CONSOLIDADOS_DOCENTES}?${periodo}&docenteId=${c.docenteId}`;
            case "consolidado_sin_decision":
                return `${_constants.MENU_CONSOLIDADOS_DOCENTES}?${periodo}&consolidadoId=${c.referenciaId}`;
            case "solicitud_revision_abierta":
                return `${_constants.MENU_CONSOLIDADOS_DOCENTES}?${periodo}&solicitudId=${c.referenciaId}`;
            case "compromiso_vencido":
                return `${_constants.MENU_CONSOLIDADOS_DOCENTES}?${periodo}&compromisoId=${c.referenciaId}`;
        }
    }
    async pendientes(filtros, actor) {
        this.exigirDirectivo(actor);
        const hoy = (0, _utils.ahoraEnColegio)().fecha;
        const [plazo, diasDecidir] = await Promise.all([
            this.consolidados.valorVariable(_constants1.VARIABLES_CONSOLIDADO.PLAZO_DESCARGO_DIAS),
            this.consolidados.valorVariable(_constants1.VARIABLES_CONSOLIDADO.DIAS_PARA_DECIDIR)
        ]);
        const crudos = await this.repository.pendientes(filtros, hoy, entero(plazo, PLAZO_DESCARGO_DEFECTO), entero(diasDecidir, DIAS_DECIDIR_DEFECTO));
        const items = crudos.map((c)=>({
                tipo: c.tipo,
                tipoEtiqueta: _constants1.ETIQUETAS_PENDIENTE[c.tipo],
                docenteId: c.docenteId,
                docenteNombre: c.docenteNombre,
                periodoId: c.periodoId,
                periodoNombre: c.periodoNombre,
                fechaOrigen: c.origen,
                diasAtraso: (0, _utils1.diasEntre)(c.vence, hoy),
                referenciaId: c.referenciaId,
                enlace: this.enlaceDe(c)
            })).sort((a, b)=>b.diasAtraso - a.diasAtraso || a.docenteNombre.localeCompare(b.docenteNombre));
        const conteos = Object.fromEntries(_constants1.TIPOS_PENDIENTE.map((t)=>[
                t,
                0
            ]));
        for (const i of items)conteos[i.tipo] += 1;
        return {
            fecha: hoy,
            conteos,
            total: items.length,
            items,
            mensaje: items.length === 0 ? _constants1.MENSAJES_CONSOLIDADO.SIN_PENDIENTES : null
        };
    }
    async exportarPendientes(filtros, actor, generadoPor) {
        const { items } = await this.pendientes(filtros, actor);
        return await (0, _utils1.generarExcelPendientes)(items, {
            institucion: await this.nombreInstitucion(),
            generadoPor,
            filtros: {
                Bimestre: items.find((i)=>i.periodoNombre)?.periodoNombre ?? undefined,
                Docente: filtros.docenteId ? items[0]?.docenteNombre : undefined
            }
        });
    }
    /** Informe por mes calendario; no requiere consolidado ni bimestre cerrado. */ async informeMensualExcel(mes, actor, generadoPor) {
        this.exigirDirectivo(actor);
        const [anio, numero] = mes.split("-").map(Number);
        if (!anio || !numero) throw new _common.BadRequestException("El mes debe tener el formato AAAA-MM.");
        const desde = `${mes}-01`;
        const ultimo = new Date(Date.UTC(anio, numero, 0)).getUTCDate();
        const hasta = `${mes}-${String(ultimo).padStart(2, "0")}`;
        const [tolerancia, horaPedagogica] = await Promise.all([
            this.consolidados.valorVariable("sesion.tolerancia_ingreso_min"),
            this.consolidados.valorVariable(_constants1.VARIABLES_CONSOLIDADO.MINUTOS_HORA_PEDAGOGICA)
        ]);
        const minutosHora = entero(horaPedagogica, 0);
        if (minutosHora < 1) {
            throw new _common.BadRequestException(_constants1.MENSAJES_CONSOLIDADO.VARIABLE_FALTANTE(_constants1.VARIABLES_CONSOLIDADO.MINUTOS_HORA_PEDAGOGICA));
        }
        const filas = await this.repository.informeMensual(desde, hasta, entero(tolerancia, TOLERANCIA_DEFECTO));
        if (filas.length === 0) {
            throw new _common.NotFoundException(_constants1.MENSAJES_CONSOLIDADO.INFORME_MES_SIN_SESIONES);
        }
        return await (0, _utils1.generarExcelInformeMensual)(filas.map((f)=>{
            const horas = (0, _utils1.calcularHorasPedagogicas)(f.minutosProgramados, f.minutosDictados, minutosHora);
            return {
                docenteNombre: f.docenteNombre,
                docenteDni: f.docenteDni,
                // El modelo de datos aún no relaciona al docente con un nivel educativo (P-76).
                nivel: "Sin definir",
                jornadaHoras: f.jornadaHoras,
                horasProgramadas: horas.horasProgramadas,
                horasDictadas: horas.horasDictadas,
                justificadas: f.justificadas,
                injustificadas: f.injustificadas,
                tardanzas: f.tardanzas,
                minutosPerdidosFirma: f.minutosPerdidosFirma,
                minutosFueraAula: f.minutosFueraAula
            };
        }), {
            mes: `${String(numero).padStart(2, "0")}/${anio}`,
            institucion: await this.nombreInstitucion(),
            generadoPor
        });
    }
    constructor(repository, consolidados, institucionService){
        this.repository = repository;
        this.consolidados = consolidados;
        this.institucionService = institucionService;
    }
};
SeguimientoReportesService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.SeguimientoReportesRepository === "undefined" ? Object : _repositories.SeguimientoReportesRepository,
        typeof _repositories.ConsolidadoDocenteRepository === "undefined" ? Object : _repositories.ConsolidadoDocenteRepository,
        typeof _institucionservice.InstitucionService === "undefined" ? Object : _institucionservice.InstitucionService
    ])
], SeguimientoReportesService);

//# sourceMappingURL=seguimiento-reportes.service.js.map