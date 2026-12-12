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
    get VARIABLES_CLAVE_MARCADO () {
        return VARIABLES_CLAVE_MARCADO;
    },
    get esCodigoDeMarcado () {
        return esCodigoDeMarcado;
    },
    get generarCodigos () {
        return generarCodigos;
    },
    get generarVerificacion () {
        return generarVerificacion;
    },
    get hashVerificacion () {
        return hashVerificacion;
    },
    get normalizarVerificacion () {
        return normalizarVerificacion;
    }
});
const _nodecrypto = require("node:crypto");
const _utils = require("../../../common/utils");
const VARIABLES_CLAVE_MARCADO = {
    LONGITUD_CODIGO: {
        codigo: "marcacion.longitud_codigo",
        porDefecto: 4,
        minimo: 3,
        maximo: 4
    },
    LONGITUD_VERIFICACION: {
        codigo: "marcacion.longitud_verificacion",
        porDefecto: 1,
        minimo: 1,
        maximo: 2
    },
    PIN_PERSONAL: {
        codigo: "marcacion.pin_personal_habilitado",
        porDefecto: "true"
    }
};
// Sin I, O ni Q: al leerlas en la lista impresa se confunden con 1 y 0.
const LETRAS_DE_VERIFICACION = "ABCDEFGHJKLMNPRSTUVWXYZ";
function esCodigoDeMarcado(texto) {
    return /^\d{3,4}$/.test(texto);
}
function normalizarVerificacion(verificacion) {
    return verificacion.trim().toLocaleUpperCase("es-PE");
}
function hashVerificacion(personaId, verificacion) {
    return (0, _utils.hashSha256)(`${personaId}:${normalizarVerificacion(verificacion)}`);
}
function generarVerificacion(longitud) {
    return Array.from({
        length: longitud
    }, ()=>LETRAS_DE_VERIFICACION[(0, _nodecrypto.randomInt)(LETRAS_DE_VERIFICACION.length)]).join("");
}
function generarCodigos(longitud, cantidad, usados) {
    const libres = [];
    for(let numero = 10 ** (longitud - 1); numero < 10 ** longitud; numero += 1){
        const codigo = String(numero);
        if (!usados.has(codigo)) libres.push(codigo);
    }
    if (libres.length < cantidad) return null;
    return Array.from({
        length: cantidad
    }, ()=>libres.splice((0, _nodecrypto.randomInt)(libres.length), 1)[0]);
}

//# sourceMappingURL=clave-marcado.util.js.map