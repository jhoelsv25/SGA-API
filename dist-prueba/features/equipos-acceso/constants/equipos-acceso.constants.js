/** Estado de un equipo de acceso (columna `equipos_acceso.estado`): mismo valor que usa SGA-NET. */ "use strict";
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
    get ESTADOS_EQUIPO_ACCESO () {
        return ESTADOS_EQUIPO_ACCESO;
    },
    get ESTADO_EQUIPO_ACCESO () {
        return ESTADO_EQUIPO_ACCESO;
    },
    get NOMBRE_ESTADO_AGENTE () {
        return NOMBRE_ESTADO_AGENTE;
    },
    get PLATAFORMA_AGENTE_BIOMETRICO () {
        return PLATAFORMA_AGENTE_BIOMETRICO;
    }
});
const ESTADO_EQUIPO_ACCESO = {
    PENDIENTE: 1,
    AUTORIZADO: 2,
    RECHAZADO: 3,
    REVOCADO: 4
};
const ESTADOS_EQUIPO_ACCESO = Object.values(ESTADO_EQUIPO_ACCESO);
const PLATAFORMA_AGENTE_BIOMETRICO = 4;
const NOMBRE_ESTADO_AGENTE = {
    [ESTADO_EQUIPO_ACCESO.PENDIENTE]: "pendiente",
    [ESTADO_EQUIPO_ACCESO.AUTORIZADO]: "aprobado",
    [ESTADO_EQUIPO_ACCESO.RECHAZADO]: "rechazado",
    [ESTADO_EQUIPO_ACCESO.REVOCADO]: "revocado"
};

//# sourceMappingURL=equipos-acceso.constants.js.map