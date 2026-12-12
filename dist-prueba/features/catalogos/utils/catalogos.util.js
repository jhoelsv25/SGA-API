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
    get codigoDesdeNombre () {
        return codigoDesdeNombre;
    },
    get estaDisponible () {
        return estaDisponible;
    },
    get nombreComparable () {
        return nombreComparable;
    }
});
const _constants = require("../constants");
function estaDisponible(valor, hoy) {
    return valor.activo && (!valor.vigenteDesde || valor.vigenteDesde <= hoy) && (!valor.vigenteHasta || hoy <= valor.vigenteHasta);
}
function nombreComparable(nombre) {
    return nombre.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().replace(/\s+/g, " ").trim();
}
function codigoDesdeNombre(nombre, usados) {
    const base = nombreComparable(nombre).replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, _constants.LARGO_CODIGO).replace(/_+$/, "") || "valor";
    const ocupados = new Set(usados.map((c)=>c.toLowerCase()));
    let codigo = base;
    for(let n = 2; ocupados.has(codigo); n++){
        const sufijo = `_${n}`;
        codigo = `${base.slice(0, _constants.LARGO_CODIGO - sufijo.length)}${sufijo}`;
    }
    return codigo;
}

//# sourceMappingURL=catalogos.util.js.map