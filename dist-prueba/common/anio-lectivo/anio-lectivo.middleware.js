"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "asignarAnioLectivo", {
    enumerable: true,
    get: function() {
        return asignarAnioLectivo;
    }
});
const _common = require("@nestjs/common");
const _classvalidator = require("class-validator");
const _aniolectivoconstants = require("./anio-lectivo.constants");
function asignarAnioLectivo(cls, req) {
    const raw = req.headers[_aniolectivoconstants.HEADER_ANIO_ACADEMICO];
    const value = Array.isArray(raw) ? raw[0] : raw;
    if (!value) return;
    if (!(0, _classvalidator.isUUID)(value)) {
        throw new _common.BadRequestException("El año lectivo indicado no es válido.");
    }
    cls.set(_aniolectivoconstants.CLS_ANIO_ACADEMICO_ID, value);
}

//# sourceMappingURL=anio-lectivo.middleware.js.map