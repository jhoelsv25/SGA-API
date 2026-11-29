import { PendientesProyectoService } from "@/features/pendientes-proyecto/pendientes-proyecto.service";
import type { PendientesProyectoRepository } from "@/features/pendientes-proyecto/repositories";
import type { AuditService } from "@/common/services/audit.service";

describe("Pendientes del proyecto", () => {
  const fila = { id: "p1", estado: "pendiente", respuesta: null };
  let repo: Record<"buscarPorId" | "existeCodigo" | "crear" | "actualizar", jest.Mock>;
  let audit: { log: jest.Mock };
  let service: PendientesProyectoService;

  beforeEach(() => {
    repo = {
      buscarPorId: jest.fn().mockResolvedValue(fila),
      existeCodigo: jest.fn().mockResolvedValue(false),
      crear: jest.fn().mockResolvedValue(fila),
      actualizar: jest.fn().mockResolvedValue({ ...fila, estado: "resuelto" }),
    };
    audit = { log: jest.fn() };
    service = new PendientesProyectoService(
      repo as unknown as PendientesProyectoRepository,
      audit as unknown as AuditService,
    );
  });

  it("anota un pendiente y lo deja en la bitácora", async () => {
    await service.crear({ titulo: "Probar el reloj", responsable: "Soporte TI" }, "u1");
    expect(repo.crear).toHaveBeenCalledWith(
      expect.objectContaining({ codigo: null, responsable: "Soporte TI" }),
    );
    expect(audit.log).toHaveBeenCalledWith(expect.objectContaining({ accion: "crear" }));
  });

  it("rechaza un código repetido", async () => {
    repo.existeCodigo.mockResolvedValue(true);
    await expect(
      service.crear({ codigo: "P-99", titulo: "Otro", responsable: "Dirección" }, "u1"),
    ).rejects.toThrow("Ya existe un pendiente con ese código.");
    expect(repo.crear).not.toHaveBeenCalled();
  });

  it("no cierra un pendiente sin respuesta", async () => {
    await expect(service.actualizar("p1", { estado: "resuelto" }, "u1")).rejects.toThrow(
      "Escribe la respuesta o el motivo",
    );
    expect(repo.actualizar).not.toHaveBeenCalled();
  });

  it("cierra el pendiente con su respuesta", async () => {
    await service.actualizar("p1", { estado: "resuelto", respuesta: "Confirmado" }, "u1");
    expect(audit.log).toHaveBeenCalledWith(
      expect.objectContaining({ accion: "actualizar", registroId: "p1" }),
    );
  });

  it("avisa si el pendiente no existe", async () => {
    repo.buscarPorId.mockResolvedValue(null);
    await expect(service.actualizar("x", {}, "u1")).rejects.toThrow("No se encontró el pendiente.");
  });
});
