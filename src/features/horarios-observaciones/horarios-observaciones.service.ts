import { Injectable, NotFoundException } from "@nestjs/common";
import { AuditService } from "../../common/services/audit.service";
import type { AuthenticatedUser } from "../auth/interfaces/jwt-payload.interface";
import type {
  CrearObservacionHorarioDto,
  ObservacionesHorarioQueryDto,
  ObservacionHorarioResponseDto,
  PaginatedObservacionesHorarioResponse,
} from "./dto";
import { HorariosObservacionesRepository } from "./repositories";

@Injectable()
export class HorariosObservacionesService {
  constructor(
    private readonly repository: HorariosObservacionesRepository,
    private readonly auditService: AuditService,
  ) {}

  async listarPorSeccion(
    seccionId: string,
    query: ObservacionesHorarioQueryDto = {},
  ): Promise<PaginatedObservacionesHorarioResponse> {
    return this.repository.listarPaginado({ seccionId }, query);
  }

  async listarPorDocente(
    docenteId: string,
    query: ObservacionesHorarioQueryDto = {},
  ): Promise<PaginatedObservacionesHorarioResponse> {
    return this.repository.listarPaginado({ docenteId }, query);
  }

  async crear(
    seccionId: string,
    dto: CrearObservacionHorarioDto,
    usuario: AuthenticatedUser,
    ip?: string,
  ): Promise<ObservacionHorarioResponseDto> {
    if (!(await this.repository.existeSeccion(seccionId))) {
      throw new NotFoundException("La sección no existe.");
    }
    const bloqueInfo = dto.horarioId
      ? await this.repository.infoBloque(dto.horarioId, seccionId)
      : null;
    if (dto.horarioId && !bloqueInfo) {
      throw new NotFoundException("El bloque de horario no pertenece a esta sección.");
    }

    const contenido = dto.contenido.trim();
    const documentoUrl = dto.documentoUrl?.trim() || null;
    const tipo = dto.tipo ?? "observacion";

    const creada = await this.repository.crear({
      seccionId,
      horarioId: bloqueInfo?.horarioId ?? null,
      fechaClase: dto.fechaClase?.slice(0, 10) ?? null,
      diaSemana: bloqueInfo?.diaSemana ?? null,
      horaInicio: bloqueInfo?.horaInicio ?? null,
      horaFin: bloqueInfo?.horaFin ?? null,
      cursoNombre: bloqueInfo?.cursoNombre ?? null,
      usuarioId: usuario.id,
      rolAutor: usuario.role ?? null,
      tipo,
      contenido,
      documentoUrl,
    });

    await this.auditService.log({
      usuarioId: usuario.id,
      accion: "crear",
      tabla: "horarios_observaciones",
      registroId: creada.id,
      valorNuevo: {
        seccionId,
        horarioId: creada.horarioId,
        tipo,
        contenido,
        documentoUrl,
      },
      direccionIp: ip,
    });

    return creada;
  }
}
