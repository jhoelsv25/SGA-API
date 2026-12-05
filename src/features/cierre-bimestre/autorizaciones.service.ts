import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { AuditService } from "../../common/services/audit.service";
import { fechaEnColegio } from "../marcaciones/utils/marcacion-reglas.util";
import { AutorizacionesBimestreRepository } from "./autorizaciones.repository";
import { MENSAJES_CIERRE } from "./constants";
import type { AutorizarBimestreDto } from "./dto";

@Injectable()
export class AutorizacionesBimestreService {
  constructor(
    private readonly repository: AutorizacionesBimestreRepository,
    private readonly auditService: AuditService,
  ) {}

  async consultar() {
    const [bimestres, historial] = await Promise.all([
      this.repository.bimestresCerrados(),
      this.repository.historial(),
    ]);
    return {
      bimestres: bimestres.map((b) => ({
        ...b,
        autorizacion: historial.find((a) => a.periodoId === b.periodoId && a.vigente) ?? null,
      })),
      historial,
    };
  }

  async autorizar(dto: AutorizarBimestreDto, actorId: string, ip?: string) {
    const motivo = dto.motivo.trim();
    if (!motivo) throw new BadRequestException("Indique el motivo de la autorización.");
    const estado = await this.repository.estadoDePeriodo(dto.periodoId);
    if (!estado) throw new NotFoundException(MENSAJES_CIERRE.PERIODO_NO_ENCONTRADO);
    if (estado !== "cerrado") throw new BadRequestException(MENSAJES_CIERRE.SOLO_CERRADO);
    if ((await this.repository.estadoDeAnioDePeriodo(dto.periodoId)) === "cerrado") {
      throw new BadRequestException(MENSAJES_CIERRE.ANIO_CERRADO);
    }
    if (dto.vigenteHasta < fechaEnColegio()) {
      throw new BadRequestException(MENSAJES_CIERRE.PLAZO_PASADO);
    }
    const { historial } = await this.consultar();
    if (historial.some((a) => a.periodoId === dto.periodoId && a.vigente)) {
      throw new ConflictException(MENSAJES_CIERRE.YA_AUTORIZADO);
    }
    const id = await this.repository.crear({
      periodoId: dto.periodoId,
      motivo,
      vigenteHasta: dto.vigenteHasta,
      otorgadaPorId: actorId,
    });
    await this.auditService.log({
      usuarioId: actorId,
      accion: "crear",
      tabla: "autorizaciones_bimestre",
      registroId: id,
      valorNuevo: { periodoId: dto.periodoId, motivo, vigenteHasta: dto.vigenteHasta },
      direccionIp: ip,
    });
    return { id, mensaje: MENSAJES_CIERRE.AUTORIZADO };
  }

  async revocar(id: string, actorId: string, ip?: string) {
    if (!(await this.repository.revocar(id, actorId))) {
      throw new NotFoundException(MENSAJES_CIERRE.AUTORIZACION_NO_VIGENTE);
    }
    await this.auditService.log({
      usuarioId: actorId,
      accion: "actualizar",
      tabla: "autorizaciones_bimestre",
      registroId: id,
      valorNuevo: { revocada: true },
      direccionIp: ip,
    });
    return { mensaje: MENSAJES_CIERRE.REVOCADO };
  }
}
