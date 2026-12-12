"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ProveedorGeminiDirecto", {
    enumerable: true,
    get: function() {
        return ProveedorGeminiDirecto;
    }
});
const _common = require("@nestjs/common");
const _config = require("@nestjs/config");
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
function normalizarModeloGemini(modelo) {
    return modelo.trim().replace(/^google\//i, "");
}
function limpiarJsonCrudo(texto) {
    const limpio = texto.trim();
    const bloque = /^```(?:json)?\s*([\s\S]*?)\s*```$/i.exec(limpio);
    return bloque ? bloque[1].trim() : limpio;
}
let ProveedorGeminiDirecto = class ProveedorGeminiDirecto {
    estaConfigurado() {
        return this.apiKey.length > 0;
    }
    async generarTexto(solicitud) {
        const modelo = normalizarModeloGemini(solicitud.modelo ?? this.modeloPorDefecto);
        const { texto, uso } = await this.invocarGemini(modelo, {
            instruccionSistema: solicitud.instruccionSistema,
            prompt: solicitud.prompt,
            temperatura: solicitud.temperatura ?? _constants.IA_DEFAULTS.TEMPERATURA_TEXTO,
            maxTokensSalida: solicitud.maxTokensSalida
        });
        return {
            texto: texto.trim(),
            modelo,
            proveedor: this.nombre,
            uso
        };
    }
    async generarEstructurado(solicitud) {
        const modelo = normalizarModeloGemini(solicitud.modelo ?? this.modeloPorDefecto);
        const { texto, uso } = await this.invocarGemini(modelo, {
            instruccionSistema: solicitud.instruccionSistema,
            prompt: solicitud.prompt,
            temperatura: solicitud.temperatura ?? _constants.IA_DEFAULTS.TEMPERATURA_ESTRUCTURADA,
            maxTokensSalida: solicitud.maxTokensSalida,
            esquemaJson: solicitud.esquemaJson,
            forzarJson: true
        });
        const textoJson = limpiarJsonCrudo(texto);
        try {
            const datos = JSON.parse(textoJson);
            return {
                datos,
                textoCrudo: texto,
                modelo,
                proveedor: this.nombre,
                uso
            };
        } catch  {
            this.logger.error(`Google Gemini devolvió un JSON inválido (modelo: ${modelo}).`);
            throw new _common.BadGatewayException("La IA generó una respuesta incompleta. Intente nuevamente por favor.");
        }
    }
    async invocarGemini(modelo, opciones) {
        const url = `${this.urlBase}/models/${encodeURIComponent(modelo)}:generateContent`;
        const generationConfig = {
            temperature: opciones.temperatura,
            ...opciones.maxTokensSalida ? {
                maxOutputTokens: opciones.maxTokensSalida
            } : {},
            ...opciones.forzarJson ? {
                responseMimeType: "application/json"
            } : {},
            ...opciones.forzarJson && opciones.esquemaJson ? {
                responseJsonSchema: opciones.esquemaJson
            } : {}
        };
        const cuerpo = {
            contents: [
                {
                    role: "user",
                    parts: [
                        {
                            text: opciones.prompt
                        }
                    ]
                }
            ],
            generationConfig,
            ...opciones.instruccionSistema ? {
                systemInstruction: {
                    parts: [
                        {
                            text: opciones.instruccionSistema
                        }
                    ]
                }
            } : {}
        };
        let respuestaHttp;
        try {
            respuestaHttp = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-goog-api-key": this.apiKey
                },
                body: JSON.stringify(cuerpo),
                signal: AbortSignal.timeout(this.timeoutMs)
            });
        } catch (error) {
            const err = error;
            this.logger.error(`Error de red/timeout en Google Gemini (${modelo}): ${err.message}`);
            if (err.name === "TimeoutError" || err.name === "AbortError") {
                throw new _common.GatewayTimeoutException("El asistente de IA tardó demasiado en responder. Intente nuevamente.");
            }
            throw (0, _utils.crearExcepcionAmigableIa)(err.message);
        }
        let payload;
        try {
            payload = await respuestaHttp.json();
        } catch  {
            this.logger.error(`Google Gemini respondió HTTP ${respuestaHttp.status} sin JSON (modelo: ${modelo}).`);
            throw (0, _utils.crearExcepcionAmigableIa)(`HTTP ${respuestaHttp.status}`, respuestaHttp.status);
        }
        if (!respuestaHttp.ok) {
            const detalle = payload.error?.message || `HTTP ${respuestaHttp.status}`;
            this.logger.error(`Error HTTP ${respuestaHttp.status} de Google Gemini (${modelo}): ${detalle}`);
            throw (0, _utils.crearExcepcionAmigableIa)(detalle, respuestaHttp.status);
        }
        const texto = (payload.candidates?.[0]?.content?.parts ?? []).map((p)=>p.text ?? "").join("").trim();
        if (!texto) {
            this.logger.error(`Google Gemini devolvió respuesta vacía (modelo: ${modelo}).`);
            throw new _common.BadGatewayException("El asistente de IA no devolvió contenido. Intente nuevamente en unos segundos.");
        }
        const uso = payload.usageMetadata ? {
            tokensEntrada: payload.usageMetadata.promptTokenCount ?? 0,
            tokensSalida: payload.usageMetadata.candidatesTokenCount ?? 0,
            tokensTotal: payload.usageMetadata.totalTokenCount ?? 0
        } : undefined;
        return {
            texto,
            uso
        };
    }
    constructor(configService){
        this.configService = configService;
        this.nombre = _constants.IA_DEFAULTS.NOMBRE_PROVEEDOR_GEMINI;
        this.logger = new _common.Logger(ProveedorGeminiDirecto.name);
        this.apiKey = (0, _utils.obtenerConfigIa)(this.configService, "GEMINI_API_KEY", "IA_API_KEY");
        this.modeloPorDefecto = normalizarModeloGemini((0, _utils.obtenerConfigIa)(this.configService, "GEMINI_MODELO", "IA_MODELO", _constants.IA_DEFAULTS.MODELO_GEMINI));
        this.urlBase = this.configService.get("GEMINI_URL_BASE", _constants.IA_DEFAULTS.URL_BASE_GEMINI).trim().replace(/\/+$/, "");
        this.timeoutMs = this.configService.get("IA_TIMEOUT_MS", _constants.IA_DEFAULTS.TIMEOUT_MS);
    }
};
ProveedorGeminiDirecto = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _config.ConfigService === "undefined" ? Object : _config.ConfigService
    ])
], ProveedorGeminiDirecto);

//# sourceMappingURL=gemini-directo.provider.js.map