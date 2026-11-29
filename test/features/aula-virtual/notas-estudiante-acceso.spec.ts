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

  beforeEach(() => {
    const repo = {
      findPeriodoEnCurso: jest.fn().mockResolvedValue({ id: "per-4", estado: "en_curso" }),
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
      listarTareas: jest.fn().mockResolvedValue([]),
      findMatriculaDeEstudiante: jest.fn().mockResolvedValue({ id: "mat-1" }),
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
