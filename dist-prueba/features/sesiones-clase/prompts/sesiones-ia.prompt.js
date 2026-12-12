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
    get INSTRUCCION_SISTEMA_SUGERIR_TEMA () {
        return INSTRUCCION_SISTEMA_SUGERIR_TEMA;
    },
    get INSTRUCCION_SISTEMA_UNIDAD_AULA_VIRTUAL () {
        return INSTRUCCION_SISTEMA_UNIDAD_AULA_VIRTUAL;
    },
    get construirPromptSugerirTema () {
        return construirPromptSugerirTema;
    },
    get construirPromptUnidadAulaVirtual () {
        return construirPromptUnidadAulaVirtual;
    }
});
const INSTRUCCION_SISTEMA_UNIDAD_AULA_VIRTUAL = "Eres asistente pedagógico escolar. Devuelve JSON con 'titulo' (máx 120 caracteres) y 'descripcion' breve (máx 300 caracteres, con propósito de aprendizaje).";
function construirPromptUnidadAulaVirtual(params) {
    return `Curso: ${params.cursoNombre} (${params.seccionNombre}). Tema dictado: ${params.tema}.`;
}
const INSTRUCCION_SISTEMA_SUGERIR_TEMA = "Eres asistente pedagógico escolar. Devuelve JSON con 'sugerencias': arreglo de exactamente 3 títulos claros y concisos de sesión de clase (máximo 100 caracteres cada uno, en español).";
function construirPromptSugerirTema(params) {
    const contextoRecientes = params.temasRecientes.length > 0 ? `Últimos temas dictados en este curso: ${params.temasRecientes.join(" | ")}.` : "No hay temas previos registrados.";
    const contextoBorrador = params.borrador ? `Borrador del docente: "${params.borrador}".` : "El docente no ingresó borrador; sugiere temas de continuación coherentes.";
    return `Curso: ${params.cursoNombre} (${params.seccionNombre}). ${contextoRecientes} ${contextoBorrador}`;
}

//# sourceMappingURL=sesiones-ia.prompt.js.map