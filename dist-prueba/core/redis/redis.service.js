"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "RedisService", {
    enumerable: true,
    get: function() {
        return RedisService;
    }
});
const _common = require("@nestjs/common");
const _config = require("@nestjs/config");
const _ioredis = /*#__PURE__*/ _interop_require_default(require("ioredis"));
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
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
let RedisService = class RedisService {
    onModuleInit() {
        const redisUrl = this.configService.get("REDIS_URL", "redis://localhost:6379");
        this.client = new _ioredis.default(redisUrl, {
            lazyConnect: true,
            maxRetriesPerRequest: 3,
            // Upstash: el usuario no tiene permiso para INFO (ready check de ioredis)
            enableReadyCheck: false
        });
        this.client.on("connect", ()=>{
            this.logger.log("Conectado exitosamente a Redis");
        });
        this.client.on("error", (err)=>{
            this.logger.warn(`Error en conexión con Redis: ${err.message}`);
        });
    }
    async onApplicationShutdown() {
        if (!this.client) return;
        try {
            await this.client.quit();
            this.logger.log("Desconectado de Redis");
        } catch (error) {
            this.logger.warn(`No se pudo cerrar Redis ordenadamente (${error.message}); forzando desconexión.`);
            this.client.disconnect();
        } finally{
            this.client = null;
        }
    }
    getClient() {
        if (!this.client) {
            throw new Error("Redis client no inicializado");
        }
        return this.client;
    }
    async get(key) {
        return this.getClient().get(key);
    }
    async set(key, value, ttlSeconds) {
        if (ttlSeconds) {
            return this.getClient().set(key, value, "EX", ttlSeconds);
        }
        return this.getClient().set(key, value);
    }
    async del(key) {
        return this.getClient().del(key);
    }
    async exists(key) {
        return this.getClient().exists(key);
    }
    /** Guarda la clave solo si no existe (NX) con expiración en milisegundos (PX). */ async setIfNotExistsPx(key, value, ttlMs) {
        const resultado = await this.getClient().set(key, value, "PX", ttlMs, "NX");
        return resultado === "OK";
    }
    constructor(configService){
        this.configService = configService;
        this.logger = new _common.Logger(RedisService.name);
        this.client = null;
    }
};
RedisService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _config.ConfigService === "undefined" ? Object : _config.ConfigService
    ])
], RedisService);

//# sourceMappingURL=redis.service.js.map