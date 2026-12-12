"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CoreModule", {
    enumerable: true,
    get: function() {
        return CoreModule;
    }
});
const _common = require("@nestjs/common");
const _aniolectivo = require("../common/anio-lectivo");
const _cache = require("./cache");
const _database = require("./database");
const _health = require("./health");
const _ia = require("./ia");
const _ocr = require("./ocr");
const _queues = require("./queues");
const _redis = require("./redis");
const _throttler = require("./throttler");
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
let CoreModule = class CoreModule {
};
CoreModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _aniolectivo.AnioLectivoModule,
            _database.DatabaseModule,
            _redis.RedisModule,
            _cache.CacheModule,
            _queues.QueuesModule,
            _throttler.AppThrottlerModule,
            _health.HealthModule,
            _ia.IaModule,
            _ocr.OcrModule
        ],
        exports: [
            _database.DatabaseModule,
            _redis.RedisModule,
            _cache.CacheModule,
            _queues.QueuesModule,
            _throttler.AppThrottlerModule,
            _health.HealthModule,
            _ia.IaModule,
            _ocr.OcrModule
        ]
    })
], CoreModule);

//# sourceMappingURL=core.module.js.map