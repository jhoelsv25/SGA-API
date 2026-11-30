import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { AuditService } from "../../common/services/audit.service";
import type { AuthenticatedUser } from "../auth/interfaces/jwt-payload.interface";
import { NotificacionesService } from "../notificaciones/notificaciones.service";
import { ETIQUETA_TIPO_SOLICITUD_ACCESO, type TipoSolicitudAcceso } from "./constants";
import type { ListarSolicitudesAccesoDto, ResolverSolicitudAccesoDto } from "./dto";
import type { SolicitudAccesoFila } from "./interfaces";
import { SolicitudesAccesoRepository } from "./repositories";

@Injectable()
export class SolicitudesAccesoService {
  constructor(
    private readonly repository: SolicitudesAccesoRepository,
    private readonly notificaciones: NotificacionesService,
    private readonly auditService: AuditService,
  ) {}

  async registrarSolicitud(datos: {
    tipo: TipoSolicitudAcceso;
    personaId: string;
    usuarioId: string | null;
    detalle?: Record<string, unknown> | null;
    ip?: string;
  }): Promise<{ solicitud: SolicitudAccesoFila; yaExistia: boolean }> {
    const existente = await this.repository.findPendiente(datos.personaId, datos.tipo);
    if (existente) {
      return { solicitud: existente, yaExistia: true };
    }

    const solicitud = await this.repository.crear({
      tipo: datos.tipo,
      personaId: datos.personaId,
      usuarioId: datos.usuarioId,
      detalle: datos.detalle ?? null,
    });

    await this.notificarAprobadores(solicitud);
    await this.auditService.log({
      accion: "crear",
      tabla: "solicitudes_acceso",
      registroId: solicitud.id,
      usuarioId: datos.usuarioId ?? undefined,
      valorNuevo: { tipo: solicitud.tipo, personaId: solicitud.personaId },
      direccionIp: datos.ip,
    });

    return { solicitud, yaExistia: false };
  }

  async listar(query: ListarSolicitudesAccesoDto): Promise<SolicitudAccesoFila[]> {
    return this.repository.listar({
      estado: query.estado,
      tipo: query.tipo,
    });
  }

  async resolver(
    id: string,
    dto: ResolverSolicitudAccesoDto,
    usuario: AuthenticatedUser,
    ip?: string,
  ): Promise<{ mensaje: string; solicitud: SolicitudAccesoFila }> {
    const actual = await this.repository.findById(id);
    if (!actual) {
      throw new NotFoundException("La solicitud de acceso no existe.");
    }
    if (actual.estado !== "pendiente") {
      throw new BadRequestException("Esta solicitud ya fue resuelta.");
    }

    const solicitud = await this.repository.resolver(id, {
      estado: dto.estado,
      observacion: dto.observacion?.trim() || null,
      atendidoPorId: usuario.id,
    });

    await this.auditService.log({
      accion: "actualizar",
      tabla: "solicitudes_acceso",
      registroId: id,
      usuarioId: usuario.id,
      valorAnterior: { estado: actual.estado },
      valorNuevo: { estado: solicitud.estado, observacion: solicitud.observacion },
      direccionIp: ip,
    });

    return {
      mensaje:
        dto.estado === "atendida"
          ? "Solicitud marcada como atendida."
          : "Solicitud marcada como rechazada.",
      solicitud,
    };
  }

  private async notificarAprobadores(solicitud: SolicitudAccesoFila): Promise<void> {
    const aprobadores = await this.repository.usuariosAprobadores();
    if (aprobadores.length === 0) return;

    const etiqueta = ETIQUETA_TIPO_SOLICITUD_ACCESO[solicitud.tipo] ?? solicitud.tipo;
    await Promise.all(
      aprobadores.map((usuarioId) =>
        this.notificaciones.enviar({
          usuarioId,
          titulo: `Solicitud de acceso: ${etiqueta}`,
          mensaje: `${solicitud.nombreCompleto} (DNI ${solicitud.documento}) solicitó ${etiqueta.toLowerCase()}.`,
          tipo: "alerta",
          enlaceUrl: "/admin/accesos-credenciales",
        }),
      ),
    );
  }
}
