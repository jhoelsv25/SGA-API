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
    get FirmadoPorKiosko () {
        return FirmadoPorKiosko;
    },
    get LlaveKiosko () {
        return LlaveKiosko;
    }
});
const _common = require("@nestjs/common");
const _swagger = require("@nestjs/swagger");
const _firmakioskoguard = require("../guards/firma-kiosko.guard");
function FirmadoPorKiosko() {
    return (0, _common.applyDecorators)((0, _common.UseGuards)(_firmakioskoguard.FirmaKioskoGuard), (0, _swagger.ApiHeader)({
        name: "x-kiosk-key",
        description: "Llave pública del navegador (base64url)"
    }), (0, _swagger.ApiHeader)({
        name: "x-kiosk-timestamp",
        description: "Hora del pedido en milisegundos"
    }), (0, _swagger.ApiHeader)({
        name: "x-kiosk-nonce",
        description: "32 hexadecimales de un solo uso"
    }), (0, _swagger.ApiHeader)({
        name: "x-kiosk-signature",
        description: "Firma ECDSA P-256 del pedido"
    }));
}
const LlaveKiosko = (0, _common.createParamDecorator)((_, ctx)=>ctx.switchToHttp().getRequest().llaveKiosko);

//# sourceMappingURL=llave-kiosko.decorator.js.map