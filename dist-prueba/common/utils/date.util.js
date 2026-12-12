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
    get diaDelColegioDesdeUtc () {
        return diaDelColegioDesdeUtc;
    },
    get fechaDelColegioDesdeUtc () {
        return fechaDelColegioDesdeUtc;
    },
    get getNowUtc () {
        return getNowUtc;
    },
    get normalizeToUtc () {
        return normalizeToUtc;
    }
});
const _dayjs = /*#__PURE__*/ _interop_require_default(require("dayjs"));
const _customParseFormat = /*#__PURE__*/ _interop_require_default(require("dayjs/plugin/customParseFormat"));
const _timezone = /*#__PURE__*/ _interop_require_default(require("dayjs/plugin/timezone"));
const _utc = /*#__PURE__*/ _interop_require_default(require("dayjs/plugin/utc"));
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
_dayjs.default.extend(_utc.default);
_dayjs.default.extend(_timezone.default);
_dayjs.default.extend(_customParseFormat.default);
// Regex para detectar formato de solo fecha YYYY-MM-DD
const DATE_ONLY_REGEX = /^\d{4}-\d{2}-\d{2}$/;
function normalizeToUtc(value, options) {
    if (!value) {
        return null;
    }
    const appendTime = options?.appendCurrentServerTimeForDateOnly ?? true;
    // 1. Caso: Viene solo fecha "YYYY-MM-DD"
    if (typeof value === "string" && DATE_ONLY_REGEX.test(value.trim())) {
        if (appendTime) {
            const now = _dayjs.default.utc();
            const [year, month, day] = value.trim().split("-").map(Number);
            const combined = now.year(year).month(month - 1).date(day);
            return combined.toDate();
        }
        // Sin hora actual, se fija al inicio del día UTC
        return _dayjs.default.utc(value.trim()).startOf("day").toDate();
    }
    // 2. Caso: Viene string con fecha y hora
    if (typeof value === "string") {
        const trimmed = value.trim();
        // Si ya tiene indicador UTC ('Z' o '+00:00' o '+0000')
        if (trimmed.endsWith("Z") || trimmed.includes("+00:00")) {
            const parsedUtc = _dayjs.default.utc(trimmed);
            return parsedUtc.isValid() ? parsedUtc.toDate() : null;
        }
        // Si viene con otro offset o sin zona horaria, dayjs parsea y convierte a UTC
        const parsed = (0, _dayjs.default)(trimmed).utc();
        return parsed.isValid() ? parsed.toDate() : null;
    }
    // 3. Caso: Viene instancia de Date o timestamp numérico
    if (value instanceof Date || typeof value === "number") {
        const parsed = (0, _dayjs.default)(value).utc();
        return parsed.isValid() ? parsed.toDate() : null;
    }
    return null;
}
function getNowUtc() {
    return _dayjs.default.utc().toDate();
}
function fechaDelColegioDesdeUtc(valor) {
    return _dayjs.default.utc(valor).tz("America/Lima").format("DD/MM/YYYY");
}
function diaDelColegioDesdeUtc(valor) {
    return _dayjs.default.utc(valor).tz("America/Lima").format("YYYY-MM-DD");
}

//# sourceMappingURL=date.util.js.map