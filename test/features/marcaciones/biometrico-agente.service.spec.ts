import { BiometricoService } from "@/features/biometrico/biometrico.service";
import { BiometricoRepository } from "@/features/biometrico/repositories";
import { MarcacionesBiometricasRepository } from "@/features/marcaciones/repositories";
import { BiometricoAgenteService } from "@/features/marcaciones/services/biometrico-agente.service";
import { MarcacionesBiometricasService } from "@/features/marcaciones/services/marcaciones-biometricas.service";

describe("BiometricoAgenteService", () => {
  const biometricoService = {
    obtenerProgramacion: jest.fn(),
    listarSincronizaciones: jest.fn(),
  } as unknown as BiometricoService;

  const biometricoRepository = {
    registrarSincronizacion: jest.fn(),
  } as unknown as BiometricoRepository;

  const crudasRepository = {
    insertarLote: jest.fn(),
  } as unknown as MarcacionesBiometricasRepository;

  const procesadorService = {
    procesarPendientes: jest.fn(),
  } as unknown as MarcacionesBiometricasService;

  let service: BiometricoAgenteService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new BiometricoAgenteService(
      biometricoService,
      biometricoRepository,
      crudasRepository,
      procesadorService,
    );
  });

  it("debe insertar lote, registrar la mayor fecha como ultimaMarca y procesar pendientes", async () => {
    (crudasRepository.insertarLote as jest.Mock).mockResolvedValue(2);
    (procesadorService.procesarPendientes as jest.Mock).mockResolvedValue({
      procesadas: 2,
      rechazadas: 0,
      enEspera: 0,
    });

    const resultado = await service.sincronizar({
      relojSerie: "ZK-001",
      equipo: "PC-PORTERIA",
      marcaciones: [
        { codigoUsuario: "101", fechaHora: "2026-11-29T07:45:00", tipoReloj: "entrada" },
        { codigoUsuario: "102", fechaHora: "2026-11-29 07:50:15" },
      ],
    });

    expect(crudasRepository.insertarLote).toHaveBeenCalledWith("ZK-001", [
      { codigoUsuario: "101", fechaHora: "2026-11-29 07:45:00", tipoReloj: "entrada" },
      { codigoUsuario: "102", fechaHora: "2026-11-29 07:50:15", tipoReloj: undefined },
    ]);
    expect(biometricoRepository.registrarSincronizacion).toHaveBeenCalledWith(
      "ZK-001",
      "2026-11-29 07:50:15",
      "PC-PORTERIA",
    );
    expect(procesadorService.procesarPendientes).toHaveBeenCalledTimes(1);
    expect(resultado).toEqual({
      relojSerie: "ZK-001",
      recibidas: 2,
      insertadas: 2,
      procesadas: 2,
      rechazadas: 0,
      enEspera: 0,
      ultimaMarca: "2026-11-29 07:50:15",
    });
  });

  it("debe respetar ultimaMarca explícita aunque el lote llegue vacío", async () => {
    (crudasRepository.insertarLote as jest.Mock).mockResolvedValue(0);
    (procesadorService.procesarPendientes as jest.Mock).mockResolvedValue({
      procesadas: 0,
      rechazadas: 0,
      enEspera: 0,
    });

    const resultado = await service.sincronizar({
      relojSerie: "ZK-001",
      ultimaMarca: "2026-11-29 08:00:00",
      marcaciones: [],
    });

    expect(biometricoRepository.registrarSincronizacion).toHaveBeenCalledWith(
      "ZK-001",
      "2026-11-29 08:00:00",
      null,
    );
    expect(resultado.ultimaMarca).toBe("2026-11-29 08:00:00");
    expect(resultado.recibidas).toBe(0);
  });
});
