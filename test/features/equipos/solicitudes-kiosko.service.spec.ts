import { crearKioskoDePrueba } from "../../helpers/kiosko-firma";
import { BadRequestException, HttpException } from "@nestjs/common";
import { AuditService } from "@/common/services/audit.service";
import { EquiposRepository } from "@/features/equipos/repositories/equipos.repository";
import { SolicitudesKioskoRepository } from "@/features/equipos/repositories/solicitudes-kiosko.repository";
import {
  codigoDeEquipo,
  SolicitudesKioskoService,
} from "@/features/equipos/solicitudes-kiosko.service";

describe("SolicitudesKioskoService", () => {
  const { llavePublica } = crearKioskoDePrueba();
  const solicitud = {
    id: "solicitud-id",
    codigo: "KSK-0000-0000",
    secretoHash: "hash-del-navegador",
    estado: 1,
    equipoId: null as string | null,
  };
  let solicitudes: Record<string, jest.Mock>;
  let equipos: Record<string, jest.Mock>;
  let service: SolicitudesKioskoService;
  const audit = { log: jest.fn() };

  beforeEach(() => {
    solicitudes = {
      findAll: jest.fn(),
      findById: jest.fn().mockResolvedValue(solicitud),
      findBySecretoHash: jest.fn().mockResolvedValue(null),
      contarPendientesActivas: jest.fn().mockResolvedValue(0),
      crear: jest.fn(),
      registrarConsulta: jest.fn(),
      reabrir: jest.fn(),
      resolver: jest.fn(),
      renombrar: jest.fn(),
      existeNombre: jest.fn().mockResolvedValue(false),
      numeroDe: jest.fn().mockResolvedValue(3),
    };
    equipos = {
      findById: jest.fn().mockResolvedValue({ id: "equipo-id", activo: true }),
      findByTokenHash: jest.fn().mockResolvedValue(null),
      authorize: jest.fn(),
      revocar: jest.fn(),
    };
    service = new SolicitudesKioskoService(
      solicitudes as unknown as SolicitudesKioskoRepository,
      equipos as unknown as EquiposRepository,
      audit as unknown as AuditService,
    );
  });

  it("al revocar, quita la clave del kiosko y marca la solicitud", async () => {
    solicitudes.findById.mockResolvedValue({
      ...solicitud,
      estado: 2,
      equipoId: "equipo-id",
      secretoHash: "huella",
    });

    await service.revocar("solicitud-id", "actor");

    expect(equipos.revocar).toHaveBeenCalledWith("equipo-id", "huella");
    expect(solicitudes.resolver).toHaveBeenCalledWith("solicitud-id", 4, "actor", null);
  });

  it("no revoca lo que no está aprobado", async () => {
    solicitudes.findById.mockResolvedValue({ ...solicitud, estado: 1 });
    await expect(service.revocar("solicitud-id", "actor")).rejects.toThrow(
      "Solo se puede revocar un kiosko aprobado.",
    );
    expect(equipos.revocar).not.toHaveBeenCalled();
  });

  it("identifica la computadora por su nombre o, sin él, por su número", async () => {
    solicitudes.findBySecretoHash.mockResolvedValue({
      ...solicitud,
      codigo: "KSK-1",
      nombre: null,
    });
    await expect(service.computadoraDe(llavePublica)).resolves.toEqual({
      nombre: "Kiosko 3",
      codigo: "KSK-1",
    });

    solicitudes.findBySecretoHash.mockResolvedValue({ codigo: "KSK-1", nombre: "PC puerta" });
    await expect(service.computadoraDe(llavePublica)).resolves.toMatchObject({
      nombre: "PC puerta",
    });
  });

  it("al renombrar conserva el código y deja el cambio en la bitácora", async () => {
    solicitudes.findById.mockResolvedValue({ ...solicitud, codigo: "KSK-1", nombre: "Antes" });

    await service.renombrar("solicitud-id", "Después", "actor");

    expect(audit.log).toHaveBeenCalledWith(
      expect.objectContaining({
        valorAnterior: { codigo: "KSK-1", nombre: "Antes" },
        valorNuevo: { codigo: "KSK-1", nombre: "Después" },
      }),
    );
  });

  it("no admite dos kioskos con el mismo nombre", async () => {
    solicitudes.existeNombre.mockResolvedValue(true);
    await expect(service.renombrar("solicitud-id", "PC puerta", "actor")).rejects.toThrow(
      "Otro kiosko ya tiene ese nombre.",
    );
    expect(solicitudes.renombrar).not.toHaveBeenCalled();
  });

  it("entrega un código estable y guarda solo la huella de la llave", async () => {
    const primera = await service.registrar(llavePublica);
    const segunda = await service.registrar(llavePublica);

    expect(primera.codigo).toMatch(/^KSK-[0-9A-F]{4}-[0-9A-F]{4}$/);
    expect(segunda.codigo).toBe(primera.codigo);
    const [codigo, hash] = solicitudes.crear.mock.calls[0] as [string, string];
    expect(hash).not.toBe(llavePublica);
    expect(codigo).toBe(codigoDeEquipo(hash));
  });

  it("informa al equipo su número por orden de llegada", async () => {
    await expect(service.registrar(llavePublica)).resolves.toMatchObject({ numero: 3 });
  });

  it("frena nuevas solicitudes al llegar al tope de pendientes", async () => {
    solicitudes.contarPendientesActivas.mockResolvedValue(20);

    await expect(service.registrar(llavePublica)).rejects.toThrow(HttpException);
    expect(solicitudes.crear).not.toHaveBeenCalled();
  });

  it("al aprobar, vincula el hash del navegador como clave del kiosko", async () => {
    await service.aprobar("solicitud-id", "equipo-id", "admin-id");

    expect(equipos.authorize).toHaveBeenCalledWith("equipo-id", "hash-del-navegador", "admin-id");
    expect(solicitudes.resolver).toHaveBeenCalledWith("solicitud-id", 2, "admin-id", "equipo-id");
  });

  it("no aprueba sobre un equipo desactivado", async () => {
    equipos.findById.mockResolvedValue({ id: "equipo-id", activo: false });

    await expect(service.aprobar("solicitud-id", "equipo-id", "admin-id")).rejects.toThrow(
      BadRequestException,
    );
    expect(equipos.authorize).not.toHaveBeenCalled();
  });

  it("solo rechaza solicitudes pendientes", async () => {
    solicitudes.findById.mockResolvedValue({ ...solicitud, estado: 2 });

    await expect(service.rechazar("solicitud-id", "admin-id")).rejects.toThrow(BadRequestException);
  });

  it("reabre la solicitud si el kiosko se reasignó a otro navegador", async () => {
    solicitudes.findBySecretoHash.mockResolvedValue({
      ...solicitud,
      estado: 2,
      equipoId: "equipo-id",
    });

    await expect(service.registrar(llavePublica)).resolves.toMatchObject({ estado: 1 });
    expect(solicitudes.reabrir).toHaveBeenCalledWith("solicitud-id");
  });
});
