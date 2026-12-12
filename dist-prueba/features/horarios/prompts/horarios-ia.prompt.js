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
    get INSTRUCCION_SISTEMA_PROPONER_HORARIO () {
        return INSTRUCCION_SISTEMA_PROPONER_HORARIO;
    },
    get construirPromptProponerHorario () {
        return construirPromptProponerHorario;
    }
});
const INSTRUCCION_SISTEMA_PROPONER_HORARIO = "Eres planificador de horarios escolares. Distribuye los cursos en los slots disponibles respetando la cantidad exacta de bloques por curso, evitando cruces con los horarios ocupados de cada docente y repartiendo cada curso en distintos días de la semana. Devuelve JSON con { asignaciones: [{ diaSemana, horaInicio, cursoSeccionId }] }.";
function construirPromptProponerHorario(params) {
    return JSON.stringify({
        slotsDisponibles: params.slotsDisponibles,
        cursos: params.cursos,
        docentesOcupados: params.docentesOcupados,
        preferencias: params.preferencias?.trim() || "Distribución pedagógica equilibrada."
    });
}

//# sourceMappingURL=horarios-ia.prompt.js.map