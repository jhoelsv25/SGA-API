"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "LoteTemporalImportService", {
    enumerable: true,
    get: function() {
        return LoteTemporalImportService;
    }
});
const _crypto = require("crypto");
const _common = require("@nestjs/common");
const _bullmq = require("@nestjs/bullmq");
const _queuesconstants = require("../../../core/queues/queues.constants");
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
function esClienteRedis(valor) {
    return typeof valor === "object" && valor !== null && "set" in valor && typeof valor.set === "function" && "get" in valor && typeof valor.get === "function" && "del" in valor && typeof valor.del === "function";
}
const TTL_LOTE_SEGUNDOS = 1800; // 30 minutos
const PREFIJO_CLAVE_LOTE = "importacion:lote:";
let LoteTemporalImportService = class LoteTemporalImportService {
    async obtenerClienteRedis() {
        const colaConCliente = this.importacionQueue;
        const cliente = await colaConCliente.client;
        return esClienteRedis(cliente) ? cliente : null;
    }
    async guardarLote(tipo, filas) {
        const loteId = (0, _crypto.randomUUID)();
        const clave = `${PREFIJO_CLAVE_LOTE}${loteId}`;
        const payload = JSON.stringify({
            tipo,
            filas
        });
        try {
            const redis = await this.obtenerClienteRedis();
            if (redis) {
                await redis.set(clave, payload, "EX", TTL_LOTE_SEGUNDOS);
                return loteId;
            }
        } catch (err) {
            this.logger.warn(`No se pudo guardar el lote ${loteId} en Redis; usando memoria local: ${String(err)}`);
        }
        this.lotesEnMemoria.set(loteId, {
            tipo,
            filas,
            expiraEn: Date.now() + TTL_LOTE_SEGUNDOS * 1000
        });
        return loteId;
    }
    async recuperarLote(loteId, tipoEsperado) {
        const clave = `${PREFIJO_CLAVE_LOTE}${loteId}`;
        try {
            const redis = await this.obtenerClienteRedis();
            if (redis) {
                const raw = await redis.get(clave);
                if (raw) {
                    await redis.del(clave);
                    const parsed = JSON.parse(raw);
                    if (parsed.tipo !== tipoEsperado) {
                        throw new _common.BadRequestException("El lote previsualizado no corresponde al tipo de importación seleccionado.");
                    }
                    return parsed.filas;
                }
            }
        } catch (err) {
            if (err instanceof _common.BadRequestException) throw err;
            this.logger.warn(`Error al leer lote ${loteId} desde Redis: ${String(err)}`);
        }
        const enMemoria = this.lotesEnMemoria.get(loteId);
        if (enMemoria) {
            this.lotesEnMemoria.delete(loteId);
            if (Date.now() > enMemoria.expiraEn) {
                throw new _common.BadRequestException("La vista previa expiró. Vuelva a subir el archivo Excel para continuar.");
            }
            if (enMemoria.tipo !== tipoEsperado) {
                throw new _common.BadRequestException("El lote previsualizado no corresponde al tipo de importación seleccionado.");
            }
            return enMemoria.filas;
        }
        throw new _common.BadRequestException("El lote previsualizado no existe o expiró. Vuelva a subir el archivo Excel.");
    }
    constructor(importacionQueue){
        this.importacionQueue = importacionQueue;
        this.logger = new _common.Logger(LoteTemporalImportService.name);
        this.lotesEnMemoria = new Map();
    }
};
LoteTemporalImportService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _bullmq.InjectQueue)(_queuesconstants.QUEUES.IMPORTACION)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof Queue === "undefined" ? Object : Queue
    ])
], LoteTemporalImportService);

//# sourceMappingURL=lote-temporal-import.service.js.map