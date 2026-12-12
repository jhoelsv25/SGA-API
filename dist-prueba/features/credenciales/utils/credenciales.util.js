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
    get generarCodigoCredencial () {
        return generarCodigoCredencial;
    },
    get generarPinConHash () {
        return generarPinConHash;
    },
    get generarPinCredencial () {
        return generarPinCredencial;
    }
});
const _nodecrypto = require("node:crypto");
const _utils = require("../../../common/utils");
function generarPinCredencial() {
    return (0, _nodecrypto.randomInt)(1000, 10000).toString();
}
function generarCodigoCredencial(numeroDocumento, conSufijoAleatorio = false) {
    const doc = numeroDocumento.trim();
    if (!conSufijoAleatorio) {
        return `CR-${doc}`;
    }
    const sufijoAleatorio = (0, _nodecrypto.randomInt)(100, 1000).toString();
    return `CR-${doc}-${sufijoAleatorio}`;
}
function generarPinConHash() {
    const pinPlano = generarPinCredencial();
    const pinHash = (0, _utils.hashSha256)(pinPlano);
    return {
        pinPlano,
        pinHash
    };
}

//# sourceMappingURL=credenciales.util.js.map