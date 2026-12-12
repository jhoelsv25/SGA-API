"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "FirmaKioskoGuard", {
    enumerable: true,
    get: function() {
        return FirmaKioskoGuard;
    }
});
const _common = require("@nestjs/common");
const _redisservice = require("../../../core/redis/redis.service");
const _firmakioskoutil = require("../utils/firma-kiosko.util");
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
const NO_AUTORIZADO = "Este equipo no está autorizado. Comuníquese con el área de TI.";
const HORA_DESFASADA = "La fecha u hora de este equipo no es correcta. Corríjala y vuelva a intentar.";
const PREFIJO_NONCE_REDIS = "kiosko:nonce:";
const TTL_NONCE_MS = 2 * _firmakioskoutil.TOLERANCIA_FIRMA_KIOSKO_MS;
// Respaldo en memoria para tests o si Redis no está disponible temporalmente.
const noncesUsados = new Map();
let proximaLimpieza = 0;
function usarNonceEnMemoria(clave, ahora) {
    if (ahora >= proximaLimpieza) {
        for (const [nonce, vence] of noncesUsados){
            if (vence <= ahora) noncesUsados.delete(nonce);
        }
        proximaLimpieza = ahora + 60_000;
    }
    if ((noncesUsados.get(clave) ?? 0) > ahora) return false;
    // Una fecha puede ir adelantada hasta la tolerancia, así que sigue vigente el doble
    noncesUsados.set(clave, ahora + TTL_NONCE_MS);
    return true;
}
let FirmaKioskoGuard = class FirmaKioskoGuard {
    async canActivate(context) {
        const req = context.switchToHttp().getRequest();
        const cabecera = (nombre)=>{
            const valor = req.headers[nombre];
            return typeof valor === "string" ? valor : "";
        };
        const llave = cabecera("x-kiosk-key");
        const firma = cabecera("x-kiosk-signature");
        const fecha = cabecera("x-kiosk-timestamp");
        const nonce = cabecera("x-kiosk-nonce");
        if (!llave && !firma) return true;
        const cuerpo = req.body;
        const valida = /^[0-9a-f]{32}$/.test(nonce) && /^\d{13}$/.test(fecha) && (0, _firmakioskoutil.firmaValida)(llave, firma, {
            metodo: req.method,
            ruta: req.originalUrl.split("?")[0].replace(/^\/api(?=\/)/, ""),
            fecha,
            nonce,
            cuerpo: cuerpo && Object.keys(cuerpo).length > 0 ? JSON.stringify(cuerpo) : ""
        });
        if (!valida) throw new _common.UnauthorizedException(NO_AUTORIZADO);
        const ahora = Date.now();
        if (Math.abs(ahora - Number(fecha)) > _firmakioskoutil.TOLERANCIA_FIRMA_KIOSKO_MS) {
            throw new _common.UnauthorizedException(HORA_DESFASADA);
        }
        if (!await this.reservarNonce(`${llave}:${nonce}`, ahora)) {
            throw new _common.UnauthorizedException(NO_AUTORIZADO);
        }
        req.llaveKiosko = llave;
        return true;
    }
    async reservarNonce(clave, ahora) {
        if (!this.redisService) {
            return usarNonceEnMemoria(clave, ahora);
        }
        try {
            return await this.redisService.setIfNotExistsPx(`${PREFIJO_NONCE_REDIS}${clave}`, "1", TTL_NONCE_MS);
        } catch (error) {
            const detalle = error instanceof Error ? error.message : String(error);
            this.logger.warn(`No se pudo verificar el nonce del kiosko en Redis (${detalle}); usando respaldo en memoria.`);
            return usarNonceEnMemoria(clave, ahora);
        }
    }
    constructor(redisService){
        this.redisService = redisService;
        this.logger = new _common.Logger(FirmaKioskoGuard.name);
    }
};
FirmaKioskoGuard = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _redisservice.RedisService === "undefined" ? Object : _redisservice.RedisService
    ])
], FirmaKioskoGuard);

//# sourceMappingURL=firma-kiosko.guard.js.map