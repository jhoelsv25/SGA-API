"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "IaModule", {
    enumerable: true,
    get: function() {
        return IaModule;
    }
});
const _common = require("@nestjs/common");
const _config = require("@nestjs/config");
const _constants = require("./constants");
const _iaservice = require("./ia.service");
const _providers = require("./providers");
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
let IaModule = class IaModule {
};
IaModule = _ts_decorate([
    (0, _common.Global)(),
    (0, _common.Module)({
        providers: [
            _providers.ProveedorVercelGateway,
            _providers.ProveedorGeminiDirecto,
            {
                provide: _constants.PROVEEDOR_IA,
                inject: [
                    _config.ConfigService,
                    _providers.ProveedorGeminiDirecto,
                    _providers.ProveedorVercelGateway
                ],
                useFactory: (configService, gemini, gateway)=>{
                    const preferencia = configService.get("IA_PROVEEDOR", "").trim().toLowerCase();
                    if (preferencia === "gemini") return gemini;
                    if (preferencia === "gateway" || preferencia === "vercel") return gateway;
                    return gateway.estaConfigurado() ? gateway : gemini;
                }
            },
            _iaservice.IaService
        ],
        exports: [
            _iaservice.IaService,
            _constants.PROVEEDOR_IA
        ]
    })
], IaModule);

//# sourceMappingURL=ia.module.js.map