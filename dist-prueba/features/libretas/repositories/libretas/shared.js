"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "nombrePersona", {
    enumerable: true,
    get: function() {
        return nombrePersona;
    }
});
function nombrePersona(nombres, paterno, materno) {
    return [
        nombres,
        paterno,
        materno
    ].filter(Boolean).join(" ");
}

//# sourceMappingURL=shared.js.map