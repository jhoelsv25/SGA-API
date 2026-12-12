/**
 * Política de acceso (RF-001 V2, P-10). Los valores se leen de variables_sistema
 * (RF-004 HU4); los valores por defecto se usan si la variable no existe o no es un número.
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
    get DEFAULT_INTENTOS_BLOQUEO () {
        return DEFAULT_INTENTOS_BLOQUEO;
    },
    get DEFAULT_LONGITUD_CONTRASENA () {
        return DEFAULT_LONGITUD_CONTRASENA;
    },
    get PASSWORD_LETRAS_Y_NUMEROS () {
        return PASSWORD_LETRAS_Y_NUMEROS;
    },
    get VAR_INTENTOS_BLOQUEO () {
        return VAR_INTENTOS_BLOQUEO;
    },
    get VAR_LONGITUD_CONTRASENA () {
        return VAR_LONGITUD_CONTRASENA;
    }
});
const VAR_INTENTOS_BLOQUEO = "seguridad.intentos_fallidos_bloqueo";
const VAR_LONGITUD_CONTRASENA = "seguridad.longitud_minima_contrasena";
const DEFAULT_INTENTOS_BLOQUEO = 5;
const DEFAULT_LONGITUD_CONTRASENA = 8;
const PASSWORD_LETRAS_Y_NUMEROS = /^(?=.*[A-Za-z])(?=.*\d).+$/;

//# sourceMappingURL=auth.constants.js.map