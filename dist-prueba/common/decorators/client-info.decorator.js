"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ClientInfo", {
    enumerable: true,
    get: function() {
        return ClientInfo;
    }
});
const _common = require("@nestjs/common");
const ClientInfo = (0, _common.createParamDecorator)((_data, ctx)=>{
    const req = ctx.switchToHttp().getRequest();
    const forwarded = req.headers["x-forwarded-for"];
    const ip = (typeof forwarded === "string" ? forwarded.split(",")[0].trim() : undefined) || req.ip || req.socket?.remoteAddress;
    const userAgent = req.headers["user-agent"];
    return {
        ip,
        userAgent
    };
});

//# sourceMappingURL=client-info.decorator.js.map