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
    get ALLOWED_LOGO_MIME_TYPES () {
        return ALLOWED_LOGO_MIME_TYPES;
    },
    get GESTION_TYPES () {
        return GESTION_TYPES;
    },
    get MAX_LOGO_SIZE_BYTES () {
        return MAX_LOGO_SIZE_BYTES;
    }
});
const GESTION_TYPES = [
    "publica",
    "privada",
    "convenio"
];
const MAX_LOGO_SIZE_BYTES = 1024 * 1024; // 1 MB
const ALLOWED_LOGO_MIME_TYPES = [
    "image/png",
    "image/jpeg",
    "image/jpg"
];

//# sourceMappingURL=institucion.constants.js.map