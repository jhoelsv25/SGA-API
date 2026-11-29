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

const tarea = {
  id: "tar-1",
  cursoSeccionId: "cs-mate",
  estado: "publicada",
  tipo: "trabajo",
  fechaLimite: "2027-05-20T23:59:00.000Z",
  intentosMaximos: 1,
  revelarRespuestas: "nunca",
  preguntas: [],
};

/** Matrículas de la sección: solo estos dos estudiantes pertenecen al aula. */
const MATRICULAS: Record<string, string> = { "per-est": "mat-1", "per-otro-est": "mat-2" };

describe("RF-016: acceso al detalle de una tarea (quién ve qué)", () => {
  let service: AulaVirtualService;
  let findEntregas: jest.Mock;

  beforeEach(() => {
    findEntregas = jest.fn((_tarea: string, matriculaId: string) =>
      Promise.resolve([{ id: `ent-${matriculaId}`, matriculaId, intento: 1 }]),
    );
    const repo = {
      findTarea: jest.fn().mockResolvedValue(tarea),
      findCurso: jest
        .fn()
        .mockResolvedValue({ id: "cs-mate", docenteId: "doc-1", seccionId: "sec-5a" }),
      findDocenteIdPorPersona: jest.fn((personaId: string) =>
        Promise.resolve(personaId === "per-doc" ? "doc-1" : null),
      ),
      findMatriculaDeEstudiante: jest.fn((_seccion: string, personaId: string) =>
        Promise.resolve(MATRICULAS[personaId] ? { id: MATRICULAS[personaId] } : null),
      ),
      estudiantesDeApoderadoEnSeccion: jest.fn((personaId: string) =>
        Promise.resolve(
          personaId === "per-apo"
            ? [{ estudianteId: "est-1", personaId: "per-est", matriculaId: "mat-1" }]
            : [],
        ),
      ),
      findEntregasDeEstudiante: findEntregas,
    };
    service = new AulaVirtualService(
      repo as unknown as AulaVirtualRepository,
      {} as AniosAcademicosService,
      { id: () => "anio-1" } as unknown as AnioLectivoCls,
      {} as NotificacionesService,
      {} as AuditService,
    );
  });

  const detalle = (quien: AuthenticatedUser, estudianteId?: string) =>
    service.obtenerDetalleTarea(quien, "tar-1", estudianteId);

  it("el estudiante recibe solo su entrega, aunque pida la de otro", async () => {
    const r = await detalle(usuario("Estudiante", "per-est"), "per-otro-est");
    expect(r.miEntrega?.matriculaId).toBe("mat-1");
    expect(findEntregas).not.toHaveBeenCalledWith("tar-1", "mat-2");
  });

  it.each([
    ["Estudiante de otra sección", usuario("Estudiante", "per-ajeno")],
    ["Apoderado sin hijos en la sección", usuario("Apoderado", "per-apo-ajeno")],
    ["Docente de otro curso", usuario("Docente", "per-doc-2")],
    ["Soporte TI", usuario("Soporte TI", "per-soporte")],
  ])("%s no accede a la tarea", async (_caso, quien) => {
    await expect(detalle(quien, "per-est")).rejects.toThrow(ForbiddenException);
    expect(findEntregas).not.toHaveBeenCalled();
  });

  it("el apoderado ve la entrega de su hijo y no la de otro", async () => {
    const r = await detalle(usuario("Apoderado", "per-apo"), "per-est");
    expect(r.miEntrega?.matriculaId).toBe("mat-1");
    await expect(detalle(usuario("Apoderado", "per-apo"), "per-otro-est")).rejects.toThrow(
      ForbiddenException,
    );
  });

  it.each([
    ["El docente del curso", usuario("Docente", "per-doc")],
    ["La Subdirección", usuario("Subdirector", "per-sub")],
  ])("%s puede pedir la entrega de un estudiante", async (_caso, quien) => {
    const r = await detalle(quien, "per-otro-est");
    expect(r.miEntrega?.matriculaId).toBe("mat-2");
  });
});
