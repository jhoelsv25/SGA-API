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
    get MAX_TOLERANCIA_MIN () {
        return MAX_TOLERANCIA_MIN;
    },
    get MIN_TOLERANCIA_MIN () {
        return MIN_TOLERANCIA_MIN;
    },
    get PERSONA_TYPES_TURNO () {
        return PERSONA_TYPES_TURNO;
    }
});
const PERSONA_TYPES_TURNO = [
    "estudiantes",
    "docentes",
    "administrativos"
];
const MIN_TOLERANCIA_MIN = 0;
const MAX_TOLERANCIA_MIN = 60;

//# sourceMappingURL=turnos.constants.js.map