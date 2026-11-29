import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import type { Server } from "socket.io";
import { ChatAulaGateway } from "@/features/aula-virtual/gateways/chat-aula.gateway";
import type { MensajeChatFila } from "@/features/aula-virtual/interfaces";
import type { AulaVirtualRepository } from "@/features/aula-virtual/repositories";
import type { AuthRepository } from "@/features/auth/repositories/auth.repository";

type Middleware = (cliente: unknown, siguiente: (error?: Error) => void) => void;

describe("RF-017: chat en vivo del curso", () => {
  const sesionCerrada = jest.fn();
  const authRepository = {
    isSessionClosed: sesionCerrada,
    findUserById: jest.fn().mockResolvedValue({
      id: "u-est",
      nombreUsuario: "est",
      estado: "activo",
      eliminadoEn: null,
      personaId: "per-est",
    }),
    findUserRoles: jest.fn().mockResolvedValue([{ rolId: "r-est", nombre: "Estudiante" }]),
  };
  const aulaRepository = {
    findCurso: jest.fn().mockResolvedValue({ id: "cs-1", seccionId: "sec-1" }),
    usuariosConMatriculaActiva: jest.fn().mockResolvedValue(["u-est"]),
    obtenerDocenteUsuarioId: jest.fn().mockResolvedValue("u-doc"),
  };
  const gateway = new ChatAulaGateway(
    {
      verifyAsync: jest.fn().mockResolvedValue({ sub: "u-est", roleId: "r-est" }),
    } as unknown as JwtService,
    { get: () => "secreto-de-prueba-suficientemente-largo-123456" } as unknown as ConfigService,
    authRepository as unknown as AuthRepository,
    aulaRepository as unknown as AulaVirtualRepository,
  );

  const conectar = async () => {
    let middleware: Middleware | undefined;
    gateway.afterInit({ use: (fn: Middleware) => (middleware = fn) } as unknown as Server);
    const cliente = { handshake: { auth: { token: "token" }, headers: {} }, data: {} };
    const error = await new Promise<Error | undefined>((resolve) => middleware!(cliente, resolve));
    return { cliente, error };
  };

  it("deja al usuario identificado antes de aceptar la conexión", async () => {
    sesionCerrada.mockResolvedValue(false);

    const { cliente, error } = await conectar();

    expect(error).toBeUndefined();
    expect(cliente.data).toMatchObject({ user: { id: "u-est", role: "Estudiante" } });
  });

  it("rechaza una sesión cerrada", async () => {
    sesionCerrada.mockResolvedValue(true);

    const { error } = await conectar();

    expect(error?.message).toBe("No autorizado");
  });

  it("entrega solo a participantes vigentes y saca al resto de la sala", async () => {
    const socket = (id: string, role: string) => ({
      data: { user: { id, role } },
      emit: jest.fn(),
      leave: jest.fn(),
    });
    const sockets = {
      estudiante: socket("u-est", "Estudiante"),
      docente: socket("u-doc", "Docente"),
      director: socket("u-dir", "Director"),
      retirado: socket("u-ret", "Estudiante"),
    };
    gateway.server = {
      in: () => ({ fetchSockets: () => Promise.resolve(Object.values(sockets)) }),
    } as unknown as Server;

    await gateway.emitirNuevoMensaje("cs-1", { id: "m1" } as MensajeChatFila);

    for (const vigente of [sockets.estudiante, sockets.docente, sockets.director]) {
      expect(vigente.emit).toHaveBeenCalledWith("chat:nuevo_mensaje", { id: "m1" });
    }
    expect(sockets.retirado.emit).not.toHaveBeenCalled();
    expect(sockets.retirado.leave).toHaveBeenCalledWith("curso_cs-1");
  });
});
