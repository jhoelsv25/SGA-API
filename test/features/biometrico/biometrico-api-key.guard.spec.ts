import { ExecutionContext, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import type { VariablesSistemaService } from "@/features/variables-sistema/variables-sistema.service";
import {
  BiometricoApiKeyGuard,
  HEADER_BIOMETRICO_KEY,
} from "@/features/biometrico/guards/biometrico-api-key.guard";

function crearContexto(headers: Record<string, string | undefined>): ExecutionContext {
  return {
    switchToHttp: () => ({
      getRequest: () => ({ headers }),
    }),
  } as unknown as ExecutionContext;
}

const variables = (activa: boolean): VariablesSistemaService =>
  ({ isActiva: jest.fn().mockResolvedValue(activa) }) as unknown as VariablesSistemaService;
const config = (clave: string | undefined): ConfigService =>
  ({ get: jest.fn().mockReturnValue(clave) }) as unknown as ConfigService;

describe("BiometricoApiKeyGuard", () => {
  it("con la variable biometrico.agente_habilitado apagada rechaza aunque la clave sea correcta", async () => {
    const guard = new BiometricoApiKeyGuard(config("clave-secreta-biometrico"), variables(false));
    await expect(
      guard.canActivate(crearContexto({ [HEADER_BIOMETRICO_KEY]: "clave-secreta-biometrico" })),
    ).rejects.toThrow("deshabilitada");
  });

  it("debe rechazar si BIOMETRICO_API_KEY no está configurada", async () => {
    const guard = new BiometricoApiKeyGuard(config(undefined), variables(true));
    await expect(
      guard.canActivate(crearContexto({ [HEADER_BIOMETRICO_KEY]: "abc" })),
    ).rejects.toThrow(UnauthorizedException);
  });

  it("debe rechazar si la cabecera x-biometrico-key falta o es incorrecta", async () => {
    const guard = new BiometricoApiKeyGuard(config("clave-secreta-biometrico"), variables(true));
    await expect(guard.canActivate(crearContexto({}))).rejects.toThrow(UnauthorizedException);
    await expect(
      guard.canActivate(crearContexto({ [HEADER_BIOMETRICO_KEY]: "clave-incorrecta" })),
    ).rejects.toThrow(UnauthorizedException);
  });

  it("habilitado y con la clave correcta, autoriza", async () => {
    const guard = new BiometricoApiKeyGuard(config("clave-secreta-biometrico"), variables(true));
    await expect(
      guard.canActivate(crearContexto({ [HEADER_BIOMETRICO_KEY]: "clave-secreta-biometrico" })),
    ).resolves.toBe(true);
  });
});
