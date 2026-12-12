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
    get BLOQUEO_PIN_POR_DEFECTO () {
        return BLOQUEO_PIN_POR_DEFECTO;
    },
    get ESTADO_PIN_BLOQUEADO () {
        return ESTADO_PIN_BLOQUEADO;
    },
    get VARIABLES_BLOQUEO_PIN () {
        return VARIABLES_BLOQUEO_PIN;
    },
    get errorPinBloqueado () {
        return errorPinBloqueado;
    },
    get segundosDeBloqueoSql () {
        return segundosDeBloqueoSql;
    },
    get tiempoRestante () {
        return tiempoRestante;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../../core/database/schema");
const ESTADO_PIN_BLOQUEADO = 423;
const VARIABLES_BLOQUEO_PIN = {
    INTENTOS: "marcacion.intentos_pin_max",
    MINUTOS: "marcacion.minutos_bloqueo_pin"
};
const BLOQUEO_PIN_POR_DEFECTO = {
    intentos: 5,
    minutos: 5
};
const segundosDeBloqueoSql = (0, _drizzleorm.sql)`GREATEST(0, CEIL(EXTRACT(EPOCH FROM (${_schema.credenciales.bloqueadaHasta} - now()))))::int`;
function tiempoRestante(segundos) {
    const minutos = Math.floor(segundos / 60);
    const resto = segundos % 60;
    const partes = [
        ...minutos > 0 ? [
            `${minutos} ${minutos === 1 ? "minuto" : "minutos"}`
        ] : [],
        ...resto > 0 || minutos === 0 ? [
            `${resto} ${resto === 1 ? "segundo" : "segundos"}`
        ] : []
    ];
    return partes.join(" y ");
}
function errorPinBloqueado(segundos) {
    return new _common.HttpException(`Clave bloqueada por varios intentos fallidos. Vuelva a intentar en ${tiempoRestante(segundos)}, o pida a Soporte TI que la restablezca.`, ESTADO_PIN_BLOQUEADO);
}

//# sourceMappingURL=bloqueo-pin.util.js.map