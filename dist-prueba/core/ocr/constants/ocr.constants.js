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
    get ESTRATEGIAS_OCR () {
        return ESTRATEGIAS_OCR;
    },
    get MIME_TYPES_OCR_PERMITIDOS () {
        return MIME_TYPES_OCR_PERMITIDOS;
    },
    get OCR_DEFAULTS () {
        return OCR_DEFAULTS;
    },
    get TIPOS_ESTRATEGIA_OCR () {
        return TIPOS_ESTRATEGIA_OCR;
    }
});
const ESTRATEGIAS_OCR = Symbol("ESTRATEGIAS_OCR");
const TIPOS_ESTRATEGIA_OCR = {
    MISTRAL: "mistral",
    GLM: "glm"
};
const MIME_TYPES_OCR_PERMITIDOS = [
    "image/jpeg",
    "image/png",
    "image/webp",
    "application/pdf"
];
const OCR_DEFAULTS = {
    ESTRATEGIA_PRINCIPAL: TIPOS_ESTRATEGIA_OCR.MISTRAL,
    MODELO_MISTRAL_OCR: "mistral-ocr-latest",
    URL_BASE_MISTRAL: "https://api.mistral.ai/v1",
    MODELO_GLM_OCR: "glm-4v-plus",
    URL_BASE_GLM: "https://open.bigmodel.cn/api/paas/v4",
    TIMEOUT_MS: 30_000,
    MAX_BYTES: 10 * 1024 * 1024
};

//# sourceMappingURL=ocr.constants.js.map