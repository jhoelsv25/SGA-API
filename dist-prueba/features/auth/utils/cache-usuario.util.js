/** Clave de caché con los datos del usuario que valida cada pedido. Borrarla obliga a revisar la base. */ "use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "claveCacheUsuario", {
    enumerable: true,
    get: function() {
        return claveCacheUsuario;
    }
});
function claveCacheUsuario(usuarioId) {
    return `auth:jwt:${usuarioId}`;
}

//# sourceMappingURL=cache-usuario.util.js.map