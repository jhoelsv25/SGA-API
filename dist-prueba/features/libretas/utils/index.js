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
    get LibretaArchivoStore () {
        return _libretaarchivostore.LibretaArchivoStore;
    },
    get clasificarArchivo () {
        return _asignarlibretautil.clasificarArchivo;
    },
    get clasificarPorDatosOcr () {
        return _asignarlibretautil.clasificarPorDatosOcr;
    },
    get estaATiempo () {
        return _asignarlibretautil.estaATiempo;
    },
    get fechaEnLima () {
        return _asignarlibretautil.fechaEnLima;
    },
    get formatearFechaLimite () {
        return _asignarlibretautil.formatearFechaLimite;
    },
    get resumirClasificacion () {
        return _asignarlibretautil.resumirClasificacion;
    },
    get tokensDeNombre () {
        return _asignarlibretautil.tokensDeNombre;
    }
});
const _asignarlibretautil = require("./asignar-libreta.util");
const _libretaarchivostore = require("./libreta-archivo.store");

//# sourceMappingURL=index.js.map