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
    get ESTADO_SOLICITUD_KIOSKO () {
        return ESTADO_SOLICITUD_KIOSKO;
    },
    get MAX_SOLICITUDES_KIOSKO_PENDIENTES () {
        return MAX_SOLICITUDES_KIOSKO_PENDIENTES;
    }
});
const ESTADO_SOLICITUD_KIOSKO = {
    PENDIENTE: 1,
    APROBADA: 2,
    RECHAZADA: 3,
    REVOCADA: 4
};
const MAX_SOLICITUDES_KIOSKO_PENDIENTES = 20;

//# sourceMappingURL=solicitudes-kiosko.constants.js.map