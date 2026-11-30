import { ForbiddenException } from "@nestjs/common";
import { AnioLectivoCls } from "@/common/anio-lectivo";
import { AuditService } from "@/common/services/audit.service";
import { AniosAcademicosService } from "@/features/anio-escolar/anios.service";
import { AulaVirtualRepository } from "@/features/aula-virtual/repositories";
import { AulaUnidadesService } from "@/features/aula-virtual/services";
import type { AuthenticatedUser } from "@/features/auth/interfaces/jwt-payload.interface";

const CURSO_EJEMPLO = {
  id: "cs-1",
  docenteId: "doc-1",
  seccionId: "sec-1",
  anioAcademicoId: "anio-1",
  cursoNombre: "Matemática",
  seccionNombre: "4.° D",
};

const ESTUDIANTES_EJEMPLO = [
  {
    estudianteId: "est-1",
    matriculaId: "mat-1",
    codigo: "EST-2026-001",
    numeroDocumento: "71234567",
    nombreCompleto: "Quispe Huamán, Lucía",
    fechaNacimiento: "2010-05-12",
    fotoUrl: null,
    correo: "lucia@colegio.edu.pe",
    celular: "987654321",
    estadoMatricula: "matriculado",
    tieneDiscapacidad: false,
    detalleDiscapacidad: null,
    alergias: "Polen",
    condicionesMedicas: null,
    grupoSanguineo: "O+",
    apoderadoPrincipal: {
      nombreCompleto: "Huamán Torres, Rosa",
      parentesco: "madre",
      telefono: null,
      celular: "912345678",
      esPrincipal: true,
      contactoEmergencia: true,
    },
    apoderados: [
      {
        nombreCompleto: "Huamán Torres, Rosa",
        parentesco: "madre",
        telefono: null,
        celular: "912345678",
        esPrincipal: true,
        contactoEmergencia: true,
      },
    ],
  },
];

function usuarioDe(role: string, personaId: string): AuthenticatedUser {
  return {
    id: `user-${personaId}`,
    username: `u_${personaId}`,
    roleId: `rol-${role}`,
    role,
    personaId,
  };
}

describe("AulaUnidadesService.listarEstudiantesCurso", () => {
  const repository = {
    findCurso: jest.fn(),
    findDocenteIdPorPersona: jest.fn(),
    seccionesDelDocente: jest.fn(),
    estudiantesDeSeccion: jest.fn(),
  } as unknown as AulaVirtualRepository;

  const aniosService = {
    findEnCurso: jest.fn().mockResolvedValue({ id: "anio-1" }),
    findById: jest.fn().mockResolvedValue({ id: "anio-1" }),
  } as unknown as AniosAcademicosService;
  const anioLectivoCls = { id: jest.fn().mockReturnValue(undefined) } as unknown as AnioLectivoCls;
  const auditService = { log: jest.fn() } as unknown as AuditService;

  let service: AulaUnidadesService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new AulaUnidadesService(repository, aniosService, anioLectivoCls, auditService);
    (repository.findCurso as jest.Mock).mockResolvedValue(CURSO_EJEMPLO);
    (repository.estudiantesDeSeccion as jest.Mock).mockResolvedValue(ESTUDIANTES_EJEMPLO);
  });

  it("debe devolver los estudiantes al docente asignado al curso", async () => {
    (repository.findDocenteIdPorPersona as jest.Mock).mockResolvedValue("doc-1");

    const res = await service.listarEstudiantesCurso("cs-1", usuarioDe("Docente", "p-doc-1"));

    expect(res).toEqual({
      cursoSeccionId: "cs-1",
      cursoNombre: "Matemática",
      seccionNombre: "4.° D",
      total: 1,
      estudiantes: ESTUDIANTES_EJEMPLO,
    });
    expect(repository.estudiantesDeSeccion).toHaveBeenCalledWith("sec-1");
  });

  it("debe permitir la consulta a directivos y administradores", async () => {
    (repository.findDocenteIdPorPersona as jest.Mock).mockResolvedValue(null);

    const res = await service.listarEstudiantesCurso("cs-1", usuarioDe("Director", "p-dir-1"));

    expect(res.total).toBe(1);
    expect(repository.estudiantesDeSeccion).toHaveBeenCalledWith("sec-1");
  });

  it("debe rechazar a un docente de otro curso y a un estudiante", async () => {
    (repository.findDocenteIdPorPersona as jest.Mock).mockResolvedValue("doc-otro");
    await expect(
      service.listarEstudiantesCurso("cs-1", usuarioDe("Docente", "p-doc-otro")),
    ).rejects.toThrow(ForbiddenException);

    (repository.findDocenteIdPorPersona as jest.Mock).mockResolvedValue(null);
    await expect(
      service.listarEstudiantesCurso("cs-1", usuarioDe("Estudiante", "p-est-1")),
    ).rejects.toThrow(ForbiddenException);
  });

  it("debe agrupar estudiantes por las secciones del docente en misEstudiantes", async () => {
    (repository.findDocenteIdPorPersona as jest.Mock).mockResolvedValue("doc-1");
    (repository.seccionesDelDocente as jest.Mock).mockResolvedValue([
      {
        seccionId: "sec-1",
        seccionNombre: "4.° D",
        gradoNombre: "4.° de secundaria",
        cursos: [{ cursoSeccionId: "cs-1", cursoNombre: "Matemática" }],
      },
    ]);

    const res = await service.misEstudiantes(usuarioDe("Docente", "p-doc-1"));

    expect(res).toEqual({
      totalUnicos: 1,
      totalSecciones: 1,
      secciones: [
        {
          seccionId: "sec-1",
          seccionNombre: "4.° D",
          gradoNombre: "4.° de secundaria",
          cursos: [{ cursoSeccionId: "cs-1", cursoNombre: "Matemática" }],
          total: 1,
          estudiantes: ESTUDIANTES_EJEMPLO,
        },
      ],
    });
  });

  it("debe devolver vacío en misEstudiantes si el usuario no es docente", async () => {
    (repository.findDocenteIdPorPersona as jest.Mock).mockResolvedValue(null);

    const res = await service.misEstudiantes(usuarioDe("Estudiante", "p-est-1"));

    expect(res).toEqual({ totalUnicos: 0, totalSecciones: 0, secciones: [] });
  });
});
