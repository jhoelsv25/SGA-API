import {
  ForbiddenException,
  Injectable,
  NotFoundException,
  Optional,
  ServiceUnavailableException,
} from "@nestjs/common";
import { AuditService } from "../../../common/services/audit.service";
import { VARIABLE_IA_SESIONES } from "../../../core/ia/constants";
import { IaService } from "../../../core/ia/ia.service";
import { VariablesSistemaService } from "../../variables-sistema/variables-sistema.service";
import { MENSAJES_PLANIFICACION, type Momento } from "../constants";
import type {
  AsistirPlanificacionIaDto,
  RespuestaAsistirPlanificacionIa,
  SugerenciaPlanificacionIa,
} from "../dto";
import type { ActorPlanificacion } from "../interfaces";
import { PlanificacionSesionesRepository } from "../repositories";
import { duracionBloqueMin } from "../utils";

interface SalidaBrutaIa {
  titulo?: string;
  proposito?: string;
  competenciaId?: string;
  capacidades?: string[];
  desempenos?: { desempenoId?: string | null; texto?: string }[];
  campoTematico?: string;
  enfoqueId?: string;
  enfoqueValores?: string[];
  enfoqueAcciones?: string[];
  transversales?: { competenciaId?: string; capacidades?: string[]; actividad?: string }[];
  inicioActividades?: string;
  desarrolloActividades?: string;
  cierreActividades?: string;
  mapaVisual?: { concepto?: string; definicion?: string }[];
  criterios?: { criterio?: string; descripcion?: string }[];
  finalidad?: string;
  evidencia?: string;
  producto?: string;
  instrumentoCodigo?: string;
  acuerdos?: string[];
  materialesRecursos?: string[];
  materialesComunidad?: string[];
}

const ESQUEMA_SALIDA_SESION_IA: Record<string, unknown> = {
  type: "object",
  additionalProperties: false,
  required: [
    "titulo",
    "proposito",
    "competenciaId",
    "capacidades",
    "desempenos",
    "campoTematico",
    "enfoqueId",
    "enfoqueValores",
    "enfoqueAcciones",
    "transversales",
    "inicioActividades",
    "desarrolloActividades",
    "cierreActividades",
    "mapaVisual",
    "criterios",
    "finalidad",
    "evidencia",
    "producto",
    "instrumentoCodigo",
    "acuerdos",
    "materialesRecursos",
    "materialesComunidad",
  ],
  properties: {
    titulo: { type: "string" },
    proposito: { type: "string" },
    competenciaId: { type: "string" },
    capacidades: { type: "array", items: { type: "string" } },
    desempenos: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["desempenoId", "texto"],
        properties: {
          desempenoId: { type: "string" },
          texto: { type: "string" },
        },
      },
    },
    campoTematico: { type: "string" },
    enfoqueId: { type: "string" },
    enfoqueValores: { type: "array", items: { type: "string" } },
    enfoqueAcciones: { type: "array", items: { type: "string" } },
    transversales: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["competenciaId", "capacidades", "actividad"],
        properties: {
          competenciaId: { type: "string" },
          capacidades: { type: "array", items: { type: "string" } },
          actividad: { type: "string" },
        },
      },
    },
    inicioActividades: { type: "string" },
    desarrolloActividades: { type: "string" },
    cierreActividades: { type: "string" },
    mapaVisual: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["concepto", "definicion"],
        properties: {
          concepto: { type: "string" },
          definicion: { type: "string" },
        },
      },
    },
    criterios: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["criterio", "descripcion"],
        properties: {
          criterio: { type: "string" },
          descripcion: { type: "string" },
        },
      },
    },
    finalidad: { type: "string" },
    evidencia: { type: "string" },
    producto: { type: "string" },
    instrumentoCodigo: { type: "string" },
    acuerdos: { type: "array", items: { type: "string" } },
    materialesRecursos: { type: "array", items: { type: "string" } },
    materialesComunidad: { type: "array", items: { type: "string" } },
  },
};

const INSTRUCCION_SISTEMA_CNEB = [
  "Eres un especialista pedagógico peruano experto en el Currículo Nacional de la Educación Básica (CNEB - MINEDU) para nivel secundaria.",
  "Redacta una Sesión de Aprendizaje completa, clara, aplicable en aula y coherente de principio a fin, en español peruano formal con tildes y eñes.",
  "Reglas estrictas:",
  "1. Usa exclusivamente los IDs reales proporcionados en el catálogo (competenciaId, desempenoId, enfoqueId, transversales.competenciaId, instrumentoCodigo). Nunca inventes UUIDs.",
  "2. Los desempeños deben estar precisados al tema concreto de la sesión, partiendo de los desempeños base del catálogo cuando existan.",
  "3. En inicioActividades escribe líneas claras separadas por salto de línea con: Motivación, Saberes previos, Problematización (El Reto) y Propósito.",
  "4. En desarrolloActividades incluye primero los Procesos didácticos propios de la competencia elegida y luego Estrategias de mediación docente (Gestión y Acompañamiento, Actividad y Construcción, Retroalimentación), cada paso en una línea clara.",
  "5. En cierreActividades incluye Evaluación/Verificación, Metacognición (preguntas concretas de reflexión) y Transferencia.",
  "6. En mapaVisual propone entre 2 y 4 conceptos clave breves con su definición didáctica.",
  "7. En criterios incluye entre 2 y 4 criterios observables de evaluación, cada uno con una descripción clara para la lista de cotejo.",
  "8. No uses formato Markdown (sin asteriscos ** ni encabezados #); usa texto plano limpio con etiquetas como 'Motivación: ...'.",
].join("\n");

function normalizarTexto(valor: string): string {
  return valor
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function limpiarLineas(valores: unknown, max: number): string[] {
  if (!Array.isArray(valores)) return [];
  return valores
    .filter((v): v is string => typeof v === "string")
    .map((v) => v.trim())
    .filter(Boolean)
    .slice(0, max);
}

function repartirMinutos(duracionMin: number): Record<Momento, number> {
  const total = Math.max(15, duracionMin);
  const inicio = Math.max(5, Math.round(total * 0.17));
  const cierre = Math.max(5, Math.round(total * 0.11));
  const desarrollo = Math.max(5, total - inicio - cierre);
  return { inicio, desarrollo, cierre };
}

/**
 * Asistente de IA para redactar borradores completos de Sesiones de Aprendizaje
 * alineados al catálogo CNEB de la institución (RF-024).
 */
@Injectable()
export class PlanificacionIaService {
  constructor(
    private readonly repository: PlanificacionSesionesRepository,
    private readonly auditService: AuditService,
    @Optional() private readonly iaService?: IaService,
    @Optional() private readonly variablesService?: VariablesSistemaService,
  ) {}

  /** La IA debe estar configurada en el servidor y el interruptor `sesion.ia_habilitada` encendido. */
  async estadoIa(): Promise<{ habilitada: boolean }> {
    if (!this.iaService?.estaHabilitada()) return { habilitada: false };
    const encendida = this.variablesService
      ? await this.variablesService.isActiva(VARIABLE_IA_SESIONES, true)
      : true;
    return { habilitada: encendida };
  }

  async generarBorrador(
    dto: AsistirPlanificacionIaDto,
    actor: ActorPlanificacion,
  ): Promise<RespuestaAsistirPlanificacionIa> {
    if (!this.iaService || !(await this.estadoIa()).habilitada) {
      throw new ServiceUnavailableException(
        "El servicio de Inteligencia Artificial no está habilitado o configurado en el servidor.",
      );
    }
    const docente = await this.repository.docenteDePersona(actor.personaId);
    if (!docente || !docente.activo) {
      throw new ForbiddenException(MENSAJES_PLANIFICACION.NO_ES_DOCENTE);
    }

    const bloque = await this.repository.bloque(dto.horarioId);
    if (!bloque) {
      throw new NotFoundException(MENSAJES_PLANIFICACION.BLOQUE_NO_ENCONTRADO);
    }
    if (bloque.docenteId !== docente.id) {
      throw new ForbiddenException(MENSAJES_PLANIFICACION.OTRO_DOCENTE);
    }

    const duracionMin = duracionBloqueMin(bloque.horaInicio, bloque.horaFin);
    const reparto = repartirMinutos(duracionMin);

    const [areas, todasCompetencias, enfoquesCatalogo, instrumentosCatalogo] = await Promise.all([
      this.repository.areas(),
      this.repository.competencias(),
      this.repository.enfoques(),
      this.repository.opciones("instrumento_evaluacion"),
    ]);

    const areaNormalizada = normalizarTexto(bloque.areaCurricular);
    const areaEncontrada = areas.find(
      (a) =>
        normalizarTexto(a.nombre) === areaNormalizada ||
        normalizarTexto(a.codigo) === areaNormalizada,
    );

    const competenciasArea = todasCompetencias.filter(
      (c) =>
        c.activo &&
        c.tipo === "area" &&
        (!areaEncontrada || c.areaCodigo === areaEncontrada.codigo),
    );
    const competenciasTransversales = todasCompetencias.filter(
      (c) => c.activo && c.tipo === "transversal",
    );

    const competenciaPreseleccionada = dto.competenciaId
      ? competenciasArea.find((c) => c.id === dto.competenciaId)
      : undefined;
    const competenciasParaPrompt = competenciaPreseleccionada
      ? [competenciaPreseleccionada]
      : competenciasArea.slice(0, 4);

    const desempenosPorCompetencia = await Promise.all(
      competenciasParaPrompt.map(async (c) => ({
        competenciaId: c.id,
        desempenos: await this.repository.desempenos(c.id, bloque.gradoNumero),
      })),
    );
    const mapaDesempenos = new Map(
      desempenosPorCompetencia.map((x) => [x.competenciaId, x.desempenos]),
    );

    const enfoquesActivos = enfoquesCatalogo.filter((e) => e.activo);
    const instrumentosActivos = instrumentosCatalogo.filter((i) => i.disponible);

    const prompt = this.construirPrompt({
      dto,
      bloque,
      duracionMin,
      reparto,
      competenciasParaPrompt,
      mapaDesempenos,
      enfoquesActivos,
      competenciasTransversales,
      instrumentosActivos,
    });

    const respuesta = await this.iaService.generarEstructurado<SalidaBrutaIa>({
      instruccionSistema: INSTRUCCION_SISTEMA_CNEB,
      prompt,
      esquemaJson: ESQUEMA_SALIDA_SESION_IA,
      temperatura: 0.4,
      maxTokensSalida: 6000,
    });

    const sugerencia = this.sanitizarSalida({
      bruto: respuesta.datos,
      dto,
      reparto,
      competenciasParaPrompt,
      mapaDesempenos,
      enfoquesActivos,
      competenciasTransversales,
      instrumentosActivos,
    });

    await this.auditService.log({
      usuarioId: actor.id,
      accion: "crear",
      tabla: "planificaciones_sesion_ia",
      registroId: dto.horarioId,
      valorAnterior: null,
      valorNuevo: {
        tema: dto.tema.trim(),
        modelo: respuesta.modelo,
        tokensTotal: respuesta.uso?.tokensTotal ?? null,
      },
    });

    return {
      sugerencia,
      modelo: respuesta.modelo,
      mensaje: "Borrador de sesión generado con IA. Revíselo y ajuste lo que necesite.",
    };
  }

  private construirPrompt(params: {
    dto: AsistirPlanificacionIaDto;
    bloque: {
      cursoNombre: string;
      areaCurricular: string;
      gradoNombre: string;
      gradoNumero: number;
      seccionNombre: string;
    };
    duracionMin: number;
    reparto: Record<Momento, number>;
    competenciasParaPrompt: { id: string; nombre: string; capacidades: string[] }[];
    mapaDesempenos: Map<string, { id: string; texto: string }[]>;
    enfoquesActivos: {
      id: string;
      nombre: string;
      valores: { nombre: string; activo: boolean; acciones: string[] }[];
    }[];
    competenciasTransversales: { id: string; nombre: string; capacidades: string[] }[];
    instrumentosActivos: { codigo: string; nombre: string }[];
  }): string {
    const {
      dto,
      bloque,
      duracionMin,
      reparto,
      competenciasParaPrompt,
      mapaDesempenos,
      enfoquesActivos,
      competenciasTransversales,
      instrumentosActivos,
    } = params;

    const competenciasTexto = competenciasParaPrompt
      .map((c) => {
        const desemp = (mapaDesempenos.get(c.id) ?? []).slice(0, 8);
        const listaDes =
          desemp.length > 0
            ? desemp.map((d) => `    - [${d.id}] ${d.texto}`).join("\n")
            : '    - (sin desempeños base en catálogo: redacta desempeños precisados propios con desempenoId: "")';
        return [
          `- competenciaId: "${c.id}" | Nombre: ${c.nombre}`,
          `  Capacidades: ${c.capacidades.join(" ; ")}`,
          `  Desempeños del grado ${bloque.gradoNumero}:\n${listaDes}`,
        ].join("\n");
      })
      .join("\n");

    const enfoquesTexto = enfoquesActivos
      .slice(0, 7)
      .map((e) => {
        const vals = e.valores
          .filter((v) => v.activo)
          .slice(0, 4)
          .map((v) => `${v.nombre} (${v.acciones[0] ?? "acción observable contextualizada"})`)
          .join(" | ");
        return `- enfoqueId: "${e.id}" | ${e.nombre} -> Valores: ${vals}`;
      })
      .join("\n");

    const transversalesTexto = competenciasTransversales
      .map(
        (t) =>
          `- competenciaId: "${t.id}" | ${t.nombre} -> Capacidades: ${t.capacidades.join(" ; ")}`,
      )
      .join("\n");

    const instrumentosTexto = instrumentosActivos
      .map((i) => `"${i.codigo}" (${i.nombre})`)
      .join(", ");

    return [
      `DATOS DEL BLOQUE:`,
      `- Área curricular: ${bloque.areaCurricular}`,
      `- Curso: ${bloque.cursoNombre}`,
      `- Grado y sección: Secundaria - ${bloque.gradoNombre} (Sección ${bloque.seccionNombre})`,
      `- Duración total: ${duracionMin} minutos (Inicio: ${reparto.inicio} min, Desarrollo: ${reparto.desarrollo} min, Cierre: ${reparto.cierre} min)`,
      ``,
      `PEDIDO DEL DOCENTE:`,
      `- Tema / Campo temático: ${dto.tema.trim()}`,
      dto.indicaciones?.trim()
        ? `- Indicaciones adicionales del docente: ${dto.indicaciones.trim()}`
        : `- Indicaciones adicionales: Ninguna; diseña una situación significativa realista y motivadora para adolescentes de ${bloque.gradoNombre}.`,
      ``,
      `CATÁLOGO DE COMPETENCIAS DEL ÁREA (elige 1 competenciaId de esta lista):`,
      competenciasTexto || "- (Sin competencias registradas para esta área)",
      ``,
      `CATÁLOGO DE ENFOQUES TRANSVERSALES (elige 1 enfoqueId y 1-2 valores coherentes):`,
      enfoquesTexto || "- (Sin enfoques registrados)",
      ``,
      `CATÁLOGO DE COMPETENCIAS TRANSVERSALES (incluye 1 o 2 pertinentes con actividad concreta):`,
      transversalesTexto || "- (Sin competencias transversales registradas)",
      ``,
      `INSTRUMENTOS DE EVALUACIÓN DISPONIBLES (elige 1 código, preferiblemente lista_de_cotejo si aplica):`,
      instrumentosTexto || `"lista_de_cotejo"`,
    ].join("\n");
  }

  private sanitizarSalida(params: {
    bruto: SalidaBrutaIa;
    dto: AsistirPlanificacionIaDto;
    reparto: Record<Momento, number>;
    competenciasParaPrompt: { id: string; nombre: string; capacidades: string[] }[];
    mapaDesempenos: Map<string, { id: string; texto: string }[]>;
    enfoquesActivos: {
      id: string;
      nombre: string;
      valores: { nombre: string; activo: boolean; acciones: string[] }[];
    }[];
    competenciasTransversales: { id: string; nombre: string; capacidades: string[] }[];
    instrumentosActivos: { codigo: string; nombre: string }[];
  }): SugerenciaPlanificacionIa {
    const {
      bruto,
      dto,
      reparto,
      competenciasParaPrompt,
      mapaDesempenos,
      enfoquesActivos,
      competenciasTransversales,
      instrumentosActivos,
    } = params;

    const compElegida =
      competenciasParaPrompt.find((c) => c.id === bruto.competenciaId) ?? competenciasParaPrompt[0];

    const competencias: SugerenciaPlanificacionIa["competencias"] = [];
    if (compElegida) {
      const capsValidas = new Set(compElegida.capacidades);
      const capsElegidas = limpiarLineas(bruto.capacidades, 6).filter((c) => capsValidas.has(c));
      const capacidades =
        capsElegidas.length > 0 ? capsElegidas : compElegida.capacidades.slice(0, 2);

      const idsDesempenosValidos = new Set(
        (mapaDesempenos.get(compElegida.id) ?? []).map((d) => d.id),
      );
      const desempenos = (Array.isArray(bruto.desempenos) ? bruto.desempenos : [])
        .map((d) => {
          const texto = typeof d?.texto === "string" ? d.texto.trim() : "";
          if (!texto) return null;
          const idValido =
            typeof d.desempenoId === "string" && idsDesempenosValidos.has(d.desempenoId)
              ? d.desempenoId
              : undefined;
          return { ...(idValido ? { desempenoId: idValido } : {}), texto: texto.slice(0, 2000) };
        })
        .filter((d): d is { desempenoId?: string; texto: string } => d !== null)
        .slice(0, 4);

      competencias.push({
        competenciaId: compElegida.id,
        capacidades,
        desempenos,
        campoTematico: (bruto.campoTematico?.trim() || dto.tema.trim()).slice(0, 1000),
      });
    }

    const enfoqueElegido =
      enfoquesActivos.find((e) => e.id === bruto.enfoqueId) ?? enfoquesActivos[0];
    const enfoques: SugerenciaPlanificacionIa["enfoques"] = [];
    if (enfoqueElegido) {
      const valoresActivos = enfoqueElegido.valores.filter((v) => v.activo).map((v) => v.nombre);
      const setValores = new Set(valoresActivos);
      const valoresElegidos = limpiarLineas(bruto.enfoqueValores, 3).filter((v) =>
        setValores.has(v),
      );
      enfoques.push({
        enfoqueId: enfoqueElegido.id,
        valores: valoresElegidos.length > 0 ? valoresElegidos : valoresActivos.slice(0, 1),
        acciones: limpiarLineas(bruto.enfoqueAcciones, 3),
      });
    }

    const mapaTransversales = new Map(competenciasTransversales.map((t) => [t.id, t]));
    const transversales: SugerenciaPlanificacionIa["competenciasTransversales"] = [];
    const vistasTrans = new Set<string>();
    for (const item of Array.isArray(bruto.transversales) ? bruto.transversales : []) {
      const cat = item?.competenciaId ? mapaTransversales.get(item.competenciaId) : undefined;
      if (!cat || vistasTrans.has(cat.id)) continue;
      vistasTrans.add(cat.id);
      const capsValidas = new Set(cat.capacidades);
      const caps = limpiarLineas(item.capacidades, 4).filter((c) => capsValidas.has(c));
      transversales.push({
        competenciaId: cat.id,
        capacidades: caps.length > 0 ? caps : cat.capacidades.slice(0, 1),
        desempeno: item.actividad?.trim() || undefined,
      });
    }

    const mapaVisual = (Array.isArray(bruto.mapaVisual) ? bruto.mapaVisual : [])
      .map((m) => ({
        concepto: typeof m?.concepto === "string" ? m.concepto.trim().slice(0, 100) : "",
        definicion: typeof m?.definicion === "string" ? m.definicion.trim().slice(0, 500) : "",
      }))
      .filter((m) => m.concepto && m.definicion)
      .slice(0, 4);

    const paresCriterios = (Array.isArray(bruto.criterios) ? bruto.criterios : [])
      .map((c) => ({
        criterio: typeof c?.criterio === "string" ? c.criterio.trim() : "",
        descripcion: typeof c?.descripcion === "string" ? c.descripcion.trim().slice(0, 500) : "",
      }))
      .filter((c) => c.criterio)
      .slice(0, 6);

    const instrumentoValido = instrumentosActivos.find(
      (i) => i.codigo === bruto.instrumentoCodigo?.trim(),
    );
    const instrumentoPorDefecto =
      instrumentosActivos.find((i) => i.codigo === "lista_de_cotejo") ?? instrumentosActivos[0];

    return {
      titulo: (bruto.titulo?.trim() || dto.tema.trim()).slice(0, 250),
      proposito: (bruto.proposito?.trim() || "").slice(0, 2000),
      competencias,
      enfoques,
      competenciasTransversales: transversales,
      momentos: [
        {
          momento: "inicio",
          actividades: (bruto.inicioActividades?.trim() || "").slice(0, 8000),
          minutos: reparto.inicio,
        },
        {
          momento: "desarrollo",
          actividades: (bruto.desarrolloActividades?.trim() || "").slice(0, 8000),
          minutos: reparto.desarrollo,
        },
        {
          momento: "cierre",
          actividades: (bruto.cierreActividades?.trim() || "").slice(0, 8000),
          minutos: reparto.cierre,
        },
      ],
      mapaVisual,
      criterios: paresCriterios.map((c) => c.criterio),
      criteriosDescripcion: paresCriterios.map((c) => c.descripcion),
      finalidad: (bruto.finalidad?.trim() || "").slice(0, 1000),
      evidencia: (bruto.evidencia?.trim() || "").slice(0, 4000),
      producto: (bruto.producto?.trim() || "").slice(0, 1000),
      instrumentoCodigo: (instrumentoValido ?? instrumentoPorDefecto)?.codigo,
      acuerdos: limpiarLineas(bruto.acuerdos, 6),
      materiales: {
        recursos: limpiarLineas(bruto.materialesRecursos, 10),
        comunidad: limpiarLineas(bruto.materialesComunidad, 6),
      },
    };
  }
}
