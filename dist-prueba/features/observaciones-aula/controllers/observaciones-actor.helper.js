"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "actorDe", {
    enumerable: true,
    get: function() {
        return actorDe;
    }
});
function actorDe(usuario) {
    return {
        id: usuario.id,
        roleId: usuario.roleId,
        role: usuario.role,
        personaId: usuario.personaId
    };
}

//# sourceMappingURL=observaciones-actor.helper.js.map