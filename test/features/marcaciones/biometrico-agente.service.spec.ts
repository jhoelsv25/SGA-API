import { UsuariosRelojService } from "@/features/biometrico/usuarios-reloj.service";
import { ForbiddenException, NotFoundException } from "@nestjs/common";
import { AuditService } from "@/common/services/audit.service";
import { EquiposAccesoRepository } from "@/features/equipos-acceso/repositories/equipos-acceso.repository";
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

  const equiposRepository = {
    findUsuarioPorCuenta: jest.fn(),
    findPorUsuarioYHash: jest.fn(),
    crearSolicitud: jest.fn(),
    registrarUltimoAcceso: jest.fn(),
  } as unknown as EquiposAccesoRepository;

  const auditService = { log: jest.fn() } as unknown as AuditService;

  let service: BiometricoAgenteService;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new BiometricoAgenteService(
      biometricoService,
      biometricoRepository,
      crudasRepository,
      procesadorService,
      equiposRepository,
      auditService,
      {} as UsuariosRelojService,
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

describe("BiometricoAgenteService — aprobación del equipo", () => {
  const repo = {
    findUsuarioPorCuenta: jest.fn(),
    findPorUsuarioYHash: jest.fn(),
    crearSolicitud: jest.fn(),
    registrarUltimoAcceso: jest.fn(),
  };
  const auditoria = { log: jest.fn() };
  let service: BiometricoAgenteService;

  const dto = {
    cuenta: "biometrico",
    equipoHash: "abc",
    nombre: "PC reloj",
    plataforma: "Windows",
  };

  beforeEach(() => {
    jest.clearAllMocks();
    service = new BiometricoAgenteService(
      {} as BiometricoService,
      {} as BiometricoRepository,
      {} as MarcacionesBiometricasRepository,
      {} as MarcacionesBiometricasService,
      repo as unknown as EquiposAccesoRepository,
      auditoria as unknown as AuditService,
      {} as UsuariosRelojService,
    );
  });

  it("registra la solicitud pendiente y deja auditoría", async () => {
    repo.findUsuarioPorCuenta.mockResolvedValue({ id: "u1", estado: "activo", eliminado: false });
    repo.crearSolicitud.mockResolvedValue({
      equipo: { id: "e1", estado: 1, vigenteHasta: null },
      creada: true,
    });
    await expect(service.solicitarEquipo(dto, "10.0.0.2")).resolves.toEqual({
      estado: "pendiente",
      vigenteHasta: null,
    });
    expect(auditoria.log).toHaveBeenCalledTimes(1);
  });

  it("es idempotente: repetir la solicitud no crea ni audita de nuevo", async () => {
    repo.findUsuarioPorCuenta.mockResolvedValue({ id: "u1", estado: "activo", eliminado: false });
    repo.crearSolicitud.mockResolvedValue({
      equipo: { id: "e1", estado: 2, vigenteHasta: "2027-01-01T00:00:00Z" },
      creada: false,
    });
    await expect(service.solicitarEquipo(dto)).resolves.toEqual({
      estado: "aprobado",
      vigenteHasta: "2027-01-01T00:00:00Z",
    });
    expect(auditoria.log).not.toHaveBeenCalled();
  });

  it("cuenta inexistente → 404; inactiva o eliminada → 403", async () => {
    repo.findUsuarioPorCuenta.mockResolvedValueOnce(null);
    await expect(service.solicitarEquipo(dto)).rejects.toBeInstanceOf(NotFoundException);
    repo.findUsuarioPorCuenta.mockResolvedValueOnce({
      id: "u1",
      estado: "inactivo",
      eliminado: false,
    });
    await expect(service.solicitarEquipo(dto)).rejects.toBeInstanceOf(ForbiddenException);
    repo.findUsuarioPorCuenta.mockResolvedValueOnce({
      id: "u1",
      estado: "activo",
      eliminado: true,
    });
    await expect(service.estadoEquipo("biometrico", "abc")).rejects.toBeInstanceOf(
      ForbiddenException,
    );
    expect(repo.crearSolicitud).not.toHaveBeenCalled();
  });

  it("consulta el estado, traduce revocado y actualiza el último acceso", async () => {
    repo.findUsuarioPorCuenta.mockResolvedValue({ id: "u1", estado: "activo", eliminado: false });
    repo.findPorUsuarioYHash.mockResolvedValue({ id: "e1", estado: 4, vigenteHasta: null });
    await expect(service.estadoEquipo("biometrico", " abc ")).resolves.toEqual({
      estado: "revocado",
      vigenteHasta: null,
    });
    expect(repo.findPorUsuarioYHash).toHaveBeenCalledWith("u1", "abc");
    expect(repo.registrarUltimoAcceso).toHaveBeenCalledWith("e1");
  });

  it("estado de un equipo sin solicitud → 404", async () => {
    repo.findUsuarioPorCuenta.mockResolvedValue({ id: "u1", estado: "activo", eliminado: false });
    repo.findPorUsuarioYHash.mockResolvedValue(null);
    await expect(service.estadoEquipo("biometrico", "zzz")).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });
});

describe("Idempotencia de los lotes de /sincronizar", () => {
  it("reenviar las mismas marcas no duplica: la segunda vez inserta 0", async () => {
    // Réplica del índice único (reloj, código, fecha) de marcaciones_biometricas con onConflictDoNothing.
    const guardadas = new Set<string>();
    const crudas = {
      insertarLote: jest.fn(
        (reloj: string, items: { codigoUsuario: string; fechaHora: string }[]) => {
          let nuevas = 0;
          for (const i of items) {
            const k = `${reloj}|${i.codigoUsuario}|${i.fechaHora}`;
            if (!guardadas.has(k)) {
              guardadas.add(k);
              nuevas++;
            }
          }
          return Promise.resolve(nuevas);
        },
      ),
    };
    const service = new BiometricoAgenteService(
      {} as BiometricoService,
      { registrarSincronizacion: jest.fn() } as unknown as BiometricoRepository,
      crudas as unknown as MarcacionesBiometricasRepository,
      {
        procesarPendientes: jest
          .fn()
          .mockResolvedValue({ procesadas: 0, rechazadas: 0, enEspera: 0 }),
      } as unknown as MarcacionesBiometricasService,
      {} as EquiposAccesoRepository,
      {} as AuditService,
      {} as UsuariosRelojService,
    );
    const lote = {
      relojSerie: "ZK-1",
      marcaciones: [
        { codigoUsuario: "1", fechaHora: "2026-11-29 07:45:12" },
        { codigoUsuario: "2", fechaHora: "2026-11-29T07:46:00" },
      ],
    };
    const primera = await service.sincronizar(lote);
    const segunda = await service.sincronizar(lote);
    expect(primera.insertadas).toBe(2);
    expect(segunda.insertadas).toBe(0);
    expect(segunda.recibidas).toBe(2);
    expect(guardadas.size).toBe(2);
  });
});
