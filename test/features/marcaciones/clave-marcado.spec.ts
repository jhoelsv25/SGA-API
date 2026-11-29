import { BadRequestException, ForbiddenException, HttpException } from "@nestjs/common";
import { hashSha256 } from "@/common/utils";
import {
  esCodigoDeMarcado,
  generarCodigos,
  generarVerificacion,
  hashVerificacion,
} from "@/features/credenciales/utils/clave-marcado.util";
import {
  autenticarCredencial,
  identificarCodigoEnKiosko,
} from "@/features/marcaciones/services/marcaciones/marcar-en-kiosko";
import type { MarcacionesServiceDeps } from "@/features/marcaciones/services/marcaciones/deps";

const docente = {
  personaId: "per-doc",
  nombres: "Luis",
  nombreCompleto: "Rojas Vega, Luis",
  fotoUrl: null,
  tipoPersona: "docentes",
  estudianteId: null,
  vigente: true,
};

function credencial(cambios: Record<string, unknown> = {}) {
  return {
    id: "cred-1",
    personaId: "per-doc",
    pinHash: hashSha256("1234"),
    verificacionHash: hashVerificacion("per-doc", "L"),
    longitudVerificacion: 1,
    activa: true,
    venceEn: null,
    intentosFallidos: 0,
    segundosBloqueo: 0,
    ...cambios,
  };
}

describe("RF-010 V9: marcar con código y verificación", () => {
  const repository = {
    findCredencialPorCodigo: jest.fn(),
    findCredencialPorClaveMarcado: jest.fn(),
    findPersonaParaMarcar: jest.fn(),
    registrarPinFallido: jest.fn(),
    limpiarIntentosPin: jest.fn(),
  };
  const variablesService = { getValor: jest.fn() };
  const equiposService = { validarKiosko: jest.fn() };
  const deps = {
    repository,
    variablesService,
    equiposService,
  } as unknown as MarcacionesServiceDeps;

  beforeEach(() => {
    jest.resetAllMocks();
    repository.findCredencialPorClaveMarcado.mockResolvedValue(credencial());
    repository.findCredencialPorCodigo.mockResolvedValue(credencial());
    repository.findPersonaParaMarcar.mockResolvedValue(docente);
    repository.registrarPinFallido.mockResolvedValue(0);
    variablesService.getValor.mockImplementation((_c: string, porDefecto: string) =>
      Promise.resolve(porDefecto),
    );
    equiposService.validarKiosko.mockResolvedValue({
      equipo: { id: "k1", proposito: "marcacion", usuariosPermitidos: "docentes" },
    });
  });

  it("acepta el código con su verificación, sin distinguir mayúsculas", async () => {
    const { persona } = await autenticarCredencial(deps, "4821", "l");
    expect(persona.personaId).toBe("per-doc");
    expect(repository.findCredencialPorClaveMarcado).toHaveBeenCalledWith("4821");
    expect(repository.findCredencialPorCodigo).not.toHaveBeenCalled();
  });

  it("con el código no sirve el PIN y el fallo cuenta para el bloqueo", async () => {
    await expect(autenticarCredencial(deps, "4821", "1234")).rejects.toThrow(
      new BadRequestException("Código o verificación incorrectos."),
    );
    expect(repository.registrarPinFallido).toHaveBeenCalledWith("cred-1");
  });

  it("la clave bloqueada no se prueba", async () => {
    repository.findCredencialPorClaveMarcado.mockResolvedValue(credencial({ segundosBloqueo: 60 }));
    await expect(autenticarCredencial(deps, "4821", "L")).rejects.toBeInstanceOf(HttpException);
    expect(repository.registrarPinFallido).not.toHaveBeenCalled();
  });

  it("un código que nadie tiene se rechaza", async () => {
    repository.findCredencialPorClaveMarcado.mockResolvedValue(null);
    await expect(autenticarCredencial(deps, "999", "L")).rejects.toThrow(
      "Código o verificación incorrectos.",
    );
  });

  it("con carné o DNI sirven la verificación y, mientras conviven, el PIN", async () => {
    await expect(autenticarCredencial(deps, "CR-70123456", "L")).resolves.toBeDefined();
    await expect(autenticarCredencial(deps, "70123456", "1234")).resolves.toBeDefined();
  });

  it("apagado el PIN del personal, solo vale la verificación", async () => {
    variablesService.getValor.mockResolvedValue("false");
    await expect(autenticarCredencial(deps, "70123456", "1234")).rejects.toBeInstanceOf(
      ForbiddenException,
    );
    await expect(autenticarCredencial(deps, "70123456", "L")).resolves.toBeDefined();
  });

  it("apagado el PIN del personal, el estudiante sigue con su PIN", async () => {
    variablesService.getValor.mockResolvedValue("false");
    repository.findCredencialPorCodigo.mockResolvedValue(credencial({ verificacionHash: null }));
    repository.findPersonaParaMarcar.mockResolvedValue({
      ...docente,
      tipoPersona: "estudiantes",
      estudianteId: "est-1",
    });
    await expect(autenticarCredencial(deps, "CR-1", "1234")).resolves.toBeDefined();
  });

  it("antes de la verificación muestra nombre y función", async () => {
    await expect(identificarCodigoEnKiosko(deps, "tok", "4821")).resolves.toEqual({
      nombreCompleto: "Rojas Vega, Luis",
      funcion: "Docente",
      fotoUrl: null,
      longitudVerificacion: 1,
    });
  });

  it("no identifica a partir del carné ni del DNI", async () => {
    await expect(identificarCodigoEnKiosko(deps, "tok", "70123456")).rejects.toThrow(
      "Código incorrecto.",
    );
    expect(repository.findCredencialPorClaveMarcado).not.toHaveBeenCalled();
  });

  it("no identifica en un kiosko que no es para esa persona", async () => {
    equiposService.validarKiosko.mockResolvedValue({
      equipo: { id: "k1", proposito: "marcacion", usuariosPermitidos: "estudiantes" },
    });
    await expect(identificarCodigoEnKiosko(deps, "tok", "4821")).rejects.toThrow(
      "Este kiosko no es para su tipo de usuario.",
    );
  });

  it("genera códigos distintos, libres y con las cifras pedidas", () => {
    const usados = new Set(["100", "101"]);
    const codigos = generarCodigos(3, 898, usados)!;
    expect(new Set(codigos).size).toBe(898);
    expect(codigos.every((c) => /^\d{3}$/.test(c) && !usados.has(c))).toBe(true);
    expect(generarCodigos(3, 899, usados)).toBeNull();
    expect(generarVerificacion(2)).toMatch(/^[A-Z]{2}$/);
    expect(esCodigoDeMarcado("4821")).toBe(true);
    expect(esCodigoDeMarcado("70123456")).toBe(false);
  });
});
