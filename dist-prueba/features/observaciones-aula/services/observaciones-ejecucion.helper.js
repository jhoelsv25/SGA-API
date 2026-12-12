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
    get conVencimiento () {
        return conVencimiento;
    },
    get exigirCorrector () {
        return exigirCorrector;
    },
    get exigirDesempeno () {
        return exigirDesempeno;
    },
    get exigirEstado () {
        return exigirEstado;
    },
    get exigirNoEvaluado () {
        return exigirNoEvaluado;
    }
});
const _common = require("@nestjs/common");
const _constants = require("../constants");
function exigirDesempeno(desempeno) {
    if (!Number.isInteger(desempeno) || desempeno < 1 || desempeno > _constants.CANTIDAD_DESEMPENOS) {
        throw new _common.BadRequestException(_constants.MENSAJES_OBSERVACION.DESEMPENO_INVALIDO);
    }
}
function exigirNoEvaluado(actor, obs) {
    if (actor.personaId === obs.docentePersonaId) {
        throw new _common.ForbiddenException(_constants.MENSAJES_OBSERVACION.NO_TIENE_PERMISO);
    }
}
function exigirCorrector(actor, obs) {
    exigirNoEvaluado(actor, obs);
    if (!_constants.ROLES_CORRIGEN.includes(actor.role)) {
        throw new _common.ForbiddenException(_constants.MENSAJES_OBSERVACION.SOLO_DIRECTOR);
    }
}
function exigirEstado(obs, estado, mensaje) {
    if (obs.estado !== estado) throw new _common.BadRequestException(mensaje);
}
function conVencimiento(c, hoy) {
    return {
        ...c,
        vencido: c.estado === "pendiente" && c.fechaRevision < hoy
    };
}

//# sourceMappingURL=observaciones-ejecucion.helper.js.map