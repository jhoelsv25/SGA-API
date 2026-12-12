"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CacheService", {
    enumerable: true,
    get: function() {
        return CacheService;
    }
});
const _common = require("@nestjs/common");
const _redisservice = require("../redis/redis.service");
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
let CacheService = class CacheService {
    async get(key) {
        try {
            const raw = await this.redisService.get(key);
            if (!raw) {
                return null;
            }
            return JSON.parse(raw);
        } catch (error) {
            this.logger.warn(`Error al obtener o deserializar clave de caché "${key}": ${error instanceof Error ? error.message : "Error desconocido"}`);
            return null;
        }
    }
    async set(key, value, ttlSeconds) {
        try {
            const serialized = JSON.stringify(value);
            const result = await this.redisService.set(key, serialized, ttlSeconds);
            return result === "OK";
        } catch (error) {
            this.logger.error(`Error al guardar en caché clave "${key}": ${error instanceof Error ? error.message : "Error desconocido"}`);
            return false;
        }
    }
    async del(key) {
        try {
            const deletedCount = await this.redisService.del(key);
            return deletedCount > 0;
        } catch (error) {
            this.logger.error(`Error al eliminar clave de caché "${key}": ${error instanceof Error ? error.message : "Error desconocido"}`);
            return false;
        }
    }
    /**
   * Patrón Cache-Aside (getOrSet):
   * Si la clave ya existe en caché, la retorna de inmediato.
   * Si no existe, invoca la función factory para calcular o consultar los datos (ej. DB),
   * los almacena en caché con el TTL especificado y los devuelve.
   */ async getOrSet(key, factory, ttlSeconds) {
        const cached = await this.get(key);
        if (cached !== null && cached !== undefined) {
            return cached;
        }
        const freshData = await factory();
        if (freshData !== null && freshData !== undefined) {
            await this.set(key, freshData, ttlSeconds);
        }
        return freshData;
    }
    /**
   * Invalida todas las claves que coincidan con un patrón (ej. "users:*" o "reports:2026:*").
   */ async delByPattern(pattern) {
        try {
            const client = this.redisService.getClient();
            const keys = await client.keys(pattern);
            if (keys.length === 0) {
                return 0;
            }
            return await client.del(...keys);
        } catch (error) {
            this.logger.error(`Error al invalidar patrón de caché "${pattern}": ${error instanceof Error ? error.message : "Error desconocido"}`);
            return 0;
        }
    }
    constructor(redisService){
        this.redisService = redisService;
        this.logger = new _common.Logger(CacheService.name);
    }
};
CacheService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _redisservice.RedisService === "undefined" ? Object : _redisservice.RedisService
    ])
], CacheService);

//# sourceMappingURL=cache.service.js.map