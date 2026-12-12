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
    get validarDiscapacidadEstudiante () {
        return validarDiscapacidadEstudiante;
    },
    get validarFechaNacimiento () {
        return validarFechaNacimiento;
    }
});
const _nodecrypto = require("node:crypto");
const _common = require("@nestjs/common");
const _constants = require("../constants");
function validarDiscapacidadEstudiante(tieneDiscapacidad, detalleDiscapacidad) {
    if (!tieneDiscapacidad && detalleDiscapacidad && detalleDiscapacidad.trim().length > 0) {
        throw new _common.BadRequestException(_constants.ESTUDIANTE_MESSAGES.DISCAPACIDAD_DETALLE_INVALIDO);
    }
}
function validarFechaNacimiento(fechaNacimiento) {
    if (!fechaNacimiento) return;
    const fecha = new Date(fechaNacimiento);
    const hoy = new Date();
    if (fecha > hoy) {
        throw new _common.BadRequestException(_constants.ESTUDIANTE_MESSAGES.FECHA_NACIMIENTO_FUTURA);
    }
}
function generateCredencialPin() {
    // PIN numérico de 4 dígitos para marcación en kiosko escolar
    return (0, _nodecrypto.randomInt)(1000, 10000).toString();
}
function generateCodigoCredencial(codigoSiagie) {
    return `CR-${codigoSiagie.trim()}`;
}

//# sourceMappingURL=estudiante-validator.util.js.map