import { ForbiddenException } from "@nestjs/common";
import { AnioLectivoCls } from "@/common/anio-lectivo";
import { AuditService } from "@/common/services/audit.service";
import { AniosAcademicosService } from "@/features/anio-escolar/anios.service";
import { AulaVirtualRepository, AulaVirtualService } from "@/features/aula-virtual";
import type { AuthenticatedUser } from "@/features/auth/interfaces/jwt-payload.interface";
import { NotificacionesService } from "@/features/notificaciones/notificaciones.service";

const usuario = (role: string, personaId: string): AuthenticatedUser => ({
  id: `u-${personaId}`,
  username: personaId,
  roleId: `r-${role}`,
  role,
  personaId,
});

describe("RF-016: quién ve las notas de un estudiante", () => {
  let service: AulaVirtualService;
  let repo: {
    findPeriodoEnCurso: jest.Mock;
    cursosDelEstudiante: jest.Mock;
    findCurso: jest.Mock;
    findDocenteIdPorPersona: jest.Mock;
    esApoderadoDeEstudiante: jest.Mock;
    hijosDelApoderado: jest.Mock;
    listarTareas: jest.Mock;
    findMatriculaDeEstudiante: jest.Mock;
    findEntregasDeEstudiante: jest.Mock;
    obtenerPesosVariables: jest.Mock;
  };

  beforeEach(() => {
    repo = {
      findPeriodoEnCurso: jest.fn().mockResolvedValue({
        id: "per-4",
        nombre: "IV",
        estado: "en_curso",
      }),
      cursosDelEstudiante: jest
        .fn()
        .mockResolvedValue([{ cursoSeccionId: "cs-mate" }, { cursoSeccionId: "cs-arte" }]),
      findCurso: jest.fn((id: string) =>
        Promise.resolve({
          id,
          docenteId: id === "cs-mate" ? "doc-1" : "doc-2",
          seccionId: "sec-5a",
        }),
      ),
      findDocenteIdPorPersona: jest.fn((personaId: string) =>
        Promise.resolve(personaId === "per-doc" ? "doc-1" : null),
      ),
      esApoderadoDeEstudiante: jest.fn().mockResolvedValue(false),
      hijosDelApoderado: jest.fn().mockResolvedValue([
        {
          estudianteId: "est-1",
          personaId: "per-est",
          codigo: "EST-001",
          nombreCompleto: "Quispe Ramos Ana",
          seccionNombre: "5° A",
          gradoNombre: "5° Secundaria",
        },
      ]),
      listarTareas: jest.fn().mockResolvedValue([]),
      findMatriculaDeEstudiante: jest.fn().mockResolvedValue({ id: "mat-1" }),
      findEntregasDeEstudiante: jest.fn().mockResolvedValue([]),
      obtenerPesosVariables: jest
        .fn()
        .mockResolvedValue({ examen: 25, cuestionario: 25, trabajo: 25, proyecto: 25 }),
    };
    service = new AulaVirtualService(
      repo as unknown as AulaVirtualRepository,
      {
        findById: jest.fn().mockResolvedValue({ id: "anio-1" }),
        findEnCurso: jest.fn().mockResolvedValue({ id: "anio-1" }),
      } as unknown as AniosAcademicosService,
      { id: () => "anio-1" } as unknown as AnioLectivoCls,
      {} as NotificacionesService,
      {} as AuditService,
    );
  });

  const cursos = async (quien: AuthenticatedUser) =>
    (await service.obtenerNotasEstudiante(quien, "per-est")).map((c) => c.cursoSeccionId);

  it("el estudiante y la Dirección ven todos los cursos", async () => {
    expect(await cursos(usuario("Estudiante", "per-est"))).toEqual(["cs-mate", "cs-arte"]);
    expect(await cursos(usuario("Director", "per-dir"))).toEqual(["cs-mate", "cs-arte"]);
  });

  it("el docente ve solo los cursos que dicta", async () => {
    expect(await cursos(usuario("Docente", "per-doc"))).toEqual(["cs-mate"]);
  });

  it("incluye retroalimentación del docente, marca de entrega tardía y fecha de calificación", async () => {
    repo.cursosDelEstudiante.mockResolvedValueOnce([
      {
        cursoSeccionId: "cs-mate",
        cursoNombre: "Matemática",
        seccionNombre: "5° A",
        docenteNombre: "Prof. Fredy",
      },
    ]);
    repo.listarTareas.mockResolvedValueOnce([
      {
        id: "t-1",
        titulo: "Práctica de Álgebra",
        tipo: "trabajo",
        fechaLimite: "2026-11-20T23:59:00.000Z",
        calculoNotaIntentos: "mas_alta",
      },
    ]);
    repo.findEntregasDeEstudiante.mockResolvedValueOnce([
      {
        id: "ent-1",
        estado: "calificada",
        nota: 17,
        esTardia: true,
        retroalimentacion: "Buen procedimiento en los ejercicios 1 al 4.",
        calificadaEn: "2026-11-21T15:00:00.000Z",
      },
    ]);

    const res = await service.obtenerNotasEstudiante(usuario("Estudiante", "per-est"), "per-est");
    expect(res).toHaveLength(1);
    const tareas = res[0].tareas as Array<Record<string, unknown>>;
    expect(tareas[0]).toMatchObject({
      tareaId: "t-1",
      nota: 17,
      estadoEntrega: "calificada",
      esTardia: true,
      retroalimentacion: "Buen procedimiento en los ejercicios 1 al 4.",
      calificadaEn: "2026-11-21T15:00:00.000Z",
    });
    expect(res[0].periodoNombre).toBe("IV");
  });

  it("listarHijosDelApoderado devuelve hijos solo para el rol Apoderado", async () => {
    const hijos = await service.listarHijosDelApoderado(usuario("Apoderado", "per-apo"));
    expect(hijos).toHaveLength(1);
    expect(hijos[0].estudianteId).toBe("est-1");

    const vacio = await service.listarHijosDelApoderado(usuario("Estudiante", "per-est"));
    expect(vacio).toEqual([]);
  });

  it.each([
    ["Docente sin cursos con el estudiante", usuario("Docente", "per-doc-3")],
    ["Soporte TI", usuario("Soporte TI", "per-soporte")],
    ["Secretaria", usuario("Secretaria", "per-sec")],
    ["Otro estudiante", usuario("Estudiante", "per-otro")],
    ["Apoderado ajeno", usuario("Apoderado", "per-apo")],
  ])("%s no ve las notas", async (_caso, quien) => {
    await expect(cursos(quien)).rejects.toThrow(ForbiddenException);
  });
});
