import { ForbiddenException, ServiceUnavailableException } from "@nestjs/common";
import { AnioLectivoCls } from "@/common/anio-lectivo";
import { AuditService } from "@/common/services/audit.service";
import type { IaService } from "@/core/ia/ia.service";
import { AniosAcademicosService } from "@/features/anio-escolar/anios.service";
import { AulaVirtualRepository } from "@/features/aula-virtual/repositories";
import {
  AulaTareasIaService,
  normalizarPuntajesVigesimales,
} from "@/features/aula-virtual/services/aula-tareas-ia.service";
import type { AuthenticatedUser } from "@/features/auth/interfaces/jwt-payload.interface";

const docente: AuthenticatedUser = {
  id: "u-doc",
  username: "docente",
  roleId: "r-doc",
  role: "Docente",
  personaId: "per-doc",
};

const otroDocente: AuthenticatedUser = {
  id: "u-otro",
  username: "otro",
  roleId: "r-doc",
  role: "Docente",
  personaId: "per-otro",
};

describe("AulaTareasIaService (asistente IA para tareas y evaluaciones)", () => {
  let service: AulaTareasIaService;
  let iaService: {
    estaHabilitada: jest.Mock;
    generarEstructurado: jest.Mock;
  };
  let auditService: { log: jest.Mock };

  beforeEach(() => {
    const repo = {
      findCurso: jest.fn().mockResolvedValue({
        id: "cs-1",
        docenteId: "doc-1",
        seccionId: "sec-1",
        anioAcademicoId: "anio-1",
        cursoNombre: "Matemática",
        seccionNombre: "4.° B",
      }),
      findDocenteIdPorPersona: jest.fn((personaId: string) =>
        Promise.resolve(personaId === "per-doc" ? "doc-1" : "doc-2"),
      ),
    };

    iaService = {
      estaHabilitada: jest.fn().mockReturnValue(true),
      generarEstructurado: jest.fn(),
    };

    auditService = { log: jest.fn().mockResolvedValue(undefined) };

    service = new AulaTareasIaService(
      repo as unknown as AulaVirtualRepository,
      {
        findById: jest.fn().mockResolvedValue({ id: "anio-1" }),
        findEnCurso: jest.fn().mockResolvedValue({ id: "anio-1" }),
      } as unknown as AniosAcademicosService,
      { id: () => "anio-1" } as unknown as AnioLectivoCls,
      auditService as unknown as AuditService,
      iaService as unknown as IaService,
    );
  });

  it("normalizarPuntajesVigesimales siempre suma exactamente 20 puntos", () => {
    for (const cantidad of [3, 5, 6, 7, 8, 10, 12]) {
      const puntajes = normalizarPuntajesVigesimales(Array.from({ length: cantidad }, () => 1));
      const suma = puntajes.reduce((acc, n) => acc + n, 0);
      expect(Math.round(suma * 10) / 10).toBe(20);
      expect(puntajes.every((p) => p >= 0.5)).toBe(true);
    }
  });

  it("estadoIa devuelve disponible=false si no hay IA configurada", () => {
    iaService.estaHabilitada.mockReturnValue(false);
    expect(service.estadoIa()).toEqual({ disponible: false });
  });

  it("rechaza con 503 si la IA no está habilitada", async () => {
    iaService.estaHabilitada.mockReturnValue(false);
    await expect(
      service.asistirTarea(docente, "cs-1", { tipo: "trabajo", tema: "Ecuaciones lineales" }),
    ).rejects.toThrow(ServiceUnavailableException);
  });

  it("rechaza con 403 si el usuario no dicta el curso", async () => {
    await expect(
      service.asistirTarea(otroDocente, "cs-1", { tipo: "trabajo", tema: "Ecuaciones lineales" }),
    ).rejects.toThrow(ForbiddenException);
  });

  it("genera evaluación con preguntas sanitizadas que suman exactamente 20 puntos", async () => {
    iaService.generarEstructurado.mockResolvedValue({
      datos: {
        titulo: "Práctica calificada de ecuaciones",
        instrucciones: "Lee con atención cada enunciado antes de marcar.",
        preguntas: [
          {
            enunciado: "¿Cuál es el valor de x en 2x + 4 = 10?",
            tipo: "opcion_unica",
            puntaje: 5,
            opciones: [
              { texto: "x = 2", esCorrecta: false },
              { texto: "x = 3", esCorrecta: true },
              { texto: "x = 4", esCorrecta: true }, // debe quedar solo 1 correcta
              { texto: "x = 5", esCorrecta: false },
            ],
          },
          {
            enunciado: "Selecciona las ecuaciones equivalentes a x = 4",
            tipo: "opcion_multiple",
            puntaje: 5,
            opciones: [
              { texto: "2x = 8", esCorrecta: false },
              { texto: "x + 1 = 5", esCorrecta: false }, // sin ninguna correcta -> fuerza 1
              { texto: "3x = 9", esCorrecta: false },
            ],
          },
          {
            enunciado: "Explica con tus palabras cómo despejar una incógnita.",
            tipo: "respuesta_corta",
            puntaje: 5,
            opciones: [],
          },
        ],
      },
      proveedor: "gateway",
      modelo: "openai/gpt-4o-mini",
      duracionMs: 1200,
    });

    const res = await service.asistirTarea(docente, "cs-1", {
      tipo: "cuestionario",
      tema: "Ecuaciones lineales",
      cantidadPreguntas: 3,
      tiposPregunta: ["opcion_unica", "opcion_multiple", "respuesta_corta"],
    });

    const preguntas = res.sugerencia.preguntas ?? [];
    expect(preguntas).toHaveLength(3);
    const total = preguntas.reduce((acc, p) => acc + p.puntaje, 0);
    expect(Math.round(total * 10) / 10).toBe(20);
    expect(preguntas[0].opciones?.filter((o) => o.esCorrecta)).toHaveLength(1);
    expect(preguntas[1].opciones?.some((o) => o.esCorrecta)).toBe(true);
    expect(preguntas[2].opciones).toBeUndefined();
    expect(auditService.log).toHaveBeenCalled();
  });

  it("genera trabajo/proyecto solo con título e instrucciones", async () => {
    iaService.generarEstructurado.mockResolvedValue({
      datos: {
        titulo: "Proyecto: Presupuesto familiar con ecuaciones",
        instrucciones: "Elabora un informe con ecuaciones aplicadas a gastos del hogar.",
      },
      proveedor: "gateway",
      modelo: "openai/gpt-4o-mini",
      duracionMs: 850,
    });

    const res = await service.asistirTarea(docente, "cs-1", {
      tipo: "proyecto",
      tema: "Presupuesto familiar",
    });

    expect(res.sugerencia.titulo).toContain("Presupuesto");
    expect(res.sugerencia.instrucciones).toContain("ecuaciones");
    expect(res.sugerencia.preguntas).toBeUndefined();
  });
});
