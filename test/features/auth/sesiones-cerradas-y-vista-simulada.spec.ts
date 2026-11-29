import { ForbiddenException, UnauthorizedException } from "@nestjs/common";
import type { ConfigService } from "@nestjs/config";
import type { Request } from "express";
import type { ClsService } from "nestjs-cls";
import { AuditService } from "@/common/services/audit.service";
import { CLAVE_ACTOR_REAL } from "@/common/utils/actor-real.util";
import type { CacheService } from "@/core/cache/cache.service";
import type { Database } from "@/core/database";
import type {
  AuthenticatedUser,
  JwtPayload,
} from "@/features/auth/interfaces/jwt-payload.interface";
import type { AuthRepository } from "@/features/auth/repositories/auth.repository";
import { impersonate } from "@/features/auth/services/auth/impersonate";
import type { AuthServiceCalls, AuthServiceDeps } from "@/features/auth/services/auth/deps";
import { JwtStrategy } from "@/features/auth/strategies/jwt.strategy";

const configuracion = {
  get: () => "secreto-de-prueba-con-longitud-suficiente-123456",
  getOrThrow: () => "secreto-de-prueba-con-longitud-suficiente-123456",
} as unknown as ConfigService;

function cacheEnMemoria(): CacheService {
  const datos = new Map<string, unknown>();
  return {
    get: (clave: string) => Promise.resolve(datos.get(clave) ?? null),
    set: (clave: string, valor: unknown) => Promise.resolve(Boolean(datos.set(clave, valor))),
    del: (clave: string) => Promise.resolve(datos.delete(clave)),
  } as unknown as CacheService;
}

const payload: JwtPayload = {
  sub: "u-1",
  username: "docente",
  roleId: "r-1",
  role: "Docente",
  personaId: "p-1",
};
const pedido = (token: string) =>
  ({ headers: { authorization: `Bearer ${token}` } }) as unknown as Request;

describe("Sesión cerrada con el usuario en caché (CP-RF001-31)", () => {
  const cerradas = new Set<string>();
  const repositorio = {
    validarJwtUsuario: jest.fn((_id: string, hash: string) =>
      Promise.resolve({
        sesionCerrada: cerradas.has(hash),
        usuario: { id: "u-1", nombreUsuario: "docente", estado: "activo", eliminadoEn: null },
        roles: [{ rolId: "r-1", nombre: "Docente" }],
      }),
    ),
  };

  it("se rechaza aunque otra sesión del mismo usuario haya vuelto a llenar la caché", async () => {
    const cache = cacheEnMemoria();
    const estrategia = new JwtStrategy(
      configuracion,
      repositorio as unknown as AuthRepository,
      cache,
    );
    await estrategia.validate(pedido("otra"), payload);
    // Cambio de contraseña desde "actual": se cierra "otra" y se borra la caché del usuario.
    const hashOtra = repositorio.validarJwtUsuario.mock.calls[0][1];
    cerradas.add(hashOtra);
    await cache.del("auth:jwt:u-1");
    await estrategia.validate(pedido("actual"), payload);

    await expect(estrategia.validate(pedido("otra"), payload)).rejects.toThrow(
      UnauthorizedException,
    );
  });

  it("una sesión ya comprobada no vuelve a consultar la base", async () => {
    repositorio.validarJwtUsuario.mockClear();
    const estrategia = new JwtStrategy(
      configuracion,
      repositorio as unknown as AuthRepository,
      cacheEnMemoria(),
    );
    await estrategia.validate(pedido("a"), payload);
    await estrategia.validate(pedido("b"), payload);
    await estrategia.validate(pedido("a"), payload);
    await estrategia.validate(pedido("b"), payload);

    expect(repositorio.validarJwtUsuario).toHaveBeenCalledTimes(2);
  });
});

describe("Vista simulada (RF-001 V4)", () => {
  const dependencias = () =>
    ({
      authRepository: { findUserById: () => Promise.resolve({ id: "destino" }) },
      sessionService: {
        generateAccessToken: () => "token",
        recordSession: () => Promise.resolve(),
        revokeSession: () => Promise.resolve(),
      },
    }) as unknown as AuthServiceDeps;
  const llamadas = (rolDestino: string) =>
    ({
      assertUserIsActive: () => undefined,
      resolveRoles: () => Promise.resolve([{ rolId: "r", nombre: rolDestino }]),
      buildUserRole: () =>
        Promise.resolve({
          userDto: {},
          modules: [],
          activeRole: { rolId: "r", nombre: rolDestino },
        }),
    }) as unknown as AuthServiceCalls;
  const actor = (role: string) => ({ id: "actor", username: "actor", role }) as AuthenticatedUser;

  it("CP-RF001-28: Soporte TI no ingresa como un Administrador", async () => {
    await expect(
      impersonate(dependencias(), llamadas("Administrador"), actor("Soporte TI"), {
        userId: "destino",
      }),
    ).rejects.toThrow(
      new ForbiddenException("Solo un Administrador puede ingresar como otro Administrador."),
    );
  });

  it.each([
    ["Administrador", "Administrador"],
    ["Soporte TI", "Docente"],
  ])("CP-RF001-29: %s sí ingresa como %s", async (rolActor, rolDestino) => {
    await expect(
      impersonate(dependencias(), llamadas(rolDestino), actor(rolActor), { userId: "destino" }),
    ).resolves.toEqual(expect.objectContaining({ accessToken: "token" }));
  });

  it("CP-RF001-30: la bitácora anota quién actuaba en realidad", async () => {
    const add = jest.fn().mockResolvedValue(undefined);
    const cls = {
      isActive: () => true,
      get: (clave: string) =>
        clave === CLAVE_ACTOR_REAL
          ? { userId: "actor", username: "soporte", role: "Soporte TI" }
          : undefined,
    } as unknown as ClsService;
    const servicio = new AuditService({} as Database, { add } as never, cls);

    await servicio.log({
      usuarioId: "destino",
      accion: "actualizar",
      tabla: "usuarios",
      valorNuevo: { estado: "activo" },
    });

    expect(add).toHaveBeenCalledWith(
      "registrar-evento",
      expect.objectContaining({
        usuarioId: "destino",
        valorNuevo: {
          estado: "activo",
          vistaSimuladaPor: { usuarioId: "actor", usuario: "soporte", rol: "Soporte TI" },
        },
      }),
      expect.anything(),
    );
  });
});
