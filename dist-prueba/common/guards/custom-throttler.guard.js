"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CustomThrottlerGuard", {
    enumerable: true,
    get: function() {
        return CustomThrottlerGuard;
    }
});
const _common = require("@nestjs/common");
const _throttler = require("@nestjs/throttler");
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
let CustomThrottlerGuard = class CustomThrottlerGuard extends _throttler.ThrottlerGuard {
    getTracker(req) {
        const request = req;
        const ip = request.ip || "unknown-ip";
        if (request.user?.username || request.user?.id) {
            const userIdentifier = request.user.username || request.user.id;
            const role = request.user.role || "user";
            return Promise.resolve(`${ip}-${role}-${userIdentifier}`);
        }
        return Promise.resolve(ip);
    }
    throwThrottlingException(_context, throttlerLimitDetail) {
        const seconds = Math.ceil(throttlerLimitDetail.ttl / 1000);
        throw new _throttler.ThrottlerException(`Demasiadas peticiones. Has superado el límite permitido de ${throttlerLimitDetail.limit} peticiones en ${seconds}s. Por favor espera antes de intentar nuevamente.`);
    }
};
CustomThrottlerGuard = _ts_decorate([
    (0, _common.Injectable)()
], CustomThrottlerGuard);

//# sourceMappingURL=custom-throttler.guard.js.map