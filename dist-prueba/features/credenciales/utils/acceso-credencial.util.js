"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "exigirAccesoACredencial", {
    enumerable: true,
    get: function() {
        return exigirAccesoACredencial;
    }
});
const _common = require("@nestjs/common");
const _permisosregistro = require("../../../common/permisos/permisos.registro");
const _constants = require("../constants");
function exigirAccesoACredencial(usuario, personaId) {
    const esPropia = usuario.personaId === personaId;
    const puedeEmitir = (0, _permisosregistro.tienePermiso)("permiso.carnes.imprimir", usuario.role) || (0, _permisosregistro.tienePermiso)("permiso.carnes.reemitir", usuario.role);
    if (!esPropia && !puedeEmitir) {
        throw new _common.ForbiddenException(_constants.CREDENCIAL_MESSAGES.SIN_ACCESO);
    }
}

//# sourceMappingURL=acceso-credencial.util.js.map