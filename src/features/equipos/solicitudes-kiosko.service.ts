import * as crypto from "crypto";
import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { AuditService } from "../../common/services/audit.service";
import { ESTADO_SOLICITUD_KIOSKO, MAX_SOLICITUDES_KIOSKO_PENDIENTES } from "./constants";
import { EstadoSolicitudKioskoDto, SolicitudKioskoResponseDto } from "./dto";
import { EquiposRepository } from "./repositories/equipos.repository";
import {
  SolicitudKiosko,
  SolicitudesKioskoRepository,
} from "./repositories/solicitudes-kiosko.repository";
import { codigoDeEquipo } from "./utils/codigo-equipo.util";
import { importarLlavePublica } from "./utils/firma-kiosko.util";

const TABLA = "solicitudes_kiosko";

const sha256 = (valor: string) => crypto.createHash("sha256").update(valor).digest("hex");

export { codigoDeEquipo };

@Injectable()
export class SolicitudesKioskoService {
  constructor(
    private readonly solicitudes: SolicitudesKioskoRepository,
    private readonly equipos: EquiposRepository,
    private readonly auditService: AuditService,
  ) {}

  findAll(): Promise<SolicitudKioskoResponseDto[]> {
    return this.solicitudes.findAll();
  }

  /** Nombre y código con que el administrador reconoce la computadora de esa llave. */
  async computadoraDe(llavePublica: string): Promise<{ nombre: string; codigo: string }> {
    const secretoHash = sha256(llavePublica.trim());
    const solicitud = await this.solicitudes.findBySecretoHash(secretoHash);
    if (!solicitud) return { nombre: "Kiosko", codigo: codigoDeEquipo(secretoHash) };
    const nombre = solicitud.nombre ?? `Kiosko ${await this.solicitudes.numeroDe(secretoHash)}`;
    return { nombre, codigo: solicitud.codigo };
  }

  /** Registra el navegador la primera vez y, después, informa el estado de su solicitud. */
  async registrar(llavePublica: string): Promise<EstadoSolicitudKioskoDto> {
    if (!importarLlavePublica(llavePublica)) {
      throw new BadRequestException("El identificador del equipo no es válido.");
    }
    // En `secreto_hash` va la huella de la llave pública; la privada nunca sale del navegador
    const secretoHash = sha256(llavePublica);
    const actual = await this.solicitudes.findBySecretoHash(secretoHash);

    const estado = (codigo: string, valor: EstadoSolicitudKioskoDto["estado"]) =>
      this.conNumero(secretoHash, codigo, valor);

    if (!actual) {
      const pendientes = await this.solicitudes.contarPendientesActivas();
      if (pendientes >= MAX_SOLICITUDES_KIOSKO_PENDIENTES) {
        throw new HttpException(
          "Hay demasiadas solicitudes pendientes. Pida al administrador que las revise.",
          HttpStatus.TOO_MANY_REQUESTS,
        );
      }
      const codigo = codigoDeEquipo(secretoHash);
      await this.solicitudes.crear(codigo, secretoHash);
      return estado(codigo, ESTADO_SOLICITUD_KIOSKO.PENDIENTE);
    }

    if (actual.estado === ESTADO_SOLICITUD_KIOSKO.APROBADA && !(await this.conservaClave(actual))) {
      // El kiosko se volvió a autorizar en otro navegador: este debe pedir aprobación otra vez
      await this.solicitudes.reabrir(actual.id);
      return estado(actual.codigo, ESTADO_SOLICITUD_KIOSKO.PENDIENTE);
    }

    await this.solicitudes.registrarConsulta(actual.id);
    return estado(actual.codigo, actual.estado as EstadoSolicitudKioskoDto["estado"]);
  }

  async aprobar(
    id: string,
    equipoId: string,
    actorId: string,
    ip?: string,
    nombre?: string,
  ): Promise<void> {
    const solicitud = await this.obtener(id);
    if (solicitud.estado === ESTADO_SOLICITUD_KIOSKO.APROBADA) {
      throw new BadRequestException("Esta solicitud ya fue aprobada.");
    }
    const equipo = await this.equipos.findById(equipoId);
    if (!equipo) throw new NotFoundException("Equipo no encontrado.");
    if (!equipo.activo) {
      throw new BadRequestException("No se puede autorizar un equipo desactivado.");
    }

    if (nombre?.trim()) await this.exigirNombreLibre(nombre.trim(), id);

    // La llave del navegador pasa a identificar al kiosko; reemplaza la anterior
    await this.equipos.authorize(equipoId, solicitud.secretoHash, actorId);
    await this.solicitudes.resolver(id, ESTADO_SOLICITUD_KIOSKO.APROBADA, actorId, equipoId);
    if (nombre?.trim()) await this.solicitudes.renombrar(id, nombre.trim());

    await this.auditService.log({
      usuarioId: actorId,
      accion: "actualizar",
      tabla: TABLA,
      registroId: id,
      valorAnterior: { estado: solicitud.estado },
      valorNuevo: {
        estado: ESTADO_SOLICITUD_KIOSKO.APROBADA,
        codigo: solicitud.codigo,
        equipoId,
        nombre: nombre?.trim() || solicitud.nombre,
      },
      direccionIp: ip,
    });
  }

  async rechazar(id: string, actorId: string, ip?: string): Promise<void> {
    const solicitud = await this.obtener(id);
    if (solicitud.estado !== ESTADO_SOLICITUD_KIOSKO.PENDIENTE) {
      throw new BadRequestException("Solo se puede rechazar una solicitud pendiente.");
    }
    await this.solicitudes.resolver(id, ESTADO_SOLICITUD_KIOSKO.RECHAZADA, actorId, null);

    await this.auditService.log({
      usuarioId: actorId,
      accion: "actualizar",
      tabla: TABLA,
      registroId: id,
      valorAnterior: { estado: solicitud.estado },
      valorNuevo: { estado: ESTADO_SOLICITUD_KIOSKO.RECHAZADA, codigo: solicitud.codigo },
      direccionIp: ip,
    });
  }

  async renombrar(id: string, nombre: string, actorId: string, ip?: string): Promise<void> {
    const solicitud = await this.obtener(id);
    await this.exigirNombreLibre(nombre, id);
    await this.solicitudes.renombrar(id, nombre);
    await this.auditService.log({
      usuarioId: actorId,
      accion: "actualizar",
      tabla: TABLA,
      registroId: id,
      // El código no cambia: con él se sigue lo marcado en la computadora antes y después
      valorAnterior: { codigo: solicitud.codigo, nombre: solicitud.nombre },
      valorNuevo: { codigo: solicitud.codigo, nombre },
      direccionIp: ip,
    });
  }

  /** La computadora aprobada deja de funcionar de inmediato; se puede volver a aprobar. */
  async revocar(id: string, actorId: string, ip?: string): Promise<void> {
    const solicitud = await this.obtener(id);
    if (solicitud.estado !== ESTADO_SOLICITUD_KIOSKO.APROBADA) {
      throw new BadRequestException("Solo se puede revocar un kiosko aprobado.");
    }
    if (solicitud.equipoId) {
      await this.equipos.revocar(solicitud.equipoId, solicitud.secretoHash);
    }
    await this.solicitudes.resolver(id, ESTADO_SOLICITUD_KIOSKO.REVOCADA, actorId, null);
    await this.auditService.log({
      usuarioId: actorId,
      accion: "actualizar",
      tabla: TABLA,
      registroId: id,
      valorAnterior: { estado: solicitud.estado, equipoId: solicitud.equipoId },
      valorNuevo: { estado: ESTADO_SOLICITUD_KIOSKO.REVOCADA, codigo: solicitud.codigo },
      direccionIp: ip,
    });
  }

  private async exigirNombreLibre(nombre: string, id: string): Promise<void> {
    if (await this.solicitudes.existeNombre(nombre, id)) {
      throw new BadRequestException("Otro kiosko ya tiene ese nombre.");
    }
  }

  private async conNumero(
    secretoHash: string,
    codigo: string,
    estado: EstadoSolicitudKioskoDto["estado"],
  ): Promise<EstadoSolicitudKioskoDto> {
    return { codigo, estado, numero: await this.solicitudes.numeroDe(secretoHash) };
  }

  private async obtener(id: string): Promise<SolicitudKiosko> {
    const solicitud = await this.solicitudes.findById(id);
    if (!solicitud) throw new NotFoundException("Solicitud no encontrada.");
    return solicitud;
  }

  private async conservaClave(solicitud: SolicitudKiosko): Promise<boolean> {
    const equipo = await this.equipos.findByTokenHash(solicitud.secretoHash);
    return equipo?.id === solicitud.equipoId;
  }
}
