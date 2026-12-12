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
    get MODULO_PERMISOS () {
        return MODULO_PERMISOS;
    },
    get PREFIJO_PERMISO () {
        return PREFIJO_PERMISO;
    },
    get guardarConfigurados () {
        return guardarConfigurados;
    },
    get rolesDe () {
        return rolesDe;
    },
    get separarRoles () {
        return separarRoles;
    },
    get tienePermiso () {
        return tienePermiso;
    }
});
const _permisoscatalogo = require("./permisos.catalogo");
const PREFIJO_PERMISO = "permiso.";
const MODULO_PERMISOS = "permisos";
/** Lo configurado en las variables del sistema; lo mantiene `PermisosService`. */ let configurados = new Map();
const separarRoles = (valor)=>valor.split(",").map((rol)=>rol.trim()).filter(Boolean);
function guardarConfigurados(valores) {
    configurados = new Map([
        ...valores
    ].map(([codigo, valor])=>[
            codigo,
            separarRoles(valor)
        ]));
}
function rolesDe(codigo) {
    return configurados.get(codigo) ?? _permisoscatalogo.CATALOGO_PERMISOS[codigo].roles;
}
function tienePermiso(codigo, rol) {
    const buscado = rol?.toLowerCase();
    return rolesDe(codigo).some((x)=>x.toLowerCase() === buscado);
}

//# sourceMappingURL=permisos.registro.js.map