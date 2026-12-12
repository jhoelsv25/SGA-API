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
    get ROLES_DEL_SISTEMA () {
        return ROLES_DEL_SISTEMA;
    },
    get esRolDelSistema () {
        return esRolDelSistema;
    }
});
const ROLES_DEL_SISTEMA = [
    "Administrador",
    "Director",
    "Subdirector",
    "Soporte TI",
    "Secretaria",
    "Docente",
    "Estudiante",
    "Apoderado"
];
function esRolDelSistema(nombre) {
    return ROLES_DEL_SISTEMA.includes(nombre);
}

//# sourceMappingURL=roles.constants.js.map