import { BadRequestException, ConflictException } from "@nestjs/common";
import type { AuditService } from "@/common/services/audit.service";
import { ClavesMarcadoService } from "@/features/credenciales/claves-marcado.service";
import type {
  ClavesMarcadoRepository,
  CredencialesRepository,
} from "@/features/credenciales/repositories";
import { hashVerificacion } from "@/features/credenciales/utils/clave-marcado.util";
import type { VariablesSistemaService } from "@/features/variables-sistema/variables-sistema.service";

describe("RF-007 V9: códigos de marcado del personal", () => {
  const repository = {
    personalSinClave: jest.fn(),
    contarPersonalSinCarne: jest.fn(),
    codigosUsados: jest.fn(),
    codigoDePersona: jest.fn(),
    esPersonal: jest.fn(),
    insertar: jest.fn(),
    guardar: jest.fn(),
  };
  const credenciales = { findActivaByPersonaId: jest.fn(), desbloquear: jest.fn() };
  const variables = { getValor: jest.fn() };
  const audit = { log: jest.fn() };
  const service = new ClavesMarcadoService(
    repository as unknown as ClavesMarcadoRepository,
    credenciales as unknown as CredencialesRepository,
    variables as unknown as VariablesSistemaService,
    audit as unknown as AuditService,
  );

  beforeEach(() => {
    jest.resetAllMocks();
    repository.codigosUsados.mockResolvedValue(new Set(["1111"]));
    repository.contarPersonalSinCarne.mockResolvedValue(2);
    repository.codigoDePersona.mockResolvedValue(null);
    repository.esPersonal.mockResolvedValue(true);
    credenciales.findActivaByPersonaId.mockResolvedValue({ id: "cred-1" });
    variables.getValor.mockImplementation((_c: string, porDefecto: string) =>
      Promise.resolve(porDefecto),
    );
  });

  it("genera la clave de quienes no la tienen y guarda la verificación cifrada", async () => {
    repository.personalSinClave.mockResolvedValue([
      { personaId: "p1", documento: "1", nombreCompleto: "Uno" },
      { personaId: "p2", documento: "2", nombreCompleto: "Dos" },
    ]);
    const { generadas, sinCarne } = await service.generarFaltantes("soporte");
    expect(sinCarne).toBe(2);
    expect(generadas).toHaveLength(2);
    expect(generadas[0].codigo).toMatch(/^\d{4}$/);
    expect(generadas[0].codigo).not.toBe(generadas[1].codigo);
    const [filas] = repository.insertar.mock.calls[0] as [Record<string, unknown>[]];
    expect(filas[0].verificacionHash).toBe(hashVerificacion("p1", generadas[0].verificacion));
    expect(JSON.stringify(filas)).not.toContain(`"${generadas[0].verificacion}"`);
  });

  it("sin pendientes no escribe nada", async () => {
    repository.personalSinClave.mockResolvedValue([]);
    await expect(service.generarFaltantes("soporte")).resolves.toEqual({
      generadas: [],
      sinCarne: 2,
    });
    expect(repository.insertar).not.toHaveBeenCalled();
  });

  it("cambia la clave, respeta lo indicado y levanta el bloqueo", async () => {
    await expect(
      service.asignar("p1", { codigo: "4821", verificacion: "l" }, "soporte"),
    ).resolves.toEqual({ codigo: "4821", verificacion: "L" });
    expect(credenciales.desbloquear).toHaveBeenCalledWith("cred-1");
  });

  it("sin código nuevo conserva el actual", async () => {
    repository.codigoDePersona.mockResolvedValue("1111");
    const clave = await service.asignar("p1", {}, "soporte");
    expect(clave.codigo).toBe("1111");
  });

  it("rechaza un código de otra persona, uno de largo distinto y a quien no es personal", async () => {
    await expect(service.asignar("p1", { codigo: "1111" }, "s")).rejects.toBeInstanceOf(
      ConflictException,
    );
    await expect(service.asignar("p1", { codigo: "482" }, "s")).rejects.toThrow("4 cifras");
    await expect(service.asignar("p1", { verificacion: "AB" }, "s")).rejects.toThrow("1 carácter");
    repository.esPersonal.mockResolvedValue(false);
    await expect(service.asignar("p1", {}, "s")).rejects.toBeInstanceOf(BadRequestException);
    expect(repository.guardar).not.toHaveBeenCalled();
  });
});
