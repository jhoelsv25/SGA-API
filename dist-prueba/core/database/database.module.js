"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "DatabaseModule", {
    enumerable: true,
    get: function() {
        return DatabaseModule;
    }
});
const _common = require("@nestjs/common");
const _config = require("@nestjs/config");
const _nodepostgres = require("drizzle-orm/node-postgres");
const _pg = require("pg");
const _databaseconstants = require("./database.constants");
const _schema = /*#__PURE__*/ _interop_require_wildcard(require("./schema"));
const _topepool = require("./tope-pool");
function _getRequireWildcardCache(nodeInterop) {
    if (typeof WeakMap !== "function") return null;
    var cacheBabelInterop = new WeakMap();
    var cacheNodeInterop = new WeakMap();
    return (_getRequireWildcardCache = function(nodeInterop) {
        return nodeInterop ? cacheNodeInterop : cacheBabelInterop;
    })(nodeInterop);
}
function _interop_require_wildcard(obj, nodeInterop) {
    if (!nodeInterop && obj && obj.__esModule) return obj;
    if (obj === null || typeof obj !== "object" && typeof obj !== "function") return {
        default: obj
    };
    var cache = _getRequireWildcardCache(nodeInterop);
    if (cache && cache.has(obj)) return cache.get(obj);
    var newObj = {
        __proto__: null
    };
    var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for(var key in obj){
        if (key !== "default" && Object.prototype.hasOwnProperty.call(obj, key)) {
            var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;
            if (desc && (desc.get || desc.set)) Object.defineProperty(newObj, key, desc);
            else newObj[key] = obj[key];
        }
    }
    newObj.default = obj;
    if (cache) cache.set(obj, newObj);
    return newObj;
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
function _ts_param(paramIndex, decorator) {
    return function(target, key) {
        decorator(target, key, paramIndex);
    };
}
let DatabaseModule = class DatabaseModule {
    async onApplicationShutdown() {
        await this.pool.end();
        this.logger.log("Desconectado de PostgreSQL");
    }
    constructor(pool){
        this.pool = pool;
        this.logger = new _common.Logger(DatabaseModule.name);
    }
};
DatabaseModule = _ts_decorate([
    (0, _common.Global)(),
    (0, _common.Module)({
        providers: [
            {
                provide: _databaseconstants.PG_POOL,
                inject: [
                    _config.ConfigService
                ],
                useFactory: (configService)=>{
                    const logger = new _common.Logger("DatabaseModule");
                    const connectionString = configService.getOrThrow("DATABASE_URL");
                    const isLocal = /@(localhost|127\.0\.0\.1)[:/]/.test(connectionString);
                    const sslDeshabilitado = /[?&]sslmode=disable(?:&|$)/i.test(connectionString);
                    const maxPool = (0, _topepool.topeDelPool)(connectionString, configService.get("DB_POOL_MAX"));
                    const statementTimeoutMs = configService.get("DB_STATEMENT_TIMEOUT_MS", 30_000);
                    const pool = new _pg.Pool({
                        connectionString,
                        // Supabase exige SSL; en local o con sslmode=disable (ej. Docker interno) no
                        ssl: isLocal || sslDeshabilitado ? false : {
                            rejectUnauthorized: false
                        },
                        max: maxPool,
                        idleTimeoutMillis: 30_000,
                        connectionTimeoutMillis: 10_000,
                        statement_timeout: statementTimeoutMs,
                        keepAlive: true,
                        keepAliveInitialDelayMillis: 10_000
                    });
                    pool.on("error", (err)=>{
                        logger.warn(`Error en conexión con PostgreSQL: ${err.message}`);
                    });
                    return pool;
                }
            },
            {
                provide: _databaseconstants.DRIZZLE,
                inject: [
                    _databaseconstants.PG_POOL
                ],
                useFactory: (pool)=>(0, _nodepostgres.drizzle)(pool, {
                        schema: _schema,
                        casing: "snake_case"
                    })
            }
        ],
        exports: [
            _databaseconstants.PG_POOL,
            _databaseconstants.DRIZZLE
        ]
    }),
    _ts_param(0, (0, _common.Inject)(_databaseconstants.PG_POOL)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _pg.Pool === "undefined" ? Object : _pg.Pool
    ])
], DatabaseModule);

//# sourceMappingURL=database.module.js.map