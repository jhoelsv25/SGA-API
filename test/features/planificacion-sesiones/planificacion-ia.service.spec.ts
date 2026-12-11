import { ForbiddenException, NotFoundException } from "@nestjs/common";
import { AuditService } from "@/common/services/audit.service";
import { IaService } from "@/core/ia/ia.service";
import type { ActorPlanificacion } from "@/features/planificacion-sesiones/interfaces";
import { PlanificacionSesionesRepository } from "@/features/planificacion-sesiones/repositories";
import { PlanificacionIaService } from "@/features/planificacion-sesiones/services/planificacion-ia.service";
import { VariablesSistemaService } from "@/features/variables-sistema/variables-sistema.service";

const ACTOR: ActorPlanificacion = {
  id: "user-1",
  roleId: "role-docente",
  role: "Docente",
  personaId: "persona-1",
};

describe("PlanificacionIaService", () => {
  const iaService = {
    estaHabilitada: jest.fn(),
    generarEstructurado: jest.fn(),
  } as unknown as IaService;

  const repository = {
    docenteDePersona: jest.fn(),
    bloque: jest.fn(),
    areas: jest.fn(),
    competencias: jest.fn(),
    desempenos: jest.fn(),
    enfoques: jest.fn(),
    opciones: jest.fn(),
  } as unknown as PlanificacionSesionesRepository;

  const auditService = {
    log: jest.fn().mockResolvedValue(undefined),
  } as unknown as AuditService;

  let service: PlanificacionIaService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new PlanificacionIaService(repository, auditService, iaService);
  });

  it("debe informar si la IA está habilitada", async () => {
    (iaService.estaHabilitada as jest.Mock).mockReturnValue(true);
    expect(await service.estadoIa()).toEqual({ habilitada: true });
  });

  it("el interruptor sesion.ia_habilitada apaga la IA aunque el servidor la tenga configurada", async () => {
    (iaService.estaHabilitada as jest.Mock).mockReturnValue(true);
    const variables = { isActiva: jest.fn().mockResolvedValue(false) };
    const conInterruptor = new PlanificacionIaService(
      repository,
      auditService,
      iaService,
      variables as unknown as VariablesSistemaService,
    );
    expect(await conInterruptor.estadoIa()).toEqual({ habilitada: false });
    expect(variables.isActiva).toHaveBeenCalledWith("sesion.ia_habilitada", true);
    await expect(
      conInterruptor.generarBorrador({ horarioId: "h-1", tema: "Divisibilidad" }, ACTOR),
    ).rejects.toThrow("no está habilitado");
  });

  it("debe rechazar si el actor no es docente activo o el bloque pertenece a otro docente", async () => {
    (repository.docenteDePersona as jest.Mock).mockResolvedValueOnce(null);
    await expect(
      service.generarBorrador({ horarioId: "h-1", tema: "Divisibilidad" }, ACTOR),
    ).rejects.toThrow(ForbiddenException);

    (repository.docenteDePersona as jest.Mock).mockResolvedValueOnce({ id: "doc-1", activo: true });
    (repository.bloque as jest.Mock).mockResolvedValueOnce(null);
    await expect(
      service.generarBorrador({ horarioId: "h-1", tema: "Divisibilidad" }, ACTOR),
    ).rejects.toThrow(NotFoundException);

    (repository.docenteDePersona as jest.Mock).mockResolvedValueOnce({ id: "doc-1", activo: true });
    (repository.bloque as jest.Mock).mockResolvedValueOnce({
      horarioId: "h-1",
      docenteId: "doc-otro",
      horaInicio: "08:00",
      horaFin: "09:30",
    });
    await expect(
      service.generarBorrador({ horarioId: "h-1", tema: "Divisibilidad" }, ACTOR),
    ).rejects.toThrow(ForbiddenException);
  });

  it("debe generar borrador sanitizando IDs contra el catálogo real y cuadrando los minutos exactos", async () => {
    (repository.docenteDePersona as jest.Mock).mockResolvedValue({ id: "doc-1", activo: true });
    (repository.bloque as jest.Mock).mockResolvedValue({
      horarioId: "h-1",
      cursoSeccionId: "cs-1",
      docenteId: "doc-1",
      diaSemana: 1,
      horaInicio: "08:00",
      horaFin: "09:30",
      cursoNombre: "Matemática",
      areaCurricular: "Matemática",
      seccionNombre: "A",
      gradoNumero: 4,
      gradoNombre: "4.°",
    });
    (repository.areas as jest.Mock).mockResolvedValue([
      { id: "a-1", codigo: "MAT", nombre: "Matemática" },
    ]);
    (repository.competencias as jest.Mock).mockResolvedValue([
      {
        id: "comp-1",
        numero: 1,
        tipo: "area",
        nombre: "Resuelve problemas de cantidad",
        areaCodigo: "MAT",
        activo: true,
        capacidades: ["Traduce cantidades a expresiones numéricas"],
      },
      {
        id: "trans-1",
        numero: 28,
        tipo: "transversal",
        nombre: "Se desenvuelve en entornos virtuales",
        areaCodigo: null,
        activo: true,
        capacidades: ["Gestiona información del entorno virtual"],
      },
    ]);
    (repository.desempenos as jest.Mock).mockResolvedValue([
      { id: "des-1", competenciaId: "comp-1", grado: 4, orden: 1, texto: "Desempeño base" },
    ]);
    (repository.enfoques as jest.Mock).mockResolvedValue([
      {
        id: "enf-1",
        nombre: "Enfoque de Derechos",
        activo: true,
        valores: [{ id: "v-1", nombre: "Conciencia de derechos", activo: true, acciones: [] }],
      },
    ]);
    (repository.opciones as jest.Mock).mockResolvedValue([
      {
        tipo: "instrumento_evaluacion",
        codigo: "lista_de_cotejo",
        nombre: "Lista de cotejo",
        disponible: true,
      },
    ]);

    (iaService.generarEstructurado as jest.Mock).mockResolvedValue({
      modelo: "google/gemini-2.5-flash",
      proveedor: "vercel-ai-gateway",
      textoCrudo: "{}",
      uso: { tokensEntrada: 500, tokensSalida: 900, tokensTotal: 1400 },
      datos: {
        titulo: "Divisibilidad en acción",
        proposito: "Aplicar reglas de divisibilidad en problemas reales.",
        competenciaId: "comp-1",
        capacidades: ["Traduce cantidades a expresiones numéricas", "Capacidad inventada"],
        desempenos: [
          { desempenoId: "des-1", texto: "Aplica reglas de divisibilidad en repartos exactos." },
          { desempenoId: "id-inventado", texto: "Justifica procedimientos de divisibilidad." },
        ],
        campoTematico: "Divisibilidad en números naturales",
        enfoqueId: "enf-inventado",
        enfoqueValores: ["Conciencia de derechos"],
        enfoqueAcciones: ["Participa activamente respetando opiniones."],
        transversales: [
          {
            competenciaId: "trans-1",
            capacidades: ["Gestiona información del entorno virtual"],
            actividad: "Usa hoja de cálculo para comprobar divisores.",
          },
          { competenciaId: "trans-inexistente", capacidades: [], actividad: "Ignorar" },
        ],
        inicioActividades: "Motivación: Reto de cooperativa.",
        desarrolloActividades: "Familiarización con el problema: ...",
        cierreActividades: "Metacognición: ¿Qué aprendimos hoy?",
        mapaVisual: [{ concepto: "Divisible", definicion: "Residuo cero al dividir." }],
        criterios: [
          { criterio: "Identifica divisores", descripcion: "Aplica reglas del 2, 3 y 5." },
        ],
        finalidad: "Verificar el logro de los criterios de divisibilidad.",
        evidencia: "Ficha resuelta de reparto.",
        producto: "Tabla colaborativa de divisores.",
        instrumentoCodigo: "codigo-inventado",
        acuerdos: ["Escuchar con respeto."],
        materialesRecursos: ["Cuaderno de trabajo MINEDU", "Hoja de cálculo"],
        materialesComunidad: ["Caso de cooperativa local"],
      },
    });

    const res = await service.generarBorrador(
      { horarioId: "h-1", tema: "Divisibilidad en números naturales" },
      ACTOR,
    );

    expect(res.modelo).toBe("google/gemini-2.5-flash");
    expect(res.sugerencia.competencias).toEqual([
      {
        competenciaId: "comp-1",
        capacidades: ["Traduce cantidades a expresiones numéricas"],
        desempenos: [
          { desempenoId: "des-1", texto: "Aplica reglas de divisibilidad en repartos exactos." },
          { texto: "Justifica procedimientos de divisibilidad." },
        ],
        campoTematico: "Divisibilidad en números naturales",
      },
    ]);
    // Enfoque e instrumento inválidos caen al catálogo real
    expect(res.sugerencia.enfoques[0]?.enfoqueId).toBe("enf-1");
    expect(res.sugerencia.instrumentoCodigo).toBe("lista_de_cotejo");
    expect(res.sugerencia.competenciasTransversales).toHaveLength(1);
    // Minutos deben sumar exactamente los 90 min del bloque 08:00-09:30
    const sumaMin = res.sugerencia.momentos.reduce((acc, m) => acc + m.minutos, 0);
    expect(sumaMin).toBe(90);
    expect(auditService.log).toHaveBeenCalledTimes(1);
  });
});
