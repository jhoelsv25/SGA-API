import { ForbiddenException, Injectable, Logger, NotFoundException } from "@nestjs/common";
import { AuditService } from "../../../common/services/audit.service";
import { NOMBRE_ESTADO_AGENTE, PLATAFORMA_AGENTE_BIOMETRICO } from "../../equipos-acceso/constants";
import { EquiposAccesoRepository } from "../../equipos-acceso/repositories/equipos-acceso.repository";
import { BiometricoService } from "../../biometrico/biometrico.service";
import type {
  EstadoEquipoAgenteResponseDto,
  ProgramacionResponseDto,
  SincronizacionRelojResponseDto,
  SincronizarBiometricoDto,
  SincronizarBiometricoResponseDto,
  SincronizarUsuariosRelojDto,
  SincronizarUsuariosRelojResponseDto,
  SolicitarEquipoAgenteDto,
} from "../../biometrico/dto";
import { BiometricoRepository } from "../../biometrico/repositories";
import { UsuariosRelojService } from "../../biometrico/usuarios-reloj.service";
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
    private readonly equiposRepository: EquiposAccesoRepository,
    private readonly auditService: AuditService,
    private readonly usuariosReloj: UsuariosRelojService,
  ) {}

  private async cuentaVigente(cuenta: string): Promise<string> {
    const usuario = await this.equiposRepository.findUsuarioPorCuenta(cuenta.trim());
    if (!usuario) throw new NotFoundException(`La cuenta «${cuenta.trim()}» no existe.`);
    if (usuario.eliminado || usuario.estado !== "activo") {
      throw new ForbiddenException(`La cuenta «${cuenta.trim()}» está inactiva o eliminada.`);
    }
    return usuario.id;
  }

  async solicitarEquipo(
    dto: SolicitarEquipoAgenteDto,
    ip?: string,
  ): Promise<EstadoEquipoAgenteResponseDto> {
    const usuarioId = await this.cuentaVigente(dto.cuenta);
    const equipoHash = dto.equipoHash.trim();
    const { equipo, creada } = await this.equiposRepository.crearSolicitud({
      usuarioId,
      equipoHash,
      nombre: dto.nombre.trim(),
      plataforma: PLATAFORMA_AGENTE_BIOMETRICO,
      ip,
    });
    if (creada) {
      await this.auditService.log({
        usuarioId,
        accion: "crear",
        tabla: "equipos_acceso",
        registroId: equipo.id,
        valorNuevo: {
          estado: equipo.estado,
          nombre: dto.nombre.trim(),
          origen: "agente-biometrico",
        },
        direccionIp: ip,
      });
    }
    return { estado: NOMBRE_ESTADO_AGENTE[equipo.estado], vigenteHasta: equipo.vigenteHasta };
  }

  async estadoEquipo(cuenta: string, equipoHash: string): Promise<EstadoEquipoAgenteResponseDto> {
    const usuarioId = await this.cuentaVigente(cuenta);
    const equipo = await this.equiposRepository.findPorUsuarioYHash(usuarioId, equipoHash.trim());
    if (!equipo) {
      throw new NotFoundException("El equipo no ha solicitado aprobación. Solicítela primero.");
    }
    await this.equiposRepository.registrarUltimoAcceso(equipo.id);
    return { estado: NOMBRE_ESTADO_AGENTE[equipo.estado], vigenteHasta: equipo.vigenteHasta };
  }

  obtenerProgramacion(): Promise<ProgramacionResponseDto> {
    return this.biometricoService.obtenerProgramacion();
  }

  listarSincronizaciones(): Promise<SincronizacionRelojResponseDto[]> {
    return this.biometricoService.listarSincronizaciones();
  }

  async sincronizarUsuarios(
    dto: SincronizarUsuariosRelojDto,
  ): Promise<SincronizarUsuariosRelojResponseDto> {
    const resultado = await this.usuariosReloj.recibirFoto(dto);
    this.logger.log(
      `Usuarios del reloj ${dto.relojSerie.trim()}: ${resultado.recibidos} recibidos, ${resultado.nuevos} nuevos, ${resultado.actualizados} actualizados, ${resultado.yaNoEstan} ya no están.`,
    );
    return resultado;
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
