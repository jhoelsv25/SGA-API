"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AppThrottlerModule", {
    enumerable: true,
    get: function() {
        return AppThrottlerModule;
    }
});
const _common = require("@nestjs/common");
const _core = require("@nestjs/core");
const _throttler = require("@nestjs/throttler");
const _common1 = require("../../common");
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
let AppThrottlerModule = class AppThrottlerModule {
};
AppThrottlerModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _throttler.ThrottlerModule.forRoot([
                {
                    name: "short",
                    ttl: 1000,
                    limit: 10
                },
                {
                    name: "medium",
                    ttl: 10000,
                    limit: 50
                },
                {
                    name: "long",
                    ttl: 60000,
                    limit: 100
                }
            ])
        ],
        providers: [
            {
                provide: _core.APP_GUARD,
                useClass: _common1.CustomThrottlerGuard
            }
        ],
        exports: [
            _throttler.ThrottlerModule
        ]
    })
], AppThrottlerModule);

//# sourceMappingURL=throttler.module.js.map