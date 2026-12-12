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
    get ESTADOS_SOLICITUD_ACCESO () {
        return ESTADOS_SOLICITUD_ACCESO;
    },
    get ETIQUETA_TIPO_SOLICITUD_ACCESO () {
        return ETIQUETA_TIPO_SOLICITUD_ACCESO;
    },
    get ROLES_APROBADORES_ACCESO () {
        return ROLES_APROBADORES_ACCESO;
    },
    get TIPOS_SOLICITUD_ACCESO () {
        return TIPOS_SOLICITUD_ACCESO;
    }
});
const TIPOS_SOLICITUD_ACCESO = [
    "restablecer_contrasena",
    "desbloqueo_pin",
    "nuevo_carne",
    "codigo_biometrico"
];
const ESTADOS_SOLICITUD_ACCESO = [
    "pendiente",
    "atendida",
    "rechazada"
];
const ROLES_APROBADORES_ACCESO = [
    "Administrador",
    "Soporte TI"
];
const ETIQUETA_TIPO_SOLICITUD_ACCESO = {
    restablecer_contrasena: "Restablecer contraseña",
    desbloqueo_pin: "Desbloqueo de PIN",
    nuevo_carne: "Reemisión de carné",
    codigo_biometrico: "Código biométrico"
};

//# sourceMappingURL=solicitudes-acceso.constants.js.map