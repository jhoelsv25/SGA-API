import { CalendarioService } from "@/features/calendario/calendario.service";
import type { EventoPersistido } from "@/features/calendario/interfaces";
import { catalogosFake } from "../../helpers/catalogos.fake";

const dia = "2026-12-08";
const gestion: EventoPersistido = {
  id: "evento-1",
  anioAcademicoId: "anio-1",
  titulo: "Semana de gestión",
  tipo: "suspension",
  fechaInicio: dia,
  fechaFin: dia,
  suspendeClases: true,
  personalLabora: true,
  creadoPorId: "director",
  descripcion: null,
};

function prepararCalendario() {
  const repo = {
    findById: jest.fn().mockResolvedValue(gestion),
    create: jest.fn().mockResolvedValue({ ...gestion, tipo: "feriado", personalLabora: false }),
    update: jest.fn().mockResolvedValue({ ...gestion, tipo: "feriado", personalLabora: false }),
    eliminarSesionesPendientes: jest.fn().mockResolvedValue({ eliminadas: 1, firmadas: 1 }),
  };
  const service = new CalendarioService(
    repo as never,
    { findEnCurso: jest.fn().mockResolvedValue({ id: gestion.anioAcademicoId }) } as never,
    { log: jest.fn() } as never,
    { id: () => undefined } as never,
    catalogosFake(),
  );
  return { service, repo };
}

describe("Feriados del calendario", () => {
  it("al cambiar una suspensión a feriado desactiva la obligación de asistencia", async () => {
    const { service, repo } = prepararCalendario();

    await service.update(gestion.id, { tipo: "feriado" }, "director");

    expect(repo.update).toHaveBeenCalledWith(
      gestion.id,
      expect.objectContaining({ tipo: "feriado", suspendeClases: true, personalLabora: false }),
    );
    expect(repo.eliminarSesionesPendientes).toHaveBeenCalledWith(gestion.anioAcademicoId, dia, dia);
  });

  it("desactiva la jornada laboral aunque la API reciba personalLabora al registrar un feriado", async () => {
    const { service, repo } = prepararCalendario();

    await service.create(
      {
        titulo: "Feriado",
        tipo: "feriado",
        fechaInicio: dia,
        fechaFin: dia,
        personalLabora: true,
      },
      "director",
    );

    expect(repo.create).toHaveBeenCalledWith(
      expect.objectContaining({ suspendeClases: true, personalLabora: false }),
    );
  });

  it("permite indicar que el personal trabaja en una suspensión por semana de gestión", async () => {
    const { service, repo } = prepararCalendario();

    await service.update(gestion.id, { personalLabora: true }, "director");

    expect(repo.update).toHaveBeenCalledWith(
      gestion.id,
      expect.objectContaining({ tipo: "suspension", suspendeClases: true, personalLabora: true }),
    );
  });
});
