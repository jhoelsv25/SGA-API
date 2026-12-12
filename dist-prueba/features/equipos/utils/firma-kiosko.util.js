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
    get FORMATO_LLAVE_PUBLICA_KIOSKO () {
        return FORMATO_LLAVE_PUBLICA_KIOSKO;
    },
    get TOLERANCIA_FIRMA_KIOSKO_MS () {
        return TOLERANCIA_FIRMA_KIOSKO_MS;
    },
    get firmaValida () {
        return firmaValida;
    },
    get importarLlavePublica () {
        return importarLlavePublica;
    },
    get textoAFirmar () {
        return textoAFirmar;
    }
});
const _crypto = /*#__PURE__*/ _interop_require_wildcard(require("crypto"));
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
const TOLERANCIA_FIRMA_KIOSKO_MS = 5 * 60 * 1000;
const FORMATO_LLAVE_PUBLICA_KIOSKO = /^B[A-Za-z0-9_-]{86}$/;
function textoAFirmar({ metodo, ruta, fecha, nonce, cuerpo }) {
    const huellaCuerpo = _crypto.createHash("sha256").update(cuerpo).digest("hex");
    return [
        metodo.toUpperCase(),
        ruta,
        fecha,
        nonce,
        huellaCuerpo
    ].join("\n");
}
function importarLlavePublica(llave) {
    if (!FORMATO_LLAVE_PUBLICA_KIOSKO.test(llave)) return null;
    const bytes = Buffer.from(llave, "base64url");
    if (bytes.length !== 65 || bytes[0] !== 4) return null;
    try {
        return _crypto.createPublicKey({
            format: "jwk",
            key: {
                kty: "EC",
                crv: "P-256",
                x: bytes.subarray(1, 33).toString("base64url"),
                y: bytes.subarray(33).toString("base64url")
            }
        });
    } catch  {
        // El punto no pertenece a la curva
        return null;
    }
}
function firmaValida(llave, firma, peticion) {
    const publica = importarLlavePublica(llave);
    if (!publica) return false;
    return _crypto.verify("sha256", Buffer.from(textoAFirmar(peticion)), {
        key: publica,
        dsaEncoding: "ieee-p1363"
    }, Buffer.from(firma, "base64url"));
}

//# sourceMappingURL=firma-kiosko.util.js.map