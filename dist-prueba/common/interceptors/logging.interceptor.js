"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "LoggingInterceptor", {
    enumerable: true,
    get: function() {
        return LoggingInterceptor;
    }
});
const _common = require("@nestjs/common");
const _operators = require("rxjs/operators");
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
let LoggingInterceptor = class LoggingInterceptor {
    intercept(context, next) {
        const ctx = context.switchToHttp();
        const req = ctx.getRequest();
        const res = ctx.getResponse();
        const { method, originalUrl, ip } = req;
        const startTime = Date.now();
        // Los streams SSE emiten latidos periódicos; omitimos su log en cada emisión para no llenar la consola.
        const esStreamSse = originalUrl.includes("/stream");
        return next.handle().pipe((0, _operators.tap)({
            next: ()=>{
                if (esStreamSse) return;
                const duration = Date.now() - startTime;
                const statusCode = res.statusCode;
                this.logger.log(`${method} ${originalUrl} ${statusCode} - ${duration}ms [${ip}]`);
            },
            error: (error)=>{
                const duration = Date.now() - startTime;
                const statusCode = error.status || 500;
                this.logger.error(`${method} ${originalUrl} ${statusCode} - ${duration}ms [${ip}] - Error: ${error.message}`);
            }
        }));
    }
    constructor(){
        this.logger = new _common.Logger("HTTP");
    }
};
LoggingInterceptor = _ts_decorate([
    (0, _common.Injectable)()
], LoggingInterceptor);

//# sourceMappingURL=logging.interceptor.js.map