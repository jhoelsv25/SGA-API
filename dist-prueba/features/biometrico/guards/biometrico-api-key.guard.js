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
    get BiometricoApiKeyGuard () {
        return BiometricoApiKeyGuard;
    },
    get HEADER_BIOMETRICO_KEY () {
        return HEADER_BIOMETRICO_KEY;
    }
});
const _nodecrypto = require("node:crypto");
const _common = require("@nestjs/common");
const _config = require("@nestjs/config");
const _variablessistemaservice = require("../../variables-sistema/variables-sistema.service");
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
const HEADER_BIOMETRICO_KEY = "x-biometrico-key";
function sha256(valor) {
    return (0, _nodecrypto.createHash)("sha256").update(valor, "utf8").digest();
}
let BiometricoApiKeyGuard = class BiometricoApiKeyGuard {
    /**
   * RF-022 V10: la asistencia del personal se importa desde el Excel del reloj. Mientras la variable
   * `biometrico.agente_habilitado` esté apagada (valor de fábrica), el programa del reloj no tiene acceso.
   */ async canActivate(context) {
        if (!await this.variables.isActiva("biometrico.agente_habilitado", false)) {
            throw new _common.UnauthorizedException("La sincronización con el programa del reloj está deshabilitada.");
        }
        const claveEsperada = this.configService.get("BIOMETRICO_API_KEY")?.trim();
        if (!claveEsperada) {
            throw new _common.UnauthorizedException("La sincronización biométrica por API no está habilitada.");
        }
        const req = context.switchToHttp().getRequest();
        const cabecera = req.headers[HEADER_BIOMETRICO_KEY];
        const claveRecibida = (Array.isArray(cabecera) ? cabecera[0] : cabecera)?.trim() ?? "";
        if (!claveRecibida || !(0, _nodecrypto.timingSafeEqual)(sha256(claveRecibida), sha256(claveEsperada))) {
            throw new _common.UnauthorizedException("Clave de agente biométrico inválida.");
        }
        return true;
    }
    constructor(configService, variables){
        this.configService = configService;
        this.variables = variables;
    }
};
BiometricoApiKeyGuard = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _config.ConfigService === "undefined" ? Object : _config.ConfigService,
        typeof _variablessistemaservice.VariablesSistemaService === "undefined" ? Object : _variablessistemaservice.VariablesSistemaService
    ])
], BiometricoApiKeyGuard);

//# sourceMappingURL=biometrico-api-key.guard.js.map