import { BadRequestException, NotFoundException } from "@nestjs/common";
import { FeriadosService } from "@/features/feriados/feriados.service";

const vigente = {
  id: "f-1",
  fecha: "2027-07-28",
  nombre: "Fiestas Patrias",
  ambito: "nacional",
  norma: "D. Leg. 713",
  vigente: true,
  motivoBaja: null,
  dadoDeBajaEn: null,
  dadoDeBajaPorId: null,
  creadoEn: "2026-12-12 00:00:00",
  actualizadoEn: "2026-12-12 00:00:00",
};

function preparar(fila: typeof vigente | null = vigente) {
  const repo = {
    listar: jest.fn().mockResolvedValue([vigente]),
    buscar: jest.fn().mockResolvedValue(fila),
    darDeBaja: jest.fn().mockResolvedValue(undefined),
    reactivar: jest.fn().mockResolvedValue(undefined),
  };
  const audit = { log: jest.fn() };
  return { service: new FeriadosService(repo as never, audit as never), repo, audit };
}

describe("Feriados nacionales (catálogo con baja lógica)", () => {
  it("lista los feriados de un año", async () => {
    const { service, repo } = preparar();
    await expect(service.listar(2027)).resolves.toHaveLength(1);
    expect(repo.listar).toHaveBeenCalledWith(2027);
  });

  it("rechaza un año inválido", () => {
    const { service } = preparar();
    expect(() => service.listar(Number("x"))).toThrow(BadRequestException);
  });

  it("da de baja con motivo y lo audita; no borra", async () => {
    const { service, repo, audit } = preparar();
    await service.darDeBaja("f-1", "  Trasladado por decreto ", "admin");
    expect(repo.darDeBaja).toHaveBeenCalledWith("f-1", "admin", "Trasladado por decreto");
    expect(audit.log).toHaveBeenCalledWith(
      expect.objectContaining({ tabla: "feriados", accion: "actualizar" }),
    );
  });

  it("exige el motivo de la baja", async () => {
    const { service, repo } = preparar();
    await expect(service.darDeBaja("f-1", "  ", "admin")).rejects.toThrow(BadRequestException);
    expect(repo.darDeBaja).not.toHaveBeenCalled();
  });

  it("no da de baja dos veces ni reactiva uno vigente", async () => {
    const { service } = preparar({ ...vigente, vigente: false });
    await expect(service.darDeBaja("f-1", "otra vez", "admin")).rejects.toThrow(
      BadRequestException,
    );
    const otro = preparar();
    await expect(otro.service.reactivar("f-1", "admin")).rejects.toThrow(BadRequestException);
  });

  it("reactiva uno dado de baja", async () => {
    const { service, repo } = preparar({ ...vigente, vigente: false });
    await service.reactivar("f-1", "admin");
    expect(repo.reactivar).toHaveBeenCalledWith("f-1");
  });

  it("avisa si el feriado no existe", async () => {
    const { service } = preparar(null);
    await expect(service.reactivar("nada", "admin")).rejects.toThrow(NotFoundException);
  });
});
