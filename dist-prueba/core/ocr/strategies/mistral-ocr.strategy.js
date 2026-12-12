"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "EstrategiaOcrMistral", {
    enumerable: true,
    get: function() {
        return EstrategiaOcrMistral;
    }
});
const _common = require("@nestjs/common");
const _config = require("@nestjs/config");
const _ia = require("../../ia");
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
let EstrategiaOcrMistral = class EstrategiaOcrMistral {
    estaConfigurada() {
        return this.apiKey.length > 0;
    }
    soportaMime(mimeType) {
        return _constants.MIME_TYPES_OCR_PERMITIDOS.includes(mimeType);
    }
    async extraerTexto(solicitud) {
        const modelo = solicitud.modelo ?? this.modeloPorDefecto;
        const base64 = (0, _utils.archivoOcrABase64)(solicitud.archivo);
        const dataUri = `data:${solicitud.archivo.mimeType};base64,${base64}`;
        const documento = solicitud.archivo.mimeType === "application/pdf" ? {
            type: "document_url",
            document_url: dataUri
        } : {
            type: "image_url",
            image_url: dataUri
        };
        const respuestaCruda = await (0, _utils.ejecutarPeticionOcr)(`${this.urlBase}/ocr`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${this.apiKey}`
            },
            body: JSON.stringify({
                model: modelo,
                document: documento,
                include_image_base64: false
            })
        }, this.timeoutMs, this.nombre);
        const textoExtraido = (respuestaCruda.pages ?? []).map((pagina)=>pagina.markdown?.trim() ?? "").filter((contenido)=>contenido.length > 0).join("\n\n---\n\n").trim();
        if (!textoExtraido) {
            throw new _common.BadGatewayException("El servicio OCR de Mistral no devolvió texto legible del documento.");
        }
        return {
            textoExtraido,
            modelo: respuestaCruda.model ?? modelo,
            estrategia: this.nombre
        };
    }
    async extraerDatos(solicitud) {
        const ocr = await this.extraerTexto(solicitud);
        const instruccion = solicitud.instruccion ?? "Extrae la información del documento transcrito y devuélvela en formato JSON válido.";
        const estructurado = await this.iaService.generarEstructurado({
            prompt: `${instruccion}\n\nContenido extraído del documento:\n${ocr.textoExtraido}`,
            esquemaJson: solicitud.esquemaJson
        });
        return {
            datos: estructurado.datos,
            textoCrudo: estructurado.textoCrudo,
            modelo: ocr.modelo,
            estrategia: this.nombre
        };
    }
    constructor(configService, iaService){
        this.configService = configService;
        this.iaService = iaService;
        this.nombre = _constants.TIPOS_ESTRATEGIA_OCR.MISTRAL;
        this.apiKey = this.configService.get("OCR_MISTRAL_API_KEY", "").trim() || this.configService.get("IA_MISTRAL_API_KEY", "").trim();
        this.modeloPorDefecto = this.configService.get("OCR_MISTRAL_MODELO", _constants.OCR_DEFAULTS.MODELO_MISTRAL_OCR);
        this.urlBase = this.configService.get("OCR_MISTRAL_URL_BASE", _constants.OCR_DEFAULTS.URL_BASE_MISTRAL).replace(/\/+$/, "");
        this.timeoutMs = this.configService.get("OCR_TIMEOUT_MS", _constants.OCR_DEFAULTS.TIMEOUT_MS);
    }
};
EstrategiaOcrMistral = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _config.ConfigService === "undefined" ? Object : _config.ConfigService,
        typeof _ia.IaService === "undefined" ? Object : _ia.IaService
    ])
], EstrategiaOcrMistral);

//# sourceMappingURL=mistral-ocr.strategy.js.map