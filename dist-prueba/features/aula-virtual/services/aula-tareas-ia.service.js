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
    get AulaTareasIaService () {
        return AulaTareasIaService;
    },
    get normalizarPuntajesVigesimales () {
        return normalizarPuntajesVigesimales;
    }
});
const _common = require("@nestjs/common");
const _aniolectivo = require("../../../common/anio-lectivo");
const _auditservice = require("../../../common/services/audit.service");
const _iaservice = require("../../../core/ia/ia.service");
const _aniosservice = require("../../anio-escolar/anios.service");
const _constants = require("../constants");
const _repositories = require("../repositories");
const _aulacontextohelper = require("./aula-contexto.helper");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}
function _ts_param(paramIndex, decorator) {
    return function(target, key) {
        decorator(target, key, paramIndex);
    };
}
const ESQUEMA_TRABAJO_PROYECTO = {
    type: "object",
    additionalProperties: false,
    required: [
        "titulo",
        "instrucciones"
    ],
    properties: {
        titulo: {
            type: "string"
        },
        instrucciones: {
            type: "string"
        }
    }
};
const ESQUEMA_EVALUACION = {
    type: "object",
    additionalProperties: false,
    required: [
        "titulo",
        "instrucciones",
        "preguntas"
    ],
    properties: {
        titulo: {
            type: "string"
        },
        instrucciones: {
            type: "string"
        },
        preguntas: {
            type: "array",
            items: {
                type: "object",
                additionalProperties: false,
                required: [
                    "enunciado",
                    "tipo",
                    "puntaje",
                    "opciones"
                ],
                properties: {
                    enunciado: {
                        type: "string"
                    },
                    tipo: {
                        type: "string",
                        enum: [
                            ..._constants.TIPOS_PREGUNTA
                        ]
                    },
                    puntaje: {
                        type: "number"
                    },
                    opciones: {
                        type: "array",
                        items: {
                            type: "object",
                            additionalProperties: false,
                            required: [
                                "texto",
                                "esCorrecta"
                            ],
                            properties: {
                                texto: {
                                    type: "string"
                                },
                                esCorrecta: {
                                    type: "boolean"
                                }
                            }
                        }
                    }
                }
            }
        }
    }
};
const INSTRUCCION_SISTEMA_AULA_IA = `Eres un especialista pedagógico en Educación Secundaria del Perú (CNEB - MINEDU).
Ayudas a docentes a redactar tareas, proyectos, cuestionarios y exámenes claros, rigurosos y adecuados a la edad escolar.
Responde siempre en español correcto, con tildes y eñes, usando vocabulario pedagógico claro y directo para estudiantes de secundaria.
No incluyas markdown innecesario ni texto fuera del JSON estructurado.`;
const ETIQUETA_DIFICULTAD = {
    basico: "Básico (comprensión e identificación inicial)",
    intermedio: "Intermedio (aplicación y análisis de situaciones)",
    avanzado: "Avanzado (resolución compleja, argumentación y transferencia)"
};
const ETIQUETA_TIPO_PREGUNTA = {
    opcion_unica: "Opción única (4 alternativas, exactamente 1 correcta)",
    opcion_multiple: "Opción múltiple (4 alternativas, 2 o 3 correctas)",
    respuesta_corta: "Pregunta abierta de respuesta corta (arreglo de opciones vacío [])"
};
function normalizarPuntajesVigesimales(pesos) {
    const n = pesos.length;
    if (n === 0) return [];
    // Trabajamos en medios puntos: 20 puntos = 40 unidades de 0.5
    const totalUnidades = 40;
    const pesosValidos = pesos.map((p)=>Number.isFinite(p) && p > 0 ? p : 1);
    const sumaPesos = pesosValidos.reduce((acc, v)=>acc + v, 0);
    const unidades = pesosValidos.map((p)=>Math.max(1, Math.round(p / sumaPesos * totalUnidades)));
    let diff = totalUnidades - unidades.reduce((acc, v)=>acc + v, 0);
    let idx = 0;
    while(diff !== 0){
        const pos = idx % n;
        if (diff > 0) {
            unidades[pos] += 1;
            diff -= 1;
        } else if (unidades[pos] > 1) {
            unidades[pos] -= 1;
            diff += 1;
        }
        idx += 1;
        if (idx > 500) break;
    }
    return unidades.map((u)=>Number((u / 2).toFixed(1)));
}
let AulaTareasIaService = class AulaTareasIaService {
    estadoIa() {
        return {
            disponible: Boolean(this.iaService?.estaHabilitada())
        };
    }
    async asistirTarea(usuario, cursoSeccionId, dto, ip) {
        if (!this.iaService?.estaHabilitada()) {
            throw new _common.ServiceUnavailableException("El asistente de IA no está habilitado en este servidor.");
        }
        const curso = await this.ctx.requerirCurso(cursoSeccionId);
        await this.ctx.exigirDocenteDelCurso(curso, usuario);
        const esEvaluacion = dto.tipo === "cuestionario" || dto.tipo === "examen";
        const cantidad = esEvaluacion ? dto.cantidadPreguntas ?? 5 : 0;
        const tiposPermitidos = dto.tiposPregunta && dto.tiposPregunta.length > 0 ? dto.tiposPregunta : [
            "opcion_unica",
            "opcion_multiple",
            "respuesta_corta"
        ];
        const dificultad = dto.dificultad ?? "intermedio";
        const prompt = this.construirPrompt({
            cursoNombre: curso.cursoNombre,
            seccionNombre: curso.seccionNombre,
            dto,
            esEvaluacion,
            cantidad,
            tiposPermitidos,
            dificultad
        });
        const inicioMs = Date.now();
        const respuesta = await this.iaService.generarEstructurado({
            instruccionSistema: INSTRUCCION_SISTEMA_AULA_IA,
            prompt,
            esquemaJson: esEvaluacion ? ESQUEMA_EVALUACION : ESQUEMA_TRABAJO_PROYECTO,
            temperatura: 0.45,
            maxTokensSalida: esEvaluacion ? 4500 : 1800
        });
        const duracionMs = Date.now() - inicioMs;
        const sugerencia = this.sanitizarSalida({
            bruto: respuesta.datos,
            dto,
            esEvaluacion,
            tiposPermitidos
        });
        await this.ctx.auditar("crear", "tareas_ia", cursoSeccionId, usuario.id, null, {
            tipo: dto.tipo,
            tema: dto.tema.trim(),
            preguntasGeneradas: sugerencia.preguntas?.length ?? 0,
            modelo: respuesta.modelo
        }, ip);
        return {
            sugerencia,
            meta: {
                proveedor: respuesta.proveedor,
                modelo: respuesta.modelo,
                duracionMs
            }
        };
    }
    construirPrompt(params) {
        const { cursoNombre, seccionNombre, dto, esEvaluacion, cantidad, tiposPermitidos, dificultad } = params;
        const lineasBase = [
            `Curso: ${cursoNombre}`,
            `Grado / Sección: ${seccionNombre}`,
            `Tipo de actividad: ${dto.tipo}`,
            `Tema principal: ${dto.tema.trim()}`,
            dto.unidadTitulo?.trim() ? `Unidad de aprendizaje: ${dto.unidadTitulo.trim()}` : null,
            `Nivel de dificultad: ${ETIQUETA_DIFICULTAD[dificultad] ?? dificultad}`,
            dto.indicaciones?.trim() ? `Indicaciones del docente: ${dto.indicaciones.trim()}` : null
        ].filter(Boolean);
        if (!esEvaluacion) {
            return [
                ...lineasBase,
                "",
                "Genera una propuesta lista para el estudiante con:",
                "- titulo: conciso, motivador y máximo 120 caracteres.",
                "- instrucciones: texto claro (máximo 1600 caracteres) con Objetivo, Pasos a realizar, Producto a entregar y Criterios de evaluación en viñetas simples (sin usar asteriscos de markdown)."
            ].join("\n");
        }
        const descripcionTipos = tiposPermitidos.map((t)=>`- ${t}: ${ETIQUETA_TIPO_PREGUNTA[t]}`);
        return [
            ...lineasBase,
            `Cantidad exacta de preguntas a generar: ${cantidad}`,
            "Tipos de pregunta permitidos:",
            ...descripcionTipos,
            "",
            "Reglas obligatorias:",
            "- titulo: conciso, máximo 120 caracteres.",
            "- instrucciones: indicaciones claras para rendir la evaluación (máximo 600 caracteres).",
            `- preguntas: genera exactamente ${cantidad} preguntas variadas usando únicamente los tipos permitidos.`,
            "- La suma de puntajes de todas las preguntas debe ser exactamente 20 puntos.",
            "- Para opcion_unica: exactamente 4 opciones, solo 1 con esCorrecta=true.",
            "- Para opcion_multiple: exactamente 4 opciones, 2 o 3 con esCorrecta=true.",
            "- Para respuesta_corta: enunciado claro y opciones debe ser un arreglo vacío [].",
            "- Evita preguntas ambiguas o repetitivas."
        ].join("\n");
    }
    sanitizarSalida(params) {
        const { bruto, dto, esEvaluacion, tiposPermitidos } = params;
        const titulo = (bruto.titulo?.trim() || dto.tema.trim()).slice(0, 150);
        const instrucciones = (bruto.instrucciones?.trim() || "").slice(0, 2000);
        if (!esEvaluacion) {
            return {
                titulo,
                instrucciones
            };
        }
        const crudas = Array.isArray(bruto.preguntas) ? bruto.preguntas : [];
        const filtradas = [];
        for (const item of crudas){
            const enunciado = item.enunciado?.trim();
            if (!enunciado) continue;
            const tipoValido = tiposPermitidos.includes(item.tipo) ? item.tipo : tiposPermitidos[0];
            if (tipoValido === "respuesta_corta") {
                filtradas.push({
                    enunciado: enunciado.slice(0, 1000),
                    tipo: tipoValido,
                    puntajeBruto: Number(item.puntaje) || 2
                });
                continue;
            }
            const opcionesLimpias = (Array.isArray(item.opciones) ? item.opciones : []).map((o)=>({
                    texto: (o.texto ?? "").trim().slice(0, 255),
                    esCorrecta: Boolean(o.esCorrecta)
                })).filter((o)=>o.texto.length > 0);
            if (opcionesLimpias.length < 2) {
                continue;
            }
            if (tipoValido === "opcion_unica") {
                const primerCorrecto = opcionesLimpias.findIndex((o)=>o.esCorrecta);
                const indiceCorrecto = primerCorrecto >= 0 ? primerCorrecto : 0;
                opcionesLimpias.forEach((o, i)=>{
                    o.esCorrecta = i === indiceCorrecto;
                });
            } else if (!opcionesLimpias.some((o)=>o.esCorrecta)) {
                opcionesLimpias[0].esCorrecta = true;
            }
            filtradas.push({
                enunciado: enunciado.slice(0, 1000),
                tipo: tipoValido,
                puntajeBruto: Number(item.puntaje) || 2,
                opciones: opcionesLimpias.map((o, i)=>({
                        ...o,
                        orden: i + 1
                    }))
            });
        }
        const puntajes = normalizarPuntajesVigesimales(filtradas.map((f)=>f.puntajeBruto));
        const preguntas = filtradas.map((f, idx)=>({
                enunciado: f.enunciado,
                tipo: f.tipo,
                puntaje: puntajes[idx] ?? 2,
                orden: idx + 1,
                ...f.opciones ? {
                    opciones: f.opciones
                } : {}
            }));
        return {
            titulo,
            instrucciones,
            preguntas
        };
    }
    constructor(repository, aniosService, anioLectivoCls, auditService, iaService, contexto){
        this.repository = repository;
        this.iaService = iaService;
        this.ctx = contexto ?? new _aulacontextohelper.AulaContextoHelper(repository, aniosService, anioLectivoCls, auditService);
    }
};
AulaTareasIaService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(4, (0, _common.Optional)()),
    _ts_param(5, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.AulaVirtualRepository === "undefined" ? Object : _repositories.AulaVirtualRepository,
        typeof _aniosservice.AniosAcademicosService === "undefined" ? Object : _aniosservice.AniosAcademicosService,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _iaservice.IaService === "undefined" ? Object : _iaservice.IaService,
        typeof _aulacontextohelper.AulaContextoHelper === "undefined" ? Object : _aulacontextohelper.AulaContextoHelper
    ])
], AulaTareasIaService);

//# sourceMappingURL=aula-tareas-ia.service.js.map