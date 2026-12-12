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
    get calcularNotaDeIntentos () {
        return calcularNotaDeIntentos;
    },
    get calcularNotaFinalPonderada () {
        return calcularNotaFinalPonderada;
    },
    get convertirNotaALiteral () {
        return convertirNotaALiteral;
    },
    get evaluarIntentoPreguntas () {
        return evaluarIntentoPreguntas;
    },
    get ocultarCalificacionPorPregunta () {
        return ocultarCalificacionPorPregunta;
    },
    get puedeVerRespuestasCorrectas () {
        return puedeVerRespuestasCorrectas;
    },
    get puedenRevelarseRespuestas () {
        return puedenRevelarseRespuestas;
    },
    get validarExtensionArchivo () {
        return validarExtensionArchivo;
    },
    get validarPublicacionTarea () {
        return validarPublicacionTarea;
    }
});
const _path = /*#__PURE__*/ _interop_require_wildcard(require("path"));
const _instanteutcutil = require("../../../common/utils/instante-utc.util");
const _constants = require("../constants");
function _getRequireWildcardCache(nodeInterop) {
    if (typeof WeakMap !== "function") return null;
    var cacheBabelInterop = new WeakMap();
    var cacheNodeInterop = new WeakMap();
    return (_getRequireWildcardCache = function(nodeInterop) {
        return nodeInterop ? cacheNodeInterop : cacheBabelInterop;
    })(nodeInterop);
}
function _interop_require_wildcard(obj, nodeInterop) {
    if (!nodeInterop && obj && obj.__esModule) return obj;
    if (obj === null || typeof obj !== "object" && typeof obj !== "function") return {
        default: obj
    };
    var cache = _getRequireWildcardCache(nodeInterop);
    if (cache && cache.has(obj)) return cache.get(obj);
    var newObj = {
        __proto__: null
    };
    var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for(var key in obj){
        if (key !== "default" && Object.prototype.hasOwnProperty.call(obj, key)) {
            var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;
            if (desc && (desc.get || desc.set)) Object.defineProperty(newObj, key, desc);
            else newObj[key] = obj[key];
        }
    }
    newObj.default = obj;
    if (cache) cache.set(obj, newObj);
    return newObj;
}
function validarPublicacionTarea(tarea, ahoraIso = new Date().toISOString()) {
    if (!(0, _instanteutcutil.esPosterior)(tarea.fechaLimite, ahoraIso)) {
        return {
            valida: false,
            error: _constants.MENSAJES_TAREA.FECHA_LIMITE_INVALIDA
        };
    }
    if (tarea.tipo === "cuestionario" || tarea.tipo === "examen") {
        const preguntas = tarea.preguntas || [];
        if (preguntas.length === 0) {
            return {
                valida: false,
                error: _constants.MENSAJES_TAREA.CUESTIONARIO_SIN_PREGUNTAS
            };
        }
        for (const p of preguntas){
            if (p.tipo === "opcion_unica" || p.tipo === "opcion_multiple") {
                const opciones = p.opciones || [];
                const tieneCorrecta = opciones.some((o)=>o.esCorrecta);
                if (!tieneCorrecta) {
                    return {
                        valida: false,
                        error: _constants.MENSAJES_TAREA.PREGUNTA_SIN_CORRECTA
                    };
                }
            }
        }
    }
    return {
        valida: true
    };
}
function validarExtensionArchivo(nombreArchivo, formatosPermitidos) {
    if (!formatosPermitidos) return true;
    const listaFormatos = Array.isArray(formatosPermitidos) ? formatosPermitidos : formatosPermitidos.split(",").map((s)=>s.trim().toLowerCase());
    if (listaFormatos.length === 0 || listaFormatos.length === 1 && listaFormatos[0] === "") {
        return true;
    }
    const ext = _path.extname(nombreArchivo).toLowerCase().replace(/^\./, "");
    if (!ext) return false;
    const imagenes = [
        "jpg",
        "jpeg",
        "png",
        "webp",
        "gif"
    ];
    const documentos = [
        "pdf",
        "doc",
        "docx",
        "txt"
    ];
    return listaFormatos.some((f)=>{
        const limpio = f.replace(/^\./, "");
        if (limpio === "imagen") return imagenes.includes(ext);
        if (limpio === "documento") return documentos.includes(ext);
        return limpio === ext;
    });
}
function evaluarIntentoPreguntas(preguntas, respuestas) {
    let puntajePosible = 0;
    let puntajeObtenido = 0;
    let todasCerradas = true;
    const respuestasDetalle = {};
    for (const p of preguntas){
        const ptsPregunta = Number(p.puntaje) || 1;
        puntajePosible += ptsPregunta;
        const resp = respuestas[p.id];
        if (p.tipo === "respuesta_corta") {
            todasCerradas = false;
            respuestasDetalle[p.id] = {
                respuesta: resp ?? "",
                puntajeObtenido: 0,
                calificada: false
            };
            continue;
        }
        const opciones = p.opciones || [];
        const idsCorrectas = opciones.filter((o)=>o.esCorrecta).map((o)=>o.id || o.texto);
        if (p.tipo === "opcion_unica") {
            const respVal = typeof resp === "string" ? resp : resp?.[0] ?? "";
            const esCorrecta = idsCorrectas.includes(respVal);
            const pts = esCorrecta ? ptsPregunta : 0;
            puntajeObtenido += pts;
            respuestasDetalle[p.id] = {
                respuesta: respVal,
                puntajeObtenido: pts,
                calificada: true,
                esCorrecta
            };
        } else if (p.tipo === "opcion_multiple") {
            const respArray = Array.isArray(resp) ? resp : resp ? [
                resp
            ] : [];
            const setCorrectas = new Set(idsCorrectas);
            const setResp = new Set(respArray);
            const sonIguales = setCorrectas.size === setResp.size && [
                ...setCorrectas
            ].every((id)=>setResp.has(id));
            const pts = sonIguales ? ptsPregunta : 0;
            puntajeObtenido += pts;
            respuestasDetalle[p.id] = {
                respuesta: respArray,
                puntajeObtenido: pts,
                calificada: true,
                esCorrecta: sonIguales
            };
        }
    }
    const notaVigesimal = puntajePosible > 0 ? Number((puntajeObtenido / puntajePosible * 20).toFixed(2)) : 0;
    return {
        todasCerradas,
        calificada: todasCerradas,
        puntajeObtenido,
        puntajePosible,
        notaVigesimal,
        respuestasDetalle
    };
}
function calcularNotaDeIntentos(notas, metodo = "mas_alta") {
    if (!notas || notas.length === 0) return 0;
    switch(metodo){
        case "mas_alta":
            return Number(Math.max(...notas).toFixed(2));
        case "ultima":
            return Number(notas[notas.length - 1].toFixed(2));
        case "promedio":
            {
                const suma = notas.reduce((acc, curr)=>acc + curr, 0);
                return Number((suma / notas.length).toFixed(2));
            }
        default:
            return Number(Math.max(...notas).toFixed(2));
    }
}
function puedenRevelarseRespuestas(politica, intentoActual, intentosMaximos, fechaLimiteIso, ahoraIso = new Date().toISOString()) {
    switch(politica){
        case "inmediato":
            return intentoActual > 0;
        case "nunca":
            return false;
        case "despues_fecha_limite":
            return (0, _instanteutcutil.esPosterior)(ahoraIso, fechaLimiteIso);
        case "al_terminar_intentos":
        default:
            return intentoActual >= intentosMaximos || (0, _instanteutcutil.esPosterior)(ahoraIso, fechaLimiteIso);
    }
}
function calcularNotaFinalPonderada(notasPorTipo, pesosConfig = {
    examen: 25,
    cuestionario: 25,
    trabajo: 25,
    proyecto: 25
}) {
    const tiposPresentes = [];
    const promediosPorTipo = {};
    for (const tipo of Object.keys(pesosConfig)){
        const arr = notasPorTipo[tipo];
        if (arr && arr.length > 0) {
            tiposPresentes.push(tipo);
            const promedio = arr.reduce((a, b)=>a + b, 0) / arr.length;
            promediosPorTipo[tipo] = Number(promedio.toFixed(2));
        }
    }
    if (tiposPresentes.length === 0) {
        return {
            notaFinal: 0,
            promediosPorTipo: {},
            pesosEfectivos: {}
        };
    }
    // Suma de los pesos de los tipos presentes
    const sumaPesosPresentes = tiposPresentes.reduce((acc, tipo)=>acc + (pesosConfig[tipo] ?? 0), 0);
    const pesosEfectivos = {};
    let notaFinalAcumulada = 0;
    for (const tipo of tiposPresentes){
        const pesoOriginal = pesosConfig[tipo] ?? 0;
        // Si la suma es 0 (ej. todos los presentes tenían peso 0), repartir equitativamente
        const pesoNormalizado = sumaPesosPresentes > 0 ? pesoOriginal / sumaPesosPresentes : 1 / tiposPresentes.length;
        pesosEfectivos[tipo] = Number((pesoNormalizado * 100).toFixed(2));
        notaFinalAcumulada += (promediosPorTipo[tipo] ?? 0) * pesoNormalizado;
    }
    return {
        notaFinal: Number(notaFinalAcumulada.toFixed(2)),
        promediosPorTipo,
        pesosEfectivos
    };
}
function convertirNotaALiteral(nota) {
    const red = Math.round(nota * 100) / 100;
    if (red >= 18) return "AD";
    if (red >= 14) return "A";
    if (red >= 11) return "B";
    return "C";
}
function puedeVerRespuestasCorrectas(tarea, intentos, ahoraIso = new Date().toISOString()) {
    const abierto = intentos.some((intento)=>intento.estado === "en_progreso");
    const aceptaEnvios = tarea.permiteEntregaTardia || !(0, _instanteutcutil.esPosterior)(ahoraIso, tarea.fechaLimite);
    if (abierto && aceptaEnvios) return false;
    const enviados = intentos.filter((intento)=>intento.estado !== "en_progreso").length;
    return puedenRevelarseRespuestas(tarea.revelarRespuestas, enviados, tarea.intentosMaximos, tarea.fechaLimite, ahoraIso);
}
function ocultarCalificacionPorPregunta(entrega) {
    if (!entrega.respuestas) return entrega;
    const respuestas = Object.fromEntries(Object.entries(entrega.respuestas).map(([preguntaId, valor])=>{
        if (!valor || typeof valor !== "object" || Array.isArray(valor)) return [
            preguntaId,
            valor
        ];
        const visibles = Object.entries(valor).filter(([campo])=>campo !== "esCorrecta" && campo !== "puntajeObtenido");
        return [
            preguntaId,
            Object.fromEntries(visibles)
        ];
    }));
    return {
        ...entrega,
        respuestas
    };
}

//# sourceMappingURL=tarea-reglas.util.js.map