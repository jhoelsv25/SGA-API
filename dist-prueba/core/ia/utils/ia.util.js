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
    get crearExcepcionAmigableIa () {
        return crearExcepcionAmigableIa;
    },
    get obtenerConfigIa () {
        return obtenerConfigIa;
    }
});
const _common = require("@nestjs/common");
function obtenerConfigIa(configService, claveEspecifica, claveGeneral, valorPorDefecto = "") {
    const especifica = configService.get(claveEspecifica, "").trim();
    if (especifica.length > 0) {
        return especifica;
    }
    const general = configService.get(claveGeneral, "").trim();
    return general.length > 0 ? general : valorPorDefecto;
}
function crearExcepcionAmigableIa(detalleTecnico, statusHttp) {
    const texto = detalleTecnico.toLowerCase();
    if (statusHttp === 408 || statusHttp === 504 || texto.includes("timeout") || texto.includes("timed out") || texto.includes("aborted")) {
        return new _common.GatewayTimeoutException("El asistente de IA tardó demasiado en responder. Intente nuevamente.");
    }
    if (statusHttp === 429 || texto.includes("quota") || texto.includes("rate limit") || texto.includes("resource_exhausted") || texto.includes("too many requests")) {
        return new _common.BadGatewayException("El asistente de IA alcanzó el límite temporal de consultas. Intente nuevamente en unos minutos.");
    }
    if (statusHttp === 401 || statusHttp === 403 || texto.includes("api key") || texto.includes("credit card") || texto.includes("billing") || texto.includes("unauthorized") || texto.includes("permission")) {
        return new _common.BadGatewayException("El asistente de IA no está disponible temporalmente. Comuníquese con el área de TI.");
    }
    if (statusHttp === 404 || texto.includes("no longer available") || texto.includes("not found") || texto.includes("unsupported model")) {
        return new _common.BadGatewayException("El asistente de IA requiere una actualización de configuración. Comuníquese con el área de TI.");
    }
    return new _common.BadGatewayException("No se pudo generar la respuesta con IA en este momento. Intente nuevamente en unos segundos.");
}

//# sourceMappingURL=ia.util.js.map