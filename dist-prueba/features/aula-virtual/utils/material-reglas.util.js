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
    get conZonaDelColegio () {
        return conZonaDelColegio;
    },
    get diaIsoDe () {
        return diaIsoDe;
    },
    get esEnlaceValido () {
        return esEnlaceValido;
    },
    get estaEnVentana () {
        return estaEnVentana;
    },
    get estadoPlazo () {
        return estadoPlazo;
    },
    get fechaMinimaFueraDeVentana () {
        return fechaMinimaFueraDeVentana;
    },
    get finVentanaPlanificacion () {
        return finVentanaPlanificacion;
    },
    get formatearFecha () {
        return formatearFecha;
    },
    get formatoPermitido () {
        return formatoPermitido;
    },
    get porcentajeATiempo () {
        return porcentajeATiempo;
    },
    get sumarDias () {
        return sumarDias;
    }
});
const _path = /*#__PURE__*/ _interop_require_wildcard(require("path"));
const _constants = require("../constants");
function _getRequireWildcardCache(nodeInterop) {
    if (typeof WeakMap !== "function") return null;
    var cacheBabelInterop = new WeakMap();
    var cacheNodeInterop = new WeakMap();
    return (_getRequireWildcardCache = function(nodeInterop) {
        return nodeInterop ? cacheNodeInterop : cacheBabelInterop;
    })(nodeInterop);
}
function _interop_require_wildcard(obj, nodeInterop) {
    if (!nodeInterop && obj && obj.__esModule) return obj;
    if (obj === null || typeof obj !== "object" && typeof obj !== "function") return {
        default: obj
    };
    var cache = _getRequireWildcardCache(nodeInterop);
    if (cache && cache.has(obj)) return cache.get(obj);
    var newObj = {
        __proto__: null
    };
    var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for(var key in obj){
        if (key !== "default" && Object.prototype.hasOwnProperty.call(obj, key)) {
            var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;
            if (desc && (desc.get || desc.set)) Object.defineProperty(newObj, key, desc);
            else newObj[key] = obj[key];
        }
    }
    newObj.default = obj;
    if (cache) cache.set(obj, newObj);
    return newObj;
}
const REGEX_ENLACE = /^https?:\/\/\S+$/i;
function aUtc(fecha) {
    const [a, m, d] = fecha.split("-").map(Number);
    return new Date(Date.UTC(a, m - 1, d));
}
function sumarDias(fecha, dias) {
    const d = aUtc(fecha);
    d.setUTCDate(d.getUTCDate() + dias);
    return d.toISOString().slice(0, 10);
}
function diaIsoDe(fecha) {
    const dia = aUtc(fecha).getUTCDay();
    return dia === 0 ? 7 : dia;
}
function formatearFecha(fecha) {
    const [a, m, d] = fecha.slice(0, 10).split("-");
    return `${d}/${m}/${a}`;
}
function finVentanaPlanificacion(inicioBimestre, diasPlanificacion) {
    return sumarDias(inicioBimestre, diasPlanificacion - 1);
}
function estaEnVentana(hoy, inicioBimestre, diasPlanificacion) {
    return hoy <= finVentanaPlanificacion(inicioBimestre, diasPlanificacion);
}
function fechaMinimaFueraDeVentana(hoy, diasPlanificacion) {
    return sumarDias(hoy, diasPlanificacion);
}
function estadoPlazo(fechaProgramada, primeraPublicacion, hoy) {
    if (primeraPublicacion) {
        return primeraPublicacion.slice(0, 10) <= fechaProgramada ? "a_tiempo" : "fuera_de_plazo";
    }
    return hoy > fechaProgramada ? "no_publicado" : "pendiente";
}
function esEnlaceValido(url) {
    return REGEX_ENLACE.test(url.trim());
}
function formatoPermitido(tipo, nombreArchivo) {
    if (tipo === "enlace") return false;
    const extension = _path.extname(nombreArchivo).toLowerCase();
    return _constants.EXTENSIONES_POR_TIPO[tipo].includes(extension);
}
function porcentajeATiempo(aTiempo, planificados) {
    if (planificados === 0) return 0;
    return Math.round(aTiempo / planificados * 1000) / 10;
}
function conZonaDelColegio(fechaHora) {
    if (!fechaHora) return null;
    if (/(Z|[+-]\d{2}(:?\d{2})?)$/.test(fechaHora)) return fechaHora;
    return `${fechaHora.replace(" ", "T")}-05:00`;
}

//# sourceMappingURL=material-reglas.util.js.map