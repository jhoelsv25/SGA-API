"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MedicionService", {
    enumerable: true,
    get: function() {
        return MedicionService;
    }
});
const _common = require("@nestjs/common");
const _aniolectivo = require("../../../common/anio-lectivo");
const _auditservice = require("../../../common/services/audit.service");
const _constants = require("../constants");
const _medicionrepository = require("../repositories/medicion.repository");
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
function mapearAMedicionDto(fila) {
    return {
        id: fila.id,
        periodoId: fila.periodoId,
        periodoNombre: fila.periodoNombre,
        version: fila.version,
        vigente: fila.vigente,
        motivoCambio: fila.motivoCambio,
        cerradaPorId: fila.cerradaPorId,
        cerradaPorNombre: fila.cerradaPorNombre,
        cerradaEn: fila.cerradaEn,
        indicadores: fila.indicadores.map((ind)=>({
                indicador: ind.indicador,
                numerador: ind.numerador,
                denominador: ind.denominador,
                porcentaje: ind.porcentaje,
                porcentajeTexto: `${Number(ind.porcentaje).toFixed(2)} %`,
                desglose: ind.desglose
            }))
    };
}
let MedicionService = class MedicionService {
    /**
   * HU2: Cerrar la medición de un bimestre cerrado y congelar CSP, ISA e IGM.
   * Traza: CP-RF020-11, CP-RF020-12.
   */ async cerrar(dto, actorId, rol, ip) {
        const rolNormalizado = rol?.toLowerCase();
        if (![
            "director",
            "admin",
            "administrador"
        ].includes(rolNormalizado)) {
            throw new _common.ForbiddenException(_constants.MENSAJES_INDICADORES.ROL_NO_AUTORIZADO);
        }
        const periodo = await this.repository.obtenerPeriodoPorId(dto.periodoId);
        if (!periodo) {
            throw new _common.NotFoundException(_constants.MENSAJES_INDICADORES.PERIODO_NO_ENCONTRADO);
        }
        if (periodo.estado !== "cerrado") {
            throw new _common.BadRequestException(_constants.MENSAJES_INDICADORES.BIMESTRE_ABIERTO);
        }
        const medicionExistente = await this.repository.obtenerMedicionVigentePorPeriodo(dto.periodoId);
        if (medicionExistente) {
            throw new _common.ConflictException(_constants.MENSAJES_INDICADORES.MEDICION_YA_CERRADA);
        }
        const tablero = await this.calculoService.obtenerTablero({
            periodoId: dto.periodoId
        });
        const sinDatosCsp = tablero.csp.sinDatos || tablero.csp.denominador <= 0 && tablero.csp.porcentaje === null;
        const sinDatosIsa = tablero.isa.sinDatos || tablero.isa.denominador <= 0 && tablero.isa.porcentaje === null;
        const sinDatosIgm = tablero.igm.sinDatos || tablero.igm.denominador <= 0 && tablero.igm.porcentaje === null;
        const cspInd = {
            indicador: "CSP",
            numerador: sinDatosCsp ? 0 : tablero.csp.numerador,
            denominador: sinDatosCsp ? 0 : tablero.csp.denominador,
            porcentaje: sinDatosCsp ? 0.0 : tablero.csp.porcentaje ?? 0.0,
            desglose: sinDatosCsp ? {
                ...tablero.csp.desglose,
                sinDatos: true
            } : tablero.csp.desglose
        };
        const isaInd = {
            indicador: "ISA",
            numerador: sinDatosIsa ? 0 : tablero.isa.numerador,
            denominador: sinDatosIsa ? 0 : tablero.isa.denominador,
            porcentaje: sinDatosIsa ? 0.0 : tablero.isa.porcentaje ?? 0.0,
            desglose: sinDatosIsa ? {
                ...tablero.isa.desglose,
                sinDatos: true
            } : tablero.isa.desglose
        };
        const igmInd = {
            indicador: "IGM",
            numerador: sinDatosIgm ? 0 : tablero.igm.numerador,
            denominador: sinDatosIgm ? 0 : tablero.igm.denominador,
            porcentaje: sinDatosIgm ? 0.0 : tablero.igm.porcentaje ?? 0.0,
            desglose: sinDatosIgm ? {
                ...tablero.igm.desglose,
                sinDatos: true
            } : tablero.igm.desglose
        };
        const medicionGuardada = await this.repository.guardarMedicionCongelada({
            periodoId: dto.periodoId,
            version: 1,
            motivoCambio: null,
            cerradaPorId: actorId,
            indicadores: [
                cspInd,
                isaInd,
                igmInd
            ]
        });
        await this.auditService.log({
            usuarioId: actorId,
            accion: "crear",
            tabla: "mediciones_bimestre",
            registroId: medicionGuardada.id,
            direccionIp: ip
        });
        const medicionDto = mapearAMedicionDto(medicionGuardada);
        return {
            mensaje: _constants.MENSAJES_INDICADORES.MEDICION_CERRADA(periodo.nombre, cspInd.porcentaje, isaInd.porcentaje, igmInd.porcentaje),
            id: medicionGuardada.id,
            version: medicionGuardada.version,
            medicion: medicionDto
        };
    }
    /**
   * HU2: Generar una nueva versión congelada con motivo obligatorio.
   * Traza: CP-RF020-14, CP-RF020-15.
   */ async crearNuevaVersion(medicionId, dto, actorId, rol, ip) {
        const rolNormalizado = rol?.toLowerCase();
        if (![
            "director",
            "admin",
            "administrador"
        ].includes(rolNormalizado)) {
            throw new _common.ForbiddenException(_constants.MENSAJES_INDICADORES.ROL_NO_AUTORIZADO);
        }
        if (!dto.motivoCambio || !dto.motivoCambio.trim()) {
            throw new _common.BadRequestException(_constants.MENSAJES_INDICADORES.NUEVA_VERSION_SIN_MOTIVO);
        }
        const medicionVigente = await this.repository.obtenerMedicionVigentePorPeriodo(medicionId);
        if (!medicionVigente) {
            throw new _common.NotFoundException(_constants.MENSAJES_INDICADORES.MEDICION_NO_ENCONTRADA);
        }
        const tablero = await this.calculoService.obtenerTablero({
            periodoId: medicionVigente.periodoId
        });
        const sinDatosCsp = tablero.csp.sinDatos || tablero.csp.denominador <= 0 && tablero.csp.porcentaje === null;
        const sinDatosIsa = tablero.isa.sinDatos || tablero.isa.denominador <= 0 && tablero.isa.porcentaje === null;
        const sinDatosIgm = tablero.igm.sinDatos || tablero.igm.denominador <= 0 && tablero.igm.porcentaje === null;
        const cspInd = {
            indicador: "CSP",
            numerador: sinDatosCsp ? 0 : tablero.csp.numerador,
            denominador: sinDatosCsp ? 0 : tablero.csp.denominador,
            porcentaje: sinDatosCsp ? 0.0 : tablero.csp.porcentaje ?? 0.0,
            desglose: sinDatosCsp ? {
                ...tablero.csp.desglose,
                sinDatos: true
            } : tablero.csp.desglose
        };
        const isaInd = {
            indicador: "ISA",
            numerador: sinDatosIsa ? 0 : tablero.isa.numerador,
            denominador: sinDatosIsa ? 0 : tablero.isa.denominador,
            porcentaje: sinDatosIsa ? 0.0 : tablero.isa.porcentaje ?? 0.0,
            desglose: sinDatosIsa ? {
                ...tablero.isa.desglose,
                sinDatos: true
            } : tablero.isa.desglose
        };
        const igmInd = {
            indicador: "IGM",
            numerador: sinDatosIgm ? 0 : tablero.igm.numerador,
            denominador: sinDatosIgm ? 0 : tablero.igm.denominador,
            porcentaje: sinDatosIgm ? 0.0 : tablero.igm.porcentaje ?? 0.0,
            desglose: sinDatosIgm ? {
                ...tablero.igm.desglose,
                sinDatos: true
            } : tablero.igm.desglose
        };
        await this.repository.invalidarVersionVigente(medicionVigente.periodoId);
        const nuevaVersion = medicionVigente.version + 1;
        const motivoLimpio = dto.motivoCambio.trim();
        const nuevaMedicionGuardada = await this.repository.guardarMedicionCongelada({
            periodoId: medicionVigente.periodoId,
            version: nuevaVersion,
            motivoCambio: motivoLimpio,
            cerradaPorId: actorId,
            indicadores: [
                cspInd,
                isaInd,
                igmInd
            ]
        });
        await this.auditService.log({
            usuarioId: actorId,
            accion: "crear",
            tabla: "mediciones_bimestre",
            registroId: nuevaMedicionGuardada.id,
            direccionIp: ip
        });
        const medicionDto = mapearAMedicionDto(nuevaMedicionGuardada);
        return {
            mensaje: _constants.MENSAJES_INDICADORES.MEDICION_CERRADA(nuevaMedicionGuardada.periodoNombre, cspInd.porcentaje, isaInd.porcentaje, igmInd.porcentaje),
            id: nuevaMedicionGuardada.id,
            version: nuevaMedicionGuardada.version,
            medicion: medicionDto
        };
    }
    /**
   * HU2: Consultar la medición vigente de un período (valores congelados inmutables).
   * Traza: CP-RF020-13.
   */ async obtenerPorPeriodo(periodoId) {
        const medicion = await this.repository.obtenerMedicionVigentePorPeriodo(periodoId);
        if (!medicion) {
            return null;
        }
        return mapearAMedicionDto(medicion);
    }
    /**
   * HU2: Consultar el historial completo de versiones de la medición de un bimestre.
   */ async obtenerHistorial(periodoId) {
        const historial = await this.repository.obtenerHistorialPorPeriodo(periodoId);
        if (!historial || historial.length === 0) {
            throw new _common.NotFoundException(_constants.MENSAJES_INDICADORES.MEDICION_NO_ENCONTRADA);
        }
        return {
            periodoId,
            periodoNombre: historial[0].periodoNombre,
            versiones: historial.map((item)=>mapearAMedicionDto(item))
        };
    }
    constructor(repository, calculoService, auditService, anioLectivoCls){
        this.repository = repository;
        this.calculoService = calculoService;
        this.auditService = auditService;
        this.anioLectivoCls = anioLectivoCls;
    }
};
MedicionService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _medicionrepository.MedicionRepository === "undefined" ? Object : _medicionrepository.MedicionRepository,
        typeof _indicadorescalculoservice.IndicadoresCalculoService === "undefined" ? Object : _indicadorescalculoservice.IndicadoresCalculoService,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls
    ])
], MedicionService);

//# sourceMappingURL=medicion.service.js.map