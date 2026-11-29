import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { AuditService } from "@/common/services/audit.service";
import { MENSAJES_PENDIENTES } from "./constants";
import type { CreatePendienteDto, UpdatePendienteDto } from "./dto";
import { type PendienteProyecto, PendientesProyectoRepository } from "./repositories";

const TABLA = "pendientes_proyecto";

/** Lista temporal de lo que falta decidir o probar y de quién depende. Nada se elimina. */
@Injectable()
export class PendientesProyectoService {
  constructor(
    private readonly repository: PendientesProyectoRepository,
    private readonly auditService: AuditService,
  ) {}

  listar(): Promise<PendienteProyecto[]> {
    return this.repository.listar();
  }

  async crear(dto: CreatePendienteDto, actorId: string, ip?: string): Promise<PendienteProyecto> {
    if (dto.codigo && (await this.repository.existeCodigo(dto.codigo))) {
      throw new ConflictException(MENSAJES_PENDIENTES.CODIGO_REPETIDO);
    }
    const creado = await this.repository.crear({
      codigo: dto.codigo || null,
      titulo: dto.titulo,
      detalle: dto.detalle || null,
      responsable: dto.responsable,
      actualizadoPorId: actorId,
    });
    await this.auditService.log({
      usuarioId: actorId,
      accion: "crear",
      tabla: TABLA,
      registroId: creado.id,
      valorNuevo: creado,
      direccionIp: ip,
    });
    return creado;
  }

  async actualizar(
    id: string,
    dto: UpdatePendienteDto,
    actorId: string,
    ip?: string,
  ): Promise<PendienteProyecto> {
    const anterior = await this.repository.buscarPorId(id);
    if (!anterior) throw new NotFoundException(MENSAJES_PENDIENTES.NO_ENCONTRADO);

    const estado = dto.estado ?? anterior.estado;
    const respuesta = dto.respuesta ?? anterior.respuesta;
    if ((estado === "resuelto" || estado === "descartado") && !respuesta) {
      throw new BadRequestException(MENSAJES_PENDIENTES.RESPUESTA_REQUERIDA);
    }

    const actualizado = await this.repository.actualizar(id, {
      ...dto,
      actualizadoPorId: actorId,
    });
    await this.auditService.log({
      usuarioId: actorId,
      accion: "actualizar",
      tabla: TABLA,
      registroId: id,
      valorAnterior: anterior,
      valorNuevo: actualizado,
      direccionIp: ip,
    });
    return actualizado;
  }
}
