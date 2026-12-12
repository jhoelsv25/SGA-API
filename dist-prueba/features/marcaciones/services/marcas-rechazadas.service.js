"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MarcasRechazadasService", {
    enumerable: true,
    get: function() {
        return MarcasRechazadasService;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../../common/services/audit.service");
const _marcacionesbiometricasrepository = require("../repositories/marcaciones-biometricas.repository");
const _marcacionreglasutil = require("../utils/marcacion-reglas.util");
const _marcacionesbiometricasservice = require("./marcaciones-biometricas.service");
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
const TABLA = "marcaciones_biometricas";
const DIA_MS = 86_400_000;
const LIMITE_POR_DEFECTO = 25;
let MarcasRechazadasService = class MarcasRechazadasService {
    /** Por defecto, los últimos 7 días (hoy y los 6 anteriores), en la hora del colegio. */ rango(q) {
        const hasta = q.hasta ?? (0, _marcacionreglasutil.fechaEnColegio)();
        const desde = q.desde ?? (0, _marcacionreglasutil.fechaEnColegio)(Date.now() - 6 * DIA_MS);
        if (desde > hasta) {
            throw new _common.BadRequestException("La fecha «desde» no puede ser posterior a «hasta».");
        }
        return {
            desde,
            hasta
        };
    }
    async listar(q) {
        const pagina = q.pagina ?? 1;
        const limite = q.limite ?? LIMITE_POR_DEFECTO;
        const { datos, total } = await this.crudas.listarRechazadas({
            ...this.rango(q),
            motivo: q.motivo?.trim(),
            codigo: q.codigo?.trim()
        }, pagina, limite);
        return {
            datos,
            total,
            pagina,
            limite,
            totalPaginas: Math.max(1, Math.ceil(total / limite))
        };
    }
    async resumen(q) {
        const rango = this.rango(q);
        const { porMotivo, porCodigo } = await this.crudas.resumenRechazadas(rango);
        return {
            ...rango,
            total: porMotivo.reduce((suma, m)=>suma + m.total, 0),
            porMotivo,
            porCodigo
        };
    }
    /** Para usarlo tras asignar el código a una persona. Idempotente: sin marcas «sin persona» no reabre nada. */ async reprocesar(dto, actorId, ip) {
        const codigoUsuario = dto.codigoUsuario.trim();
        const relojSerie = dto.relojSerie?.trim() || undefined;
        const reabiertas = await this.crudas.reabrirSinPersona(codigoUsuario, relojSerie);
        const resumen = await this.procesador.procesarPendientes();
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: TABLA,
            valorNuevo: {
                accion: "reprocesar",
                codigoUsuario,
                relojSerie: relojSerie ?? null,
                reabiertas
            },
            direccionIp: ip
        });
        return {
            reabiertas,
            ...resumen
        };
    }
    async descartar(dto, actorId, ip) {
        const ids = await this.crudas.descartar([
            ...new Set(dto.ids)
        ]);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: TABLA,
            valorNuevo: {
                accion: "descartar",
                motivo: dto.motivo.trim(),
                ids
            },
            direccionIp: ip
        });
        return {
            descartadas: ids.length
        };
    }
    constructor(crudas, procesador, auditService){
        this.crudas = crudas;
        this.procesador = procesador;
        this.auditService = auditService;
    }
};
MarcasRechazadasService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _marcacionesbiometricasrepository.MarcacionesBiometricasRepository === "undefined" ? Object : _marcacionesbiometricasrepository.MarcacionesBiometricasRepository,
        typeof _marcacionesbiometricasservice.MarcacionesBiometricasService === "undefined" ? Object : _marcacionesbiometricasservice.MarcacionesBiometricasService,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService
    ])
], MarcasRechazadasService);

//# sourceMappingURL=marcas-rechazadas.service.js.map