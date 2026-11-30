import { BadRequestException, NotFoundException } from "@nestjs/common";
import type { AuditService } from "../../../src/common/services/audit.service";
import type { AuthenticatedUser } from "../../../src/features/auth/interfaces/jwt-payload.interface";
import type { NotificacionesService } from "../../../src/features/notificaciones/notificaciones.service";
import type { SolicitudAccesoFila } from "../../../src/features/solicitudes-acceso/interfaces";
import type { SolicitudesAccesoRepository } from "../../../src/features/solicitudes-acceso/repositories";
import { SolicitudesAccesoService } from "../../../src/features/solicitudes-acceso/solicitudes-acceso.service";

const ADMIN: AuthenticatedUser = {
  id: "u-admin",
  personaId: "p-admin",
  username: "admin",
  roleId: "r-admin",
  role: "Administrador",
};

const SOLICITUD_BASE: SolicitudAccesoFila = {
  id: "sol-1",
  tipo: "restablecer_contrasena",
  personaId: "p-est",
  usuarioId: "u-est",
  nombreCompleto: "ANGULO HUARCAYA, BASILIA",
  documento: "62252800",
  nombreUsuario: "14057149700018",
  estado: "pendiente",
  detalle: null,
  observacion: null,
  atendidoPorId: null,
  atendidoPorNombre: null,
  atendidoEn: null,
  creadoEn: "2026-11-29 22:00:00",
};

describe("SolicitudesAccesoService", () => {
  let service: SolicitudesAccesoService;
  let repository: jest.Mocked<SolicitudesAccesoRepository>;
  let notificaciones: jest.Mocked<NotificacionesService>;
  let audit: jest.Mocked<AuditService>;

  beforeEach(() => {
    repository = {
      findById: jest.fn(),
      findPendiente: jest.fn(),
      crear: jest.fn(),
      listar: jest.fn(),
      resolver: jest.fn(),
      usuariosAprobadores: jest.fn(),
    } as unknown as jest.Mocked<SolicitudesAccesoRepository>;

    notificaciones = {
      enviar: jest.fn().mockResolvedValue(undefined),
    } as unknown as jest.Mocked<NotificacionesService>;

    audit = {
      log: jest.fn().mockResolvedValue(undefined),
    } as unknown as jest.Mocked<AuditService>;

    service = new SolicitudesAccesoService(repository, notificaciones, audit);
  });

  it("registra solicitud nueva y notifica a los aprobadores", async () => {
    repository.findPendiente.mockResolvedValue(null);
    repository.crear.mockResolvedValue(SOLICITUD_BASE);
    repository.usuariosAprobadores.mockResolvedValue(["u-admin", "u-soporte"]);

    const res = await service.registrarSolicitud({
      tipo: "restablecer_contrasena",
      personaId: "p-est",
      usuarioId: "u-est",
    });

    expect(res.yaExistia).toBe(false);
    expect(repository.crear).toHaveBeenCalledTimes(1);
    expect(notificaciones.enviar).toHaveBeenCalledTimes(2);
    expect(audit.log).toHaveBeenCalledTimes(1);
  });

  it("evita duplicar solicitud si ya existe una pendiente del mismo tipo", async () => {
    repository.findPendiente.mockResolvedValue(SOLICITUD_BASE);

    const res = await service.registrarSolicitud({
      tipo: "restablecer_contrasena",
      personaId: "p-est",
      usuarioId: "u-est",
    });

    expect(res.yaExistia).toBe(true);
    expect(repository.crear).not.toHaveBeenCalled();
    expect(notificaciones.enviar).not.toHaveBeenCalled();
  });

  it("marca solicitud como atendida y audita el cambio", async () => {
    repository.findById.mockResolvedValue(SOLICITUD_BASE);
    repository.resolver.mockResolvedValue({ ...SOLICITUD_BASE, estado: "atendida" });

    const res = await service.resolver("sol-1", { estado: "atendida" }, ADMIN);

    expect(res.solicitud.estado).toBe("atendida");
    expect(repository.resolver).toHaveBeenCalledWith("sol-1", {
      estado: "atendida",
      observacion: null,
      atendidoPorId: ADMIN.id,
    });
    expect(audit.log).toHaveBeenCalledTimes(1);
  });

  it("rechaza resolver una solicitud inexistente o ya resuelta", async () => {
    repository.findById.mockResolvedValue(null);
    await expect(service.resolver("nope", { estado: "atendida" }, ADMIN)).rejects.toThrow(
      NotFoundException,
    );

    repository.findById.mockResolvedValue({ ...SOLICITUD_BASE, estado: "atendida" });
    await expect(service.resolver("sol-1", { estado: "rechazada" }, ADMIN)).rejects.toThrow(
      BadRequestException,
    );
  });
});
