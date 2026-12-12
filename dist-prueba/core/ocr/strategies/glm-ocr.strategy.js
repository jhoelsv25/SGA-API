"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "EstrategiaOcrGlm", {
    enumerable: true,
    get: function() {
        return EstrategiaOcrGlm;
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
let EstrategiaOcrGlm = class EstrategiaOcrGlm {
    estaConfigurada() {
        return this.apiKey.length > 0;
    }
    soportaMime(mimeType) {
        return mimeType !== "application/pdf";
    }
    async extraerTexto(solicitud) {
        this.validarImagen(solicitud.archivo.mimeType);
        const modelo = solicitud.modelo ?? this.modeloPorDefecto;
        const instruccion = solicitud.instruccion ?? "Extrae todo el texto visible de la imagen de forma fiel, respetando el orden de lectura y saltos de línea. Devuelve únicamente el texto extraído.";
        const textoExtraido = await this.invocarVision(modelo, instruccion, solicitud, false);
        return {
            textoExtraido,
            modelo,
            estrategia: this.nombre
        };
    }
    async extraerDatos(solicitud) {
        this.validarImagen(solicitud.archivo.mimeType);
        const modelo = solicitud.modelo ?? this.modeloPorDefecto;
        const baseInstruccion = solicitud.instruccion ?? "Analiza la imagen adjunta y extrae la información en formato JSON válido.";
        const instruccion = solicitud.esquemaJson ? `${baseInstruccion}\nEsquema esperado: ${JSON.stringify(solicitud.esquemaJson)}` : baseInstruccion;
        const textoCrudo = await this.invocarVision(modelo, instruccion, solicitud, true);
        const datos = (0, _utils.parsearJsonOcr)(textoCrudo);
        return {
            datos,
            textoCrudo,
            modelo,
            estrategia: this.nombre
        };
    }
    validarImagen(mimeType) {
        if (!this.soportaMime(mimeType)) {
            throw new _common.BadRequestException("La estrategia OCR de GLM solo admite imágenes (JPEG, PNG, WEBP). Usa la estrategia mistral para PDFs directos.");
        }
    }
    async invocarVision(modelo, instruccion, solicitud, formatoJson) {
        const base64 = (0, _utils.archivoOcrABase64)(solicitud.archivo);
        const respuestaCruda = await (0, _utils.ejecutarPeticionOcr)(`${this.urlBase}/chat/completions`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${this.apiKey}`
            },
            body: JSON.stringify({
                model: modelo,
                temperature: 0.1,
                ...formatoJson ? {
                    response_format: {
                        type: "json_object"
                    }
                } : {},
                messages: [
                    {
                        role: "user",
                        content: [
                            {
                                type: "text",
                                text: instruccion
                            },
                            {
                                type: "image_url",
                                image_url: {
                                    url: `data:${solicitud.archivo.mimeType};base64,${base64}`
                                }
                            }
                        ]
                    }
                ]
            })
        }, this.timeoutMs, this.nombre);
        const contenido = respuestaCruda.choices?.[0]?.message?.content?.trim() ?? "";
        if (!contenido) {
            throw new _common.BadGatewayException("La estrategia OCR de GLM no devolvió contenido en la respuesta.");
        }
        return contenido;
    }
    constructor(configService){
        this.configService = configService;
        this.nombre = _constants.TIPOS_ESTRATEGIA_OCR.GLM;
        this.apiKey = this.configService.get("OCR_GLM_API_KEY", "").trim() || this.configService.get("IA_GLM_API_KEY", "").trim();
        this.modeloPorDefecto = this.configService.get("OCR_GLM_MODELO", _constants.OCR_DEFAULTS.MODELO_GLM_OCR);
        this.urlBase = this.configService.get("OCR_GLM_URL_BASE", _constants.OCR_DEFAULTS.URL_BASE_GLM).replace(/\/+$/, "");
        this.timeoutMs = this.configService.get("OCR_TIMEOUT_MS", _constants.OCR_DEFAULTS.TIMEOUT_MS);
    }
};
EstrategiaOcrGlm = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _config.ConfigService === "undefined" ? Object : _config.ConfigService
    ])
], EstrategiaOcrGlm);

//# sourceMappingURL=glm-ocr.strategy.js.map