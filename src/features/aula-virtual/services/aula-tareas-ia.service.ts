import { Injectable, Optional, ServiceUnavailableException } from "@nestjs/common";
import { AnioLectivoCls } from "../../../common/anio-lectivo";
import { AuditService } from "../../../common/services/audit.service";
import { IaService } from "../../../core/ia/ia.service";
import { AniosAcademicosService } from "../../anio-escolar/anios.service";
import type { AuthenticatedUser } from "../../auth/interfaces/jwt-payload.interface";
import { TIPOS_PREGUNTA, type TipoPregunta } from "../constants";
import type {
  AsistirTareaIaDto,
  EstadoIaTareasResponse,
  OpcionSugeridaIa,
  PreguntaSugeridaIa,
  RespuestaAsistirTareaIa,
  SugerenciaTareaIa,
} from "../dto";
import { AulaVirtualRepository } from "../repositories";
import { AulaContextoHelper } from "./aula-contexto.helper";

interface OpcionBrutaIa {
  texto?: string;
  esCorrecta?: boolean;
}

interface PreguntaBrutaIa {
  enunciado?: string;
  tipo?: string;
  puntaje?: number;
  opciones?: OpcionBrutaIa[];
}

interface SalidaBrutaTareaIa {
  titulo?: string;
  instrucciones?: string;
  preguntas?: PreguntaBrutaIa[];
}

const ESQUEMA_TRABAJO_PROYECTO: Record<string, unknown> = {
  type: "object",
  additionalProperties: false,
  required: ["titulo", "instrucciones"],
  properties: {
    titulo: { type: "string" },
    instrucciones: { type: "string" },
  },
};

const ESQUEMA_EVALUACION: Record<string, unknown> = {
  type: "object",
  additionalProperties: false,
  required: ["titulo", "instrucciones", "preguntas"],
  properties: {
    titulo: { type: "string" },
    instrucciones: { type: "string" },
    preguntas: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["enunciado", "tipo", "puntaje", "opciones"],
        properties: {
          enunciado: { type: "string" },
          tipo: { type: "string", enum: [...TIPOS_PREGUNTA] },
          puntaje: { type: "number" },
          opciones: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: false,
              required: ["texto", "esCorrecta"],
              properties: {
                texto: { type: "string" },
                esCorrecta: { type: "boolean" },
              },
            },
          },
        },
      },
    },
  },
};

const INSTRUCCION_SISTEMA_AULA_IA = `Eres un especialista pedagógico en Educación Secundaria del Perú (CNEB - MINEDU).
Ayudas a docentes a redactar tareas, proyectos, cuestionarios y exámenes claros, rigurosos y adecuados a la edad escolar.
Responde siempre en español correcto, con tildes y eñes, usando vocabulario pedagógico claro y directo para estudiantes de secundaria.
No incluyas markdown innecesario ni texto fuera del JSON estructurado.`;

const ETIQUETA_DIFICULTAD: Record<string, string> = {
  basico: "Básico (comprensión e identificación inicial)",
  intermedio: "Intermedio (aplicación y análisis de situaciones)",
  avanzado: "Avanzado (resolución compleja, argumentación y transferencia)",
};

const ETIQUETA_TIPO_PREGUNTA: Record<TipoPregunta, string> = {
  opcion_unica: "Opción única (4 alternativas, exactamente 1 correcta)",
  opcion_multiple: "Opción múltiple (4 alternativas, 2 o 3 correctas)",
  respuesta_corta: "Pregunta abierta de respuesta corta (arreglo de opciones vacío [])",
};

/**
 * Normaliza puntajes para que las preguntas sumen exactamente 20 puntos (escala vigesimal),
 * preservando en lo posible los pesos sugeridos en incrementos limpios de 0.5 pts.
 */
export function normalizarPuntajesVigesimales(pesos: number[]): number[] {
  const n = pesos.length;
  if (n === 0) return [];

  // Trabajamos en medios puntos: 20 puntos = 40 unidades de 0.5
  const totalUnidades = 40;
  const pesosValidos = pesos.map((p) => (Number.isFinite(p) && p > 0 ? p : 1));
  const sumaPesos = pesosValidos.reduce((acc, v) => acc + v, 0);

  const unidades = pesosValidos.map((p) =>
    Math.max(1, Math.round((p / sumaPesos) * totalUnidades)),
  );
  let diff = totalUnidades - unidades.reduce((acc, v) => acc + v, 0);

  let idx = 0;
  while (diff !== 0) {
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

  return unidades.map((u) => Number((u / 2).toFixed(1)));
}

/**
 * Servicio de asistencia con Inteligencia Artificial para redactar tareas, proyectos,
 * cuestionarios y exámenes en el Aula Virtual (RF-016).
 */
@Injectable()
export class AulaTareasIaService {
  private readonly ctx: AulaContextoHelper;

  constructor(
    private readonly repository: AulaVirtualRepository,
    aniosService: AniosAcademicosService,
    anioLectivoCls: AnioLectivoCls,
    auditService: AuditService,
    @Optional() private readonly iaService?: IaService,
    @Optional() contexto?: AulaContextoHelper,
  ) {
    this.ctx =
      contexto ?? new AulaContextoHelper(repository, aniosService, anioLectivoCls, auditService);
  }

  estadoIa(): EstadoIaTareasResponse {
    return {
      disponible: Boolean(this.iaService?.estaHabilitada()),
    };
  }

  async asistirTarea(
    usuario: AuthenticatedUser,
    cursoSeccionId: string,
    dto: AsistirTareaIaDto,
    ip?: string,
  ): Promise<RespuestaAsistirTareaIa> {
    if (!this.iaService?.estaHabilitada()) {
      throw new ServiceUnavailableException(
        "El asistente de IA no está habilitado en este servidor.",
      );
    }

    const curso = await this.ctx.requerirCurso(cursoSeccionId);
    await this.ctx.exigirDocenteDelCurso(curso, usuario);

    const esEvaluacion = dto.tipo === "cuestionario" || dto.tipo === "examen";
    const cantidad = esEvaluacion ? (dto.cantidadPreguntas ?? 5) : 0;
    const tiposPermitidos: TipoPregunta[] =
      dto.tiposPregunta && dto.tiposPregunta.length > 0
        ? dto.tiposPregunta
        : ["opcion_unica", "opcion_multiple", "respuesta_corta"];
    const dificultad = dto.dificultad ?? "intermedio";

    const prompt = this.construirPrompt({
      cursoNombre: curso.cursoNombre,
      seccionNombre: curso.seccionNombre,
      dto,
      esEvaluacion,
      cantidad,
      tiposPermitidos,
      dificultad,
    });

    const inicioMs = Date.now();
    const respuesta = await this.iaService.generarEstructurado<SalidaBrutaTareaIa>({
      instruccionSistema: INSTRUCCION_SISTEMA_AULA_IA,
      prompt,
      esquemaJson: esEvaluacion ? ESQUEMA_EVALUACION : ESQUEMA_TRABAJO_PROYECTO,
      temperatura: 0.45,
      maxTokensSalida: esEvaluacion ? 4500 : 1800,
    });
    const duracionMs = Date.now() - inicioMs;

    const sugerencia = this.sanitizarSalida({
      bruto: respuesta.datos,
      dto,
      esEvaluacion,
      tiposPermitidos,
    });

    await this.ctx.auditar(
      "crear",
      "tareas_ia",
      cursoSeccionId,
      usuario.id,
      null,
      {
        tipo: dto.tipo,
        tema: dto.tema.trim(),
        preguntasGeneradas: sugerencia.preguntas?.length ?? 0,
        modelo: respuesta.modelo,
      },
      ip,
    );

    return {
      sugerencia,
      meta: {
        proveedor: respuesta.proveedor,
        modelo: respuesta.modelo,
        duracionMs,
      },
    };
  }

  private construirPrompt(params: {
    cursoNombre: string;
    seccionNombre: string;
    dto: AsistirTareaIaDto;
    esEvaluacion: boolean;
    cantidad: number;
    tiposPermitidos: TipoPregunta[];
    dificultad: string;
  }): string {
    const { cursoNombre, seccionNombre, dto, esEvaluacion, cantidad, tiposPermitidos, dificultad } =
      params;

    const lineasBase = [
      `Curso: ${cursoNombre}`,
      `Grado / Sección: ${seccionNombre}`,
      `Tipo de actividad: ${dto.tipo}`,
      `Tema principal: ${dto.tema.trim()}`,
      dto.unidadTitulo?.trim() ? `Unidad de aprendizaje: ${dto.unidadTitulo.trim()}` : null,
      `Nivel de dificultad: ${ETIQUETA_DIFICULTAD[dificultad] ?? dificultad}`,
      dto.indicaciones?.trim() ? `Indicaciones del docente: ${dto.indicaciones.trim()}` : null,
    ].filter(Boolean);

    if (!esEvaluacion) {
      return [
        ...lineasBase,
        "",
        "Genera una propuesta lista para el estudiante con:",
        "- titulo: conciso, motivador y máximo 120 caracteres.",
        "- instrucciones: texto claro (máximo 1600 caracteres) con Objetivo, Pasos a realizar, Producto a entregar y Criterios de evaluación en viñetas simples (sin usar asteriscos de markdown).",
      ].join("\n");
    }

    const descripcionTipos = tiposPermitidos.map((t) => `- ${t}: ${ETIQUETA_TIPO_PREGUNTA[t]}`);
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
      "- Evita preguntas ambiguas o repetitivas.",
    ].join("\n");
  }

  private sanitizarSalida(params: {
    bruto: SalidaBrutaTareaIa;
    dto: AsistirTareaIaDto;
    esEvaluacion: boolean;
    tiposPermitidos: TipoPregunta[];
  }): SugerenciaTareaIa {
    const { bruto, dto, esEvaluacion, tiposPermitidos } = params;
    const titulo = (bruto.titulo?.trim() || dto.tema.trim()).slice(0, 150);
    const instrucciones = (bruto.instrucciones?.trim() || "").slice(0, 2000);

    if (!esEvaluacion) {
      return { titulo, instrucciones };
    }

    const crudas = Array.isArray(bruto.preguntas) ? bruto.preguntas : [];
    const filtradas: Array<{
      enunciado: string;
      tipo: TipoPregunta;
      puntajeBruto: number;
      opciones?: OpcionSugeridaIa[];
    }> = [];

    for (const item of crudas) {
      const enunciado = item.enunciado?.trim();
      if (!enunciado) continue;

      const tipoValido: TipoPregunta = tiposPermitidos.includes(item.tipo as TipoPregunta)
        ? (item.tipo as TipoPregunta)
        : tiposPermitidos[0];

      if (tipoValido === "respuesta_corta") {
        filtradas.push({
          enunciado: enunciado.slice(0, 1000),
          tipo: tipoValido,
          puntajeBruto: Number(item.puntaje) || 2,
        });
        continue;
      }

      const opcionesLimpias = (Array.isArray(item.opciones) ? item.opciones : [])
        .map((o) => ({
          texto: (o.texto ?? "").trim().slice(0, 255),
          esCorrecta: Boolean(o.esCorrecta),
        }))
        .filter((o) => o.texto.length > 0);

      if (opcionesLimpias.length < 2) {
        continue;
      }

      if (tipoValido === "opcion_unica") {
        const primerCorrecto = opcionesLimpias.findIndex((o) => o.esCorrecta);
        const indiceCorrecto = primerCorrecto >= 0 ? primerCorrecto : 0;
        opcionesLimpias.forEach((o, i) => {
          o.esCorrecta = i === indiceCorrecto;
        });
      } else if (!opcionesLimpias.some((o) => o.esCorrecta)) {
        opcionesLimpias[0].esCorrecta = true;
      }

      filtradas.push({
        enunciado: enunciado.slice(0, 1000),
        tipo: tipoValido,
        puntajeBruto: Number(item.puntaje) || 2,
        opciones: opcionesLimpias.map((o, i) => ({ ...o, orden: i + 1 })),
      });
    }

    const puntajes = normalizarPuntajesVigesimales(filtradas.map((f) => f.puntajeBruto));
    const preguntas: PreguntaSugeridaIa[] = filtradas.map((f, idx) => ({
      enunciado: f.enunciado,
      tipo: f.tipo,
      puntaje: puntajes[idx] ?? 2,
      orden: idx + 1,
      ...(f.opciones ? { opciones: f.opciones } : {}),
    }));

    return { titulo, instrucciones, preguntas };
  }
}
