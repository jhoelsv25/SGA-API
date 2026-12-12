/** Variables con los campos que cada persona puede actualizar de sí misma (separados por comas). */ "use strict";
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
    get CAMPOS_EDITABLES_INICIALES () {
        return CAMPOS_EDITABLES_INICIALES;
    },
    get LARGO_CAMPOS () {
        return LARGO_CAMPOS;
    },
    get MENSAJES_PERFIL () {
        return MENSAJES_PERFIL;
    },
    get VARIABLES_PERFIL () {
        return VARIABLES_PERFIL;
    }
});
const VARIABLES_PERFIL = {
    persona: "perfil.campos_editables_persona",
    docente: "perfil.campos_editables_docente",
    estudiante: "perfil.campos_editables_estudiante",
    apoderado: "perfil.campos_editables_apoderado"
};
const CAMPOS_EDITABLES_INICIALES = {
    persona: "direccion,distrito,telefono,celular,correo",
    docente: "especialidad,tituloProfesional",
    estudiante: "lenguaMaterna,religion,grupoSanguineo,alergias,condicionesMedicas,seguroSalud",
    apoderado: "ocupacion,centroLaboral,telefonoLaboral,gradoInstruccion"
};
const LARGO_CAMPOS = {
    persona: {
        direccion: 255,
        distrito: 100,
        telefono: 20,
        celular: 20,
        correo: 100
    },
    docente: {
        especialidad: 100,
        tituloProfesional: 150
    },
    estudiante: {
        lenguaMaterna: 50,
        religion: 50,
        grupoSanguineo: 5,
        alergias: 255,
        condicionesMedicas: 500,
        seguroSalud: 100
    },
    apoderado: {
        ocupacion: 100,
        centroLaboral: 150,
        telefonoLaboral: 20,
        gradoInstruccion: 20
    }
};
const MENSAJES_PERFIL = {
    SIN_PERSONA: "Su cuenta no está vinculada a una persona.",
    SIN_FICHA: "No tiene ficha de este tipo para actualizar.",
    CAMPO_NO_EDITABLE: (campo)=>`El campo «${campo}» no se puede modificar desde su perfil.`,
    CAMPO_LARGO: (campo, largo)=>`El campo «${campo}» admite hasta ${largo} caracteres.`,
    CORREO_INVALIDO: "Escriba un correo válido.",
    CORREO_DUPLICADO: "Ese correo ya lo usa otra persona.",
    SIMULACION: "No se puede modificar el perfil mientras se simula otro usuario.",
    GUARDADO: "Sus datos se actualizaron."
};

//# sourceMappingURL=mi-perfil.constants.js.map