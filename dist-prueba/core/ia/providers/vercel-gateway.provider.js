"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ProveedorVercelGateway", {
    enumerable: true,
    get: function() {
        return ProveedorVercelGateway;
    }
});
const _common = require("@nestjs/common");
const _config = require("@nestjs/config");
const _ai = require("ai");
const _constants = require("../constants");
const _utils = require("../utils");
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
let ProveedorVercelGateway = class ProveedorVercelGateway {
    estaConfigurado() {
        return this.apiKey.length > 0;
    }
    async generarTexto(solicitud) {
        const modelo = solicitud.modelo ?? this.modeloPorDefecto;
        try {
            const resultado = await (0, _ai.generateText)({
                model: this.gateway(modelo),
                system: solicitud.instruccionSistema,
                prompt: solicitud.prompt,
                temperature: solicitud.temperatura ?? _constants.IA_DEFAULTS.TEMPERATURA_TEXTO,
                maxOutputTokens: solicitud.maxTokensSalida,
                timeout: this.timeoutMs
            });
            return {
                texto: resultado.text.trim(),
                modelo,
                proveedor: this.nombre,
                uso: this.mapearUso(resultado.usage)
            };
        } catch (error) {
            throw this.envolverError(error);
        }
    }
    async generarEstructurado(solicitud) {
        const modelo = solicitud.modelo ?? this.modeloPorDefecto;
        try {
            const salida = solicitud.esquemaJson ? _ai.Output.object({
                schema: (0, _ai.jsonSchema)(solicitud.esquemaJson)
            }) : _ai.Output.json();
            const resultado = await (0, _ai.generateText)({
                model: this.gateway(modelo),
                system: solicitud.instruccionSistema,
                prompt: solicitud.prompt,
                output: salida,
                temperature: solicitud.temperatura ?? _constants.IA_DEFAULTS.TEMPERATURA_ESTRUCTURADA,
                maxOutputTokens: solicitud.maxTokensSalida,
                timeout: this.timeoutMs
            });
            return {
                datos: resultado.output,
                textoCrudo: resultado.text,
                modelo,
                proveedor: this.nombre,
                uso: this.mapearUso(resultado.usage)
            };
        } catch (error) {
            throw this.envolverError(error);
        }
    }
    mapearUso(usage) {
        if (!usage) {
            return undefined;
        }
        return {
            tokensEntrada: usage.inputTokens ?? 0,
            tokensSalida: usage.outputTokens ?? 0,
            tokensTotal: usage.totalTokens ?? 0
        };
    }
    envolverError(error) {
        const mensaje = error instanceof Error ? error.message : "Error desconocido en AI Gateway";
        this.logger.error(`Error en Vercel AI Gateway: ${mensaje}`);
        return (0, _utils.crearExcepcionAmigableIa)(mensaje);
    }
    constructor(configService){
        this.configService = configService;
        this.nombre = _constants.IA_DEFAULTS.NOMBRE_PROVEEDOR;
        this.logger = new _common.Logger(ProveedorVercelGateway.name);
        this.apiKey = (0, _utils.obtenerConfigIa)(this.configService, "AI_GATEWAY_API_KEY", "IA_API_KEY");
        this.modeloPorDefecto = (0, _utils.obtenerConfigIa)(this.configService, "IA_MODELO", "IA_GATEWAY_MODELO", _constants.IA_DEFAULTS.MODELO_GATEWAY);
        this.timeoutMs = this.configService.get("IA_TIMEOUT_MS", _constants.IA_DEFAULTS.TIMEOUT_MS);
        const urlBase = this.configService.get("IA_URL_BASE", "").trim();
        this.gateway = (0, _ai.createGateway)({
            apiKey: this.apiKey,
            ...urlBase ? {
                baseURL: urlBase
            } : {}
        });
    }
};
ProveedorVercelGateway = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _config.ConfigService === "undefined" ? Object : _config.ConfigService
    ])
], ProveedorVercelGateway);

//# sourceMappingURL=vercel-gateway.provider.js.map