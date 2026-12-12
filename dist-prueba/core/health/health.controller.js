"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "HealthController", {
    enumerable: true,
    get: function() {
        return HealthController;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _terminus = require("@nestjs/terminus");
const _postgreshealth = require("./postgres.health");
const _redishealth = require("./redis.health");
const _decorators = require("../../common/decorators");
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
let HealthController = class HealthController {
    check() {
        return this.health.check([
            // Verifica consumo de memoria Heap (300 MB)
            ()=>this.memory.checkHeap("memory_heap", 300 * 1024 * 1024),
            // Verifica consumo de memoria RSS (500 MB)
            ()=>this.memory.checkRSS("memory_rss", 500 * 1024 * 1024),
            // Verifica disponibilidad de Redis
            ()=>this.redis.isHealthy("redis"),
            // Verifica disponibilidad de PostgreSQL
            ()=>this.postgres.isHealthy("postgres")
        ]);
    }
    constructor(health, memory, redis, postgres){
        this.health = health;
        this.memory = memory;
        this.redis = redis;
        this.postgres = postgres;
    }
};
_ts_decorate([
    (0, _common.Get)(),
    (0, _terminus.HealthCheck)(),
    (0, _swagger.ApiOperation)({
        summary: "Verifica el estado de salud del sistema, memoria y conexiones"
    }),
    (0, _swagger.ApiResponse)({
        status: 200,
        description: "Sistema en estado operativo y saludable"
    }),
    (0, _swagger.ApiResponse)({
        status: 503,
        description: "Uno o más componentes del sistema están degradados"
    }),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", []),
    _ts_metadata("design:returntype", typeof Promise === "undefined" ? Object : Promise)
], HealthController.prototype, "check", null);
HealthController = _ts_decorate([
    (0, _swagger.ApiTags)("Health"),
    (0, _decorators.Public)(),
    (0, _common.Controller)("health"),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _terminus.HealthCheckService === "undefined" ? Object : _terminus.HealthCheckService,
        typeof _terminus.MemoryHealthIndicator === "undefined" ? Object : _terminus.MemoryHealthIndicator,
        typeof _redishealth.RedisHealthIndicator === "undefined" ? Object : _redishealth.RedisHealthIndicator,
        typeof _postgreshealth.PostgresHealthIndicator === "undefined" ? Object : _postgreshealth.PostgresHealthIndicator
    ])
], HealthController);

//# sourceMappingURL=health.controller.js.map