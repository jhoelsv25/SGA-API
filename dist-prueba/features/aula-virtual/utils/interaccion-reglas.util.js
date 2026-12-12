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
    get estaDentroDePlazoEdicion () {
        return estaDentroDePlazoEdicion;
    },
    get validarAnioParaInteraccion () {
        return validarAnioParaInteraccion;
    },
    get validarFormatoAdjuntoInteraccion () {
        return validarFormatoAdjuntoInteraccion;
    },
    get validarMotivoOcultamiento () {
        return validarMotivoOcultamiento;
    },
    get validarTamanoAdjunto () {
        return validarTamanoAdjunto;
    },
    get validarTextoOAdjunto () {
        return validarTextoOAdjunto;
    }
});
const _nodepath = require("node:path");
const _constants = require("../constants");
function validarFormatoAdjuntoInteraccion(nombreArchivo) {
    const ext = (0, _nodepath.extname)(nombreArchivo).toLowerCase();
    if (!_constants.EXTENSIONES_ADJUNTO_INTERACCION.includes(ext)) {
        return {
            valido: false,
            mensaje: _constants.MENSAJES_INTERACCION.FORMATO_ADJUNTO_NO_PERMITIDO
        };
    }
    return {
        valido: true
    };
}
function validarTextoOAdjunto(contenido, tieneAdjunto = false) {
    const tieneTexto = Boolean(contenido && contenido.trim().length > 0);
    if (!tieneTexto && !tieneAdjunto) {
        return {
            valido: false,
            mensaje: _constants.MENSAJES_INTERACCION.PUBLICACION_VACIA
        };
    }
    return {
        valido: true
    };
}
function validarTamanoAdjunto(tamanoBytes, maximoBytes = _constants.TAMANO_MAXIMO_ADJUNTO_INTERACCION_BYTES) {
    if (tamanoBytes > maximoBytes) {
        return {
            valido: false,
            mensaje: _constants.MENSAJES_INTERACCION.ADJUNTO_MUY_PESADO
        };
    }
    return {
        valido: true
    };
}
function estaDentroDePlazoEdicion(creadoEn, ahora = new Date(), minutosMaximos = _constants.MINUTOS_MAXIMO_EDICION_INTERACCION) {
    const fechaCreacion = typeof creadoEn === "string" ? new Date(creadoEn) : creadoEn;
    const diferenciaMs = ahora.getTime() - fechaCreacion.getTime();
    if (diferenciaMs < 0) return true; // en caso de leve desfase de reloj
    const diferenciaMinutos = diferenciaMs / (1000 * 60);
    return diferenciaMinutos <= minutosMaximos;
}
function validarMotivoOcultamiento(motivo) {
    if (!motivo || motivo.trim().length === 0) {
        return {
            valido: false,
            mensaje: _constants.MENSAJES_INTERACCION.MOTIVO_REQUERIDO
        };
    }
    return {
        valido: true
    };
}
function validarAnioParaInteraccion(estadoAnio) {
    if (estadoAnio && estadoAnio.toLowerCase() === "cerrado") {
        return {
            valido: false,
            mensaje: _constants.MENSAJES_INTERACCION.ANIO_CERRADO
        };
    }
    return {
        valido: true
    };
}

//# sourceMappingURL=interaccion-reglas.util.js.map