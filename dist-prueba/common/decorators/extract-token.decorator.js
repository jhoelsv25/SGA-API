"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: Object.getOwnPropertyDescriptor(all, name).get
    });
}
_export(exports, {
    get ExtractRefreshToken () {
        return ExtractRefreshToken;
    },
    get ExtractToken () {
        return ExtractToken;
    }
});
const _common = require("@nestjs/common");
function extraerTokenDesdeRequest(req, priorizarRefresh) {
    const cookies = req.cookies;
    const cookieAccess = cookies?.access_token;
    const cookieRefresh = cookies?.refresh_token;
    const authHeader = req.headers?.authorization;
    const bearerToken = authHeader?.startsWith("Bearer ") ? authHeader.substring(7) : undefined;
    if (priorizarRefresh) {
        return cookieRefresh || cookieAccess || bearerToken;
    }
    return cookieAccess || bearerToken;
}
const ExtractToken = (0, _common.createParamDecorator)((_data, ctx)=>{
    const req = ctx.switchToHttp().getRequest();
    return extraerTokenDesdeRequest(req, false);
});
const ExtractRefreshToken = (0, _common.createParamDecorator)((_data, ctx)=>{
    const req = ctx.switchToHttp().getRequest();
    return extraerTokenDesdeRequest(req, true);
});

//# sourceMappingURL=extract-token.decorator.js.map