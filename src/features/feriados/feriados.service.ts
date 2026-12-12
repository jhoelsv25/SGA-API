import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { AuditService } from "../../common/services/audit.service";
import { FeriadosRepository, type Feriado } from "./feriados.repository";

export const MENSAJES_FERIADOS = {
  NO_EXISTE: "Feriado no encontrado.",
  FALTA_MOTIVO: "Indique el motivo de la baja.",
  ANIO_INVALIDO: "Indique un año válido.",
  YA_DE_BAJA: "El feriado ya está dado de baja.",
  YA_VIGENTE: "El feriado ya está vigente.",
} as const;

/**
 * Catálogo de feriados nacionales. No se borran: se dan de baja y se pueden reactivar. La baja
 * rige en todos los años: el calendario lee el catálogo por fecha.
 */
@Injectable()
export class FeriadosService {
  constructor(
    private readonly repository: FeriadosRepository,
    private readonly auditService: AuditService,
  ) {}

  listar(anio: number): Promise<Feriado[]> {
    if (!Number.isInteger(anio) || anio < 2000 || anio > 2100)
      throw new BadRequestException(MENSAJES_FERIADOS.ANIO_INVALIDO);
    return this.repository.listar(anio);
  }

  async darDeBaja(id: string, motivo: string, actorId: string, ip?: string): Promise<Feriado> {
    const texto = motivo?.trim();
    if (!texto) throw new BadRequestException(MENSAJES_FERIADOS.FALTA_MOTIVO);
    const actual = await this.requerir(id);
    if (!actual.vigente) throw new BadRequestException(MENSAJES_FERIADOS.YA_DE_BAJA);
    await this.repository.darDeBaja(id, actorId, texto);
    await this.auditar(id, actorId, actual, { vigente: false, motivoBaja: texto }, ip);
    return this.requerir(id);
  }

  async reactivar(id: string, actorId: string, ip?: string): Promise<Feriado> {
    const actual = await this.requerir(id);
    if (actual.vigente) throw new BadRequestException(MENSAJES_FERIADOS.YA_VIGENTE);
    await this.repository.reactivar(id);
    await this.auditar(id, actorId, actual, { vigente: true, motivoBaja: null }, ip);
    return this.requerir(id);
  }

  private async requerir(id: string): Promise<Feriado> {
    const fila = await this.repository.buscar(id);
    if (!fila) throw new NotFoundException(MENSAJES_FERIADOS.NO_EXISTE);
    return fila;
  }

  private auditar(
    id: string,
    actorId: string,
    actual: Feriado,
    cambios: { vigente: boolean; motivoBaja: string | null },
    ip?: string,
  ) {
    return this.auditService.log({
      usuarioId: actorId,
      accion: "actualizar",
      tabla: "feriados",
      registroId: id,
      valorAnterior: { vigente: actual.vigente, motivoBaja: actual.motivoBaja },
      valorNuevo: cambios,
      direccionIp: ip,
    });
  }
}
