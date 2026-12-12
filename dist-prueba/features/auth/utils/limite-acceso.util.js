/**
 * El colegio puede salir a internet por una sola IP: el límite de acceso se cuenta por IP y usuario, para que los
 * intentos de una persona no bloqueen a las demás. Se ejecuta antes de validar el cuerpo, por eso no confía en él.
 */ "use strict";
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
    get LIMITE_ACCESO () {
        return LIMITE_ACCESO;
    },
    get rastreadorDeAcceso () {
        return rastreadorDeAcceso;
    }
});
function rastreadorDeAcceso(req) {
    const ip = typeof req.ip === "string" && req.ip ? req.ip : "unknown-ip";
    const cuerpo = req.body;
    const usuario = typeof cuerpo?.username === "string" ? cuerpo.username.trim().toLowerCase().slice(0, 50) : "";
    return `${ip}|${usuario}`;
}
const LIMITE_ACCESO = {
    long: {
        limit: 5,
        ttl: 60000,
        getTracker: rastreadorDeAcceso
    }
};

//# sourceMappingURL=limite-acceso.util.js.map