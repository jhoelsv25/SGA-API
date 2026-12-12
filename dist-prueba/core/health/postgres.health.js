"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PostgresHealthIndicator", {
    enumerable: true,
    get: function() {
        return PostgresHealthIndicator;
    }
});
const _common = require("@nestjs/common");
const _terminus = require("@nestjs/terminus");
const _pg = require("pg");
const _databaseconstants = require("../database/database.constants");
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
let PostgresHealthIndicator = class PostgresHealthIndicator extends _terminus.HealthIndicator {
    async isHealthy(key) {
        const inicio = Date.now();
        try {
            await this.pool.query("SELECT 1");
            return this.getStatus(key, true, {
                latenciaMs: Date.now() - inicio
            });
        } catch (error) {
            throw new _terminus.HealthCheckError("Fallo en verificación de salud de PostgreSQL", this.getStatus(key, false, {
                message: error instanceof Error ? error.message : "Error desconocido"
            }));
        }
    }
    constructor(pool){
        super(), this.pool = pool;
    }
};
PostgresHealthIndicator = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_databaseconstants.PG_POOL)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _pg.Pool === "undefined" ? Object : _pg.Pool
    ])
], PostgresHealthIndicator);

//# sourceMappingURL=postgres.health.js.map