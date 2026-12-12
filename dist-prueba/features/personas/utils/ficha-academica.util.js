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
    get ESTADOS_FICHA_VIGENTE () {
        return ESTADOS_FICHA_VIGENTE;
    },
    get FICHA_ACADEMICA_CODES () {
        return FICHA_ACADEMICA_CODES;
    },
    get FICHA_MESSAGES () {
        return FICHA_MESSAGES;
    },
    get conflictoConDependencias () {
        return conflictoConDependencias;
    },
    get conflictoFichaVigente () {
        return conflictoFichaVigente;
    },
    get esFichaVigente () {
        return esFichaVigente;
    }
});
const _common = require("@nestjs/common");
const FICHA_ACADEMICA_CODES = {
    ACTIVA: "FICHA_ACADEMICA_ACTIVA",
    CON_DEPENDENCIAS: "FICHA_CON_DEPENDENCIAS"
};
const ESTADOS_FICHA_VIGENTE = {
    docente: [
        "activo",
        "licencia"
    ],
    estudiante: [
        "activo"
    ]
};
const FICHA_MESSAGES = {
    DOCENTE_CON_CARGA: "No se puede dar de baja: el docente tiene cursos asignados en el año académico vigente. Reasígnelos primero.",
    ESTUDIANTE_CON_MATRICULA: "No se puede dar de baja: el estudiante tiene una matrícula activa. Retírelo o trasládelo primero desde Matrícula.",
    DOCENTE_NO_CESADO: "Solo se puede reactivar un docente cesado.",
    ESTUDIANTE_NO_DE_BAJA: "Solo se puede reactivar un estudiante retirado o trasladado.",
    ESTUDIANTE_EGRESADO: "Un estudiante egresado no puede reactivarse.",
    DOCENTE_REACTIVADO: "Docente reactivado. Si perdió su credencial de marcación o su cargo, vuelva a emitirlos.",
    ESTUDIANTE_REACTIVADO: "Estudiante reactivado.",
    ESTUDIANTE_DE_BAJA: "Estudiante dado de baja correctamente."
};
function esFichaVigente(tipo, estado) {
    return ESTADOS_FICHA_VIGENTE[tipo].includes(estado);
}
function conflictoFichaVigente(destino, ficha) {
    const actual = ficha.tipo === "docente" ? "docente" : "estudiante";
    return new _common.ConflictException({
        statusCode: 409,
        code: FICHA_ACADEMICA_CODES.ACTIVA,
        message: `Esta persona tiene una ficha de ${actual} activa. Para registrarla como ${destino} primero debe darse de baja esa ficha.`,
        fichaActiva: ficha,
        destino
    });
}
function conflictoConDependencias(message) {
    return new _common.ConflictException({
        statusCode: 409,
        code: FICHA_ACADEMICA_CODES.CON_DEPENDENCIAS,
        message
    });
}

//# sourceMappingURL=ficha-academica.util.js.map