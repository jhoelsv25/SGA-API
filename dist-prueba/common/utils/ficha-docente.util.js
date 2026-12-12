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
    get CODIGO_SIN_FICHA_DOCENTE () {
        return CODIGO_SIN_FICHA_DOCENTE;
    },
    get MENSAJE_SIN_FICHA_DOCENTE () {
        return MENSAJE_SIN_FICHA_DOCENTE;
    },
    get sinFichaDocente () {
        return sinFichaDocente;
    }
});
const _common = require("@nestjs/common");
const CODIGO_SIN_FICHA_DOCENTE = "SIN_FICHA_DOCENTE";
const MENSAJE_SIN_FICHA_DOCENTE = "Esta opción es para docentes: su cuenta no tiene una ficha de docente.";
function sinFichaDocente() {
    return new _common.ForbiddenException({
        statusCode: 403,
        code: CODIGO_SIN_FICHA_DOCENTE,
        message: MENSAJE_SIN_FICHA_DOCENTE
    });
}

//# sourceMappingURL=ficha-docente.util.js.map