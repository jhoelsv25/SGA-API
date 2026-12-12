"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "IaService", {
    enumerable: true,
    get: function() {
        return IaService;
    }
});
const _common = require("@nestjs/common");
const _config = require("@nestjs/config");
const _constants = require("./constants");
const _interfaces = require("./interfaces");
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
let IaService = class IaService {
    /** Indica si la IA está habilitada por configuración y el proveedor tiene credenciales listas. */ estaHabilitada() {
        const bandera = this.configService.get("IA_HABILITADA", false);
        const habilitada = bandera === true || bandera === "true";
        return habilitada && this.proveedor.estaConfigurado();
    }
    async generarTexto(solicitud) {
        this.asegurarDisponible();
        this.validarPrompt(solicitud.prompt);
        return this.ejecutarConRespaldo(solicitud.modelo, (modelo)=>this.proveedor.generarTexto({
                ...solicitud,
                ...modelo ? {
                    modelo
                } : {}
            }));
    }
    async generarEstructurado(solicitud) {
        this.asegurarDisponible();
        this.validarPrompt(solicitud.prompt);
        return this.ejecutarConRespaldo(solicitud.modelo, (modelo)=>this.proveedor.generarEstructurado({
                ...solicitud,
                ...modelo ? {
                    modelo
                } : {}
            }));
    }
    async ejecutarConRespaldo(modeloSolicitado, operacion) {
        try {
            return await operacion(modeloSolicitado);
        } catch (error) {
            const esFalloExterno = error instanceof _common.BadGatewayException || error instanceof _common.GatewayTimeoutException;
            if (esFalloExterno && this.modeloRespaldo.length > 0 && this.modeloRespaldo !== modeloSolicitado) {
                this.logger.warn(`Fallo en modelo principal, reintentando con IA_MODELO_RESPALDO="${this.modeloRespaldo}": ${error.message}`);
                return operacion(this.modeloRespaldo);
            }
            throw error;
        }
    }
    asegurarDisponible() {
        if (!this.estaHabilitada()) {
            this.logger.warn(`Intento de uso de IA con módulo deshabilitado o sin configurar (proveedor: ${this.proveedor.nombre}).`);
            throw new _common.ServiceUnavailableException("El servicio de Inteligencia Artificial no está habilitado o configurado en el servidor.");
        }
    }
    validarPrompt(prompt) {
        if (!prompt || prompt.trim().length === 0) {
            throw new _common.BadRequestException("El prompt para la IA no puede estar vacío.");
        }
    }
    constructor(proveedor, configService){
        this.proveedor = proveedor;
        this.configService = configService;
        this.logger = new _common.Logger(IaService.name);
        this.modeloRespaldo = this.configService.get("IA_MODELO_RESPALDO", "").trim();
    }
};
IaService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_constants.PROVEEDOR_IA)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _interfaces.ProveedorIa === "undefined" ? Object : _interfaces.ProveedorIa,
        typeof _config.ConfigService === "undefined" ? Object : _config.ConfigService
    ])
], IaService);

//# sourceMappingURL=ia.service.js.map