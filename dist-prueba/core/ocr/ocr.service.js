"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "OcrService", {
    enumerable: true,
    get: function() {
        return OcrService;
    }
});
const _common = require("@nestjs/common");
const _config = require("@nestjs/config");
const _constants = require("./constants");
const _utils = require("./utils");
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
let OcrService = class OcrService {
    /** Indica si el servicio OCR está habilitado y al menos la estrategia principal o de respaldo está lista. */ estaHabilitado() {
        const bandera = this.configService.get("OCR_HABILITADO", false);
        const habilitado = bandera === true || bandera === "true";
        if (!habilitado) {
            return false;
        }
        const principal = this.estrategiasPorNombre.get(this.estrategiaPorDefecto);
        const respaldo = this.estrategiaRespaldo ? this.estrategiasPorNombre.get(this.estrategiaRespaldo) : undefined;
        return Boolean(principal?.estaConfigurada() || respaldo?.estaConfigurada());
    }
    async extraerTexto(solicitud) {
        this.validarArchivo(solicitud.archivo);
        return this.ejecutarConEstrategia(solicitud, (estrategia)=>estrategia.extraerTexto(solicitud));
    }
    async extraerDatos(solicitud) {
        this.validarArchivo(solicitud.archivo);
        return this.ejecutarConEstrategia(solicitud, (estrategia)=>estrategia.extraerDatos(solicitud));
    }
    async ejecutarConEstrategia(solicitud, operacion) {
        const nombreElegido = solicitud.estrategia ?? this.estrategiaPorDefecto;
        const principal = this.estrategiasPorNombre.get(nombreElegido);
        if (!principal) {
            throw new _common.BadRequestException(`Estrategia OCR no reconocida: "${nombreElegido}".`);
        }
        const respaldo = this.estrategiaRespaldo && this.estrategiaRespaldo !== principal.nombre ? this.estrategiasPorNombre.get(this.estrategiaRespaldo) : undefined;
        this.asegurarHabilitado(principal, respaldo);
        if (!principal.estaConfigurada() && respaldo?.estaConfigurada()) {
            if (!respaldo.soportaMime(solicitud.archivo.mimeType)) {
                throw new _common.BadRequestException(`La estrategia de respaldo "${respaldo.nombre}" no soporta ${solicitud.archivo.mimeType}.`);
            }
            return operacion(respaldo);
        }
        try {
            return await operacion(principal);
        } catch (error) {
            const esFalloExterno = error instanceof _common.BadGatewayException || error instanceof _common.GatewayTimeoutException;
            if (esFalloExterno && respaldo && respaldo.estaConfigurada() && respaldo.soportaMime(solicitud.archivo.mimeType)) {
                this.logger.warn(`Fallo en estrategia OCR "${principal.nombre}", reintentando con respaldo "${respaldo.nombre}": ${error.message}`);
                return operacion(respaldo);
            }
            throw error;
        }
    }
    asegurarHabilitado(principal, respaldo) {
        const bandera = this.configService.get("OCR_HABILITADO", false);
        const habilitado = bandera === true || bandera === "true";
        const hayLista = principal.estaConfigurada() || Boolean(respaldo?.estaConfigurada());
        if (!habilitado || !hayLista) {
            this.logger.warn(`Intento de uso de OCR deshabilitado o sin configurar (estrategia: ${principal.nombre}).`);
            throw new _common.ServiceUnavailableException("El servicio de OCR no está habilitado o configurado en el servidor.");
        }
    }
    validarArchivo(archivo) {
        if (!_constants.MIME_TYPES_OCR_PERMITIDOS.includes(archivo.mimeType)) {
            throw new _common.BadRequestException(`Tipo de archivo no soportado para OCR (${archivo.mimeType}). Permitidos: ${_constants.MIME_TYPES_OCR_PERMITIDOS.join(", ")}.`);
        }
        const buffer = (0, _utils.decodificarBufferOcr)(archivo);
        const bytes = buffer.byteLength;
        if (bytes === 0) {
            throw new _common.BadRequestException("El archivo enviado para OCR está vacío.");
        }
        if (bytes > this.maxBytes) {
            throw new _common.BadRequestException(`El archivo para OCR supera el tamaño máximo permitido de ${Math.round(this.maxBytes / (1024 * 1024))} MB.`);
        }
        if (!(0, _utils.validarMagicBytesOcr)(buffer, archivo.mimeType)) {
            throw new _common.BadRequestException(`El contenido binario del archivo no coincide con el tipo declarado (${archivo.mimeType}).`);
        }
    }
    constructor(estrategias, configService){
        this.configService = configService;
        this.logger = new _common.Logger(OcrService.name);
        this.estrategiasPorNombre = new Map(estrategias.map((estrategia)=>[
                estrategia.nombre,
                estrategia
            ]));
        this.estrategiaPorDefecto = this.configService.get("OCR_ESTRATEGIA", _constants.OCR_DEFAULTS.ESTRATEGIA_PRINCIPAL).trim().toLowerCase();
        const respaldo = this.configService.get("OCR_ESTRATEGIA_RESPALDO", "").trim().toLowerCase();
        this.estrategiaRespaldo = respaldo ? respaldo : undefined;
        this.maxBytes = this.configService.get("OCR_MAX_BYTES", _constants.OCR_DEFAULTS.MAX_BYTES);
    }
};
OcrService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_constants.ESTRATEGIAS_OCR)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        Array,
        typeof _config.ConfigService === "undefined" ? Object : _config.ConfigService
    ])
], OcrService);

//# sourceMappingURL=ocr.service.js.map