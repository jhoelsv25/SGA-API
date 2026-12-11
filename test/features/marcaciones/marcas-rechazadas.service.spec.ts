import { BadRequestException } from "@nestjs/common";
import { AuditService } from "@/common/services/audit.service";
import {
  MarcacionesBiometricasRepository,
  MOTIVO_SIN_PERSONA,
} from "@/features/marcaciones/repositories/marcaciones-biometricas.repository";
import { MarcacionesBiometricasService } from "@/features/marcaciones/services/marcaciones-biometricas.service";
import { MarcasRechazadasService } from "@/features/marcaciones/services/marcas-rechazadas.service";

describe("MarcasRechazadasService", () => {
  const repo = {
    listarRechazadas: jest.fn(),
    resumenRechazadas: jest.fn(),
    reabrirSinPersona: jest.fn(),
    descartar: jest.fn(),
  };
  const procesador = { procesarPendientes: jest.fn() };
  const auditoria = { log: jest.fn() };
  let service: MarcasRechazadasService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new MarcasRechazadasService(
      repo as unknown as MarcacionesBiometricasRepository,
      procesador as unknown as MarcacionesBiometricasService,
      auditoria as unknown as AuditService,
    );
  });

  it("lista con los últimos 7 días por defecto y pagina", async () => {
    repo.listarRechazadas.mockResolvedValue({ datos: [], total: 51 });
    const r = await service.listar({ pagina: 2, limite: 25, codigo: " 12 " });
    const [filtro, pagina, limite] = repo.listarRechazadas.mock.calls[0] as [
      { desde: string; hasta: string; codigo?: string },
      number,
      number,
    ];
    const dias = (Date.parse(filtro.hasta) - Date.parse(filtro.desde)) / 86_400_000;
    expect(dias).toBe(6);
    expect(filtro.codigo).toBe("12");
    expect([pagina, limite]).toEqual([2, 25]);
    expect(r).toMatchObject({ total: 51, pagina: 2, limite: 25, totalPaginas: 3 });
  });

  it("rechaza un rango invertido", async () => {
    await expect(
      service.listar({ desde: "2026-12-02", hasta: "2026-12-01" }),
    ).rejects.toBeInstanceOf(BadRequestException);
    expect(repo.listarRechazadas).not.toHaveBeenCalled();
  });

  it("el resumen suma el total y conserva el orden del repositorio", async () => {
    repo.resumenRechazadas.mockResolvedValue({
      porMotivo: [
        { motivo: MOTIVO_SIN_PERSONA, total: 5 },
        { motivo: "rebote", total: 2 },
      ],
      porCodigo: [{ codigoUsuario: "SIM-001", total: 4, sinPersona: 4 }],
    });
    const r = await service.resumen({ desde: "2026-11-25", hasta: "2026-12-01" });
    expect(r.total).toBe(7);
    expect(r.porCodigo[0].codigoUsuario).toBe("SIM-001");
  });

  it("reprocesa: reabre las «sin persona», procesa y deja auditoría con quién lo pidió", async () => {
    repo.reabrirSinPersona.mockResolvedValue(3);
    procesador.procesarPendientes.mockResolvedValue({ procesadas: 3, rechazadas: 0, enEspera: 0 });
    const r = await service.reprocesar(
      { codigoUsuario: " 1024 ", relojSerie: "ZK-1" },
      "u1",
      "10.0.0.1",
    );
    expect(repo.reabrirSinPersona).toHaveBeenCalledWith("1024", "ZK-1");
    expect(r).toEqual({ reabiertas: 3, procesadas: 3, rechazadas: 0, enEspera: 0 });
    expect(auditoria.log).toHaveBeenCalledWith(
      expect.objectContaining({
        usuarioId: "u1",
        tabla: "marcaciones_biometricas",
        direccionIp: "10.0.0.1",
      }),
    );
  });

  it("es idempotente: repetir el reproceso no reabre nada", async () => {
    repo.reabrirSinPersona.mockResolvedValue(0);
    procesador.procesarPendientes.mockResolvedValue({ procesadas: 0, rechazadas: 0, enEspera: 0 });
    const r = await service.reprocesar({ codigoUsuario: "1024" }, "u1");
    expect(r.reabiertas).toBe(0);
  });

  it("descarta sin duplicar ids y audita motivo e ids", async () => {
    repo.descartar.mockResolvedValue(["a", "b"]);
    const r = await service.descartar({ ids: ["a", "b", "a"], motivo: " Prueba " }, "u1");
    expect(repo.descartar).toHaveBeenCalledWith(["a", "b"]);
    expect(r).toEqual({ descartadas: 2 });
    expect(auditoria.log).toHaveBeenCalledWith(
      expect.objectContaining({
        valorNuevo: { accion: "descartar", motivo: "Prueba", ids: ["a", "b"] },
      }),
    );
  });
});
