import { CalendarioService } from "@/features/calendario/calendario.service";
import { catalogosFake } from "../../helpers/catalogos.fake";

/** RF-026, HU2: los formularios aceptan solo lo disponible en la tabla. */
describe("RF-026: tipo de evento del calendario", () => {
  const armar = () => {
    const repo = { create: jest.fn((d: object) => Promise.resolve({ id: "e", ...d })) };
    const anios = {
      findById: jest.fn().mockResolvedValue({ id: "a", estado: "en_curso", bimestres: [] }),
    };
    const service = new CalendarioService(
      repo as never,
      anios as never,
      { log: jest.fn() } as never,
      { id: () => "a" } as never,
      catalogosFake(),
    );
    return { service, repo };
  };
  const evento = { titulo: "X", fechaInicio: "2027-05-10", fechaFin: "2027-05-10" };

  it("rechaza un tipo que no está en la tabla sin guardar", async () => {
    const { service, repo } = armar();
    await expect(
      service.create({ ...evento, tipo: "simulacro", anioAcademicoId: "a" }, "u"),
    ).rejects.toThrow("Tipo de evento no válido. Valores permitidos: Feriado,");
    expect(repo.create).not.toHaveBeenCalled();
  });
});
