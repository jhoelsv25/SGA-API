import { Injectable, Logger } from "@nestjs/common";
import { BiometricoService } from "../../biometrico/biometrico.service";
import type {
  ProgramacionResponseDto,
  SincronizacionRelojResponseDto,
  SincronizarBiometricoDto,
  SincronizarBiometricoResponseDto,
} from "../../biometrico/dto";
import { BiometricoRepository } from "../../biometrico/repositories";
import { MarcacionesBiometricasRepository } from "../repositories";
import { MarcacionesBiometricasService } from "./marcaciones-biometricas.service";

function normalizarFechaHoraReloj(valor: string): string {
  return valor.trim().replace("T", " ");
}

/**
 * Servicio que atiende al programa de escritorio `SGA-NET-BIOMETRICO` por HTTPS,
 * reemplazando el acceso directo a PostgreSQL.
 */
@Injectable()
export class BiometricoAgenteService {
  private readonly logger = new Logger(BiometricoAgenteService.name);

  constructor(
    private readonly biometricoService: BiometricoService,
    private readonly biometricoRepository: BiometricoRepository,
    private readonly crudasRepository: MarcacionesBiometricasRepository,
    private readonly procesadorService: MarcacionesBiometricasService,
  ) {}

  obtenerProgramacion(): Promise<ProgramacionResponseDto> {
    return this.biometricoService.obtenerProgramacion();
  }

  listarSincronizaciones(): Promise<SincronizacionRelojResponseDto[]> {
    return this.biometricoService.listarSincronizaciones();
  }

  async sincronizar(dto: SincronizarBiometricoDto): Promise<SincronizarBiometricoResponseDto> {
    const relojSerie = dto.relojSerie.trim();
    const equipo = dto.equipo?.trim() || null;

    const normalizadas = dto.marcaciones.map((item) => ({
      codigoUsuario: item.codigoUsuario.trim(),
      fechaHora: normalizarFechaHoraReloj(item.fechaHora),
      tipoReloj: item.tipoReloj?.trim() || undefined,
    }));

    const insertadas = await this.crudasRepository.insertarLote(relojSerie, normalizadas);

    const mayorDelLote = normalizadas.reduce<string | null>(
      (max, item) => (max === null || item.fechaHora > max ? item.fechaHora : max),
      null,
    );
    const ultimaMarca = dto.ultimaMarca ? normalizarFechaHoraReloj(dto.ultimaMarca) : mayorDelLote;

    if (ultimaMarca) {
      await this.biometricoRepository.registrarSincronizacion(relojSerie, ultimaMarca, equipo);
    }

    const resumen = await this.procesadorService.procesarPendientes();

    this.logger.log(
      `Sincronización HTTPS recibida del reloj ${relojSerie}${equipo ? ` (${equipo})` : ""}: ${dto.marcaciones.length} recibidas, ${insertadas} nuevas, ${resumen.procesadas} procesadas, ${resumen.rechazadas} rechazadas, ${resumen.enEspera} en espera.`,
    );

    return {
      relojSerie,
      recibidas: dto.marcaciones.length,
      insertadas,
      procesadas: resumen.procesadas,
      rechazadas: resumen.rechazadas,
      enEspera: resumen.enEspera,
      ultimaMarca,
    };
  }
}
