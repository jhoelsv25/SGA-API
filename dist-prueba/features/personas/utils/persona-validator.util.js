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
    get validarDatosCriticosModificados () {
        return validarDatosCriticosModificados;
    },
    get validarFechaNacimiento () {
        return validarFechaNacimiento;
    }
});
const _common = require("@nestjs/common");
const _constants = require("../constants");
function validarFechaNacimiento(fechaStr) {
    if (!fechaStr) return;
    const fecha = new Date(fechaStr);
    const hoy = new Date();
    hoy.setHours(23, 59, 59, 999);
    if (fecha > hoy) {
        throw new _common.BadRequestException(_constants.PERSONA_MESSAGES.FECHA_NACIMIENTO_FUTURA);
    }
}
function validarDatosCriticosModificados(params) {
    const { dto, existing, actorRole } = params;
    if (existing.esProvisional) {
        return;
    }
    const intentoModificarCritico = _constants.CAMPOS_CRITICOS.some((campo)=>{
        const valNuevo = dto[campo];
        if (valNuevo === undefined) return false;
        const valActual = existing[campo];
        return valNuevo !== valActual;
    });
    if (intentoModificarCritico) {
        if (actorRole !== "Administrador") {
            throw new _common.ForbiddenException(_constants.PERSONA_MESSAGES.CRITICAL_DATA_UNAUTHORIZED);
        }
        if (!dto.motivo || dto.motivo.trim().length < 5) {
            throw new _common.BadRequestException(_constants.PERSONA_MESSAGES.CRITICAL_DATA_MOTIVO_REQUIRED);
        }
    }
}

//# sourceMappingURL=persona-validator.util.js.map