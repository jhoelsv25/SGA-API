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
    get estadoDeUsuarioReloj () {
        return estadoDeUsuarioReloj;
    },
    get normalizarUsuariosReloj () {
        return normalizarUsuariosReloj;
    },
    get puntajeDeUsuarioReloj () {
        return puntajeDeUsuarioReloj;
    }
});
const _dto = require("../dto");
const _nombrecoincidenciautil = require("./nombre-coincidencia.util");
const LARGO_CODIGO = 50;
const LARGO_NOMBRE = 100;
function normalizarUsuariosReloj(usuarios) {
    const porCodigo = new Map();
    for (const u of usuarios.slice(0, _dto.MAX_USUARIOS_RELOJ)){
        const codigo = u.codigo.trim().slice(0, LARGO_CODIGO);
        if (codigo === "") continue;
        porCodigo.delete(codigo); // el último pasa al final: así «conserva el último» también en el orden
        porCodigo.set(codigo, {
            codigo,
            nombre: (u.nombre ?? "").trim().slice(0, LARGO_NOMBRE),
            privilegio: u.privilegio ?? 0,
            habilitado: u.habilitado ?? true
        });
    }
    return [
        ...porCodigo.values()
    ];
}
function estadoDeUsuarioReloj(fila, puntaje) {
    if (!fila.enReloj) return "fuera_del_reloj";
    if (!fila.habilitado) return "deshabilitado";
    if (!fila.persona) return "sin_persona";
    if (puntaje !== null && puntaje < _nombrecoincidenciautil.UMBRAL_NO_COINCIDE) return "no_coincide";
    return "coincide";
}
function puntajeDeUsuarioReloj(fila) {
    return fila.persona ? (0, _nombrecoincidenciautil.puntajeCoincidenciaNombre)(fila.nombre, fila.persona.nombreCompleto) : null;
}

//# sourceMappingURL=usuarios-reloj.util.js.map