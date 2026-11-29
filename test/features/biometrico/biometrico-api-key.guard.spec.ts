import { ExecutionContext, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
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

describe("BiometricoApiKeyGuard", () => {
  it("debe rechazar si BIOMETRICO_API_KEY no está configurada", () => {
    const configService = { get: jest.fn().mockReturnValue(undefined) } as unknown as ConfigService;
    const guard = new BiometricoApiKeyGuard(configService);

    expect(() => guard.canActivate(crearContexto({ [HEADER_BIOMETRICO_KEY]: "abc" }))).toThrow(
      UnauthorizedException,
    );
  });

  it("debe rechazar si la cabecera x-biometrico-key falta o es incorrecta", () => {
    const configService = {
      get: jest.fn().mockReturnValue("clave-secreta-biometrico"),
    } as unknown as ConfigService;
    const guard = new BiometricoApiKeyGuard(configService);

    expect(() => guard.canActivate(crearContexto({}))).toThrow(UnauthorizedException);
    expect(() =>
      guard.canActivate(crearContexto({ [HEADER_BIOMETRICO_KEY]: "clave-incorrecta" })),
    ).toThrow(UnauthorizedException);
  });

  it("debe autorizar si la cabecera x-biometrico-key coincide con BIOMETRICO_API_KEY", () => {
    const configService = {
      get: jest.fn().mockReturnValue("clave-secreta-biometrico"),
    } as unknown as ConfigService;
    const guard = new BiometricoApiKeyGuard(configService);

    expect(
      guard.canActivate(crearContexto({ [HEADER_BIOMETRICO_KEY]: "clave-secreta-biometrico" })),
    ).toBe(true);
  });
});
