"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PLANTILLAS", {
    enumerable: true,
    get: function() {
        return PLANTILLAS;
    }
});
const _importacionconstants = require("./importacion.constants");
const _plantillascamposacademicoconstants = _export_star(require("./plantillas-campos-academico.constants"), exports);
const _plantillascampospersonasconstants = _export_star(require("./plantillas-campos-personas.constants"), exports);
function _export_star(from, to) {
    Object.keys(from).forEach(function(k) {
        if (k !== "default" && !Object.prototype.hasOwnProperty.call(to, k)) {
            Object.defineProperty(to, k, {
                enumerable: true,
                get: function() {
                    return from[k];
                }
            });
        }
    });
    return from;
}
const PLANTILLAS = {
    [_importacionconstants.TIPO_IMPORTACION.PERSONAS]: {
        titulo: "Personas",
        campos: [
            ..._plantillascampospersonasconstants.CAMPOS_PERSONA
        ]
    },
    [_importacionconstants.TIPO_IMPORTACION.ESTUDIANTES]: {
        titulo: "Estudiantes",
        campos: [
            ..._plantillascampospersonasconstants.CAMPOS_ESTUDIANTE,
            ..._plantillascampospersonasconstants.CAMPOS_PERSONA,
            ..._plantillascampospersonasconstants.CAMPOS_ESTUDIANTE_FICHA
        ]
    },
    [_importacionconstants.TIPO_IMPORTACION.DOCENTES]: {
        titulo: "Docentes",
        campos: [
            ..._plantillascampospersonasconstants.CAMPOS_DOCENTE,
            ..._plantillascampospersonasconstants.CAMPOS_PERSONA,
            ..._plantillascampospersonasconstants.CAMPOS_DOCENTE_FICHA
        ]
    },
    [_importacionconstants.TIPO_IMPORTACION.APODERADOS]: {
        titulo: "Apoderados",
        campos: [
            ..._plantillascampospersonasconstants.CAMPOS_APODERADO,
            ..._plantillascampospersonasconstants.CAMPOS_PERSONA
        ]
    },
    [_importacionconstants.TIPO_IMPORTACION.MATRICULAS]: {
        titulo: "Matrículas",
        campos: [
            ..._plantillascamposacademicoconstants.CAMPOS_MATRICULA
        ]
    },
    [_importacionconstants.TIPO_IMPORTACION.CARGA_ACADEMICA]: {
        titulo: "Carga Académica",
        campos: [
            ..._plantillascamposacademicoconstants.CAMPOS_CARGA_ACADEMICA
        ]
    },
    [_importacionconstants.TIPO_IMPORTACION.HORARIOS]: {
        titulo: "Horarios",
        campos: [
            ..._plantillascamposacademicoconstants.CAMPOS_HORARIO
        ]
    }
};

//# sourceMappingURL=plantillas.constants.js.map