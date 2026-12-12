/**
 * Formatea una fecha de registro (Date o string) al formato estándar 'YYYY-MM-DD HH:mm:ss'.
 */ "use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "formatRecordTimestamp", {
    enumerable: true,
    get: function() {
        return formatRecordTimestamp;
    }
});
function formatRecordTimestamp(val) {
    if (!val) return "";
    if (val instanceof Date) {
        const year = val.getFullYear();
        const month = String(val.getMonth() + 1).padStart(2, "0");
        const day = String(val.getDate()).padStart(2, "0");
        const hours = String(val.getHours()).padStart(2, "0");
        const minutes = String(val.getMinutes()).padStart(2, "0");
        const seconds = String(val.getSeconds()).padStart(2, "0");
        return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    }
    return val;
}

//# sourceMappingURL=audit-date.util.js.map