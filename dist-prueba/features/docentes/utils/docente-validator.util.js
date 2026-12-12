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
    get generateCodigoCredencial () {
        return generateCodigoCredencial;
    },
    get generateCredencialPin () {
        return generateCredencialPin;
    },
    get validarFechasDocente () {
        return validarFechasDocente;
    }
});
const _nodecrypto = require("node:crypto");
const _common = require("@nestjs/common");
const _constants = require("../constants");
function validarFechasDocente(fechaIngreso, fechaCese) {
    if (!fechaCese) return;
    const fIngreso = new Date(fechaIngreso);
    const fCese = new Date(fechaCese);
    if (fCese <= fIngreso) {
        throw new _common.BadRequestException(_constants.DOCENTE_MESSAGES.FECHA_CESE_INVALIDA);
    }
}
function generateCredencialPin() {
    // PIN numérico de 4 dígitos para marcación en kiosko
    return (0, _nodecrypto.randomInt)(1000, 10000).toString();
}
function generateCodigoCredencial(numeroDocumento) {
    return `CR-${numeroDocumento.trim()}`;
}

//# sourceMappingURL=docente-validator.util.js.map