import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { AuditService } from "@/common/services/audit.service";
import { fechaHoyLima } from "@/common/utils/fecha-lima.util";
import type { GuardarAvisoPortalDto } from "./dto/guardar-aviso-portal.dto";
import { AvisosPortalRepository } from "./repositories/avisos-portal.repository";

function enlacePermitido(valor: string): boolean {
  const contieneCaracterInvalido = Array.from(valor).some((caracter) => {
    const codigo = caracter.charCodeAt(0);
    return codigo < 32 || codigo === 127 || codigo === 92;
  });
  if (contieneCaracterInvalido) return false;
  if (valor.startsWith("/")) return !valor.startsWith("//");
  try {
    const url = new URL(valor);
    return (
      valor.startsWith("https://") && url.protocol === "https:" && !url.username && !url.password
    );
  } catch {
    return false;
  }
}

@Injectable()
export class AvisosPortalService {
  constructor(
    private readonly repository: AvisosPortalRepository,
    private readonly auditoria: AuditService,
  ) {}

  vigente() {
    return this.repository.vigente(fechaHoyLima());
  }

  listar() {
    return this.repository.listar();
  }

  async guardar(dto: GuardarAvisoPortalDto, usuarioId: string, ip?: string, id?: string) {
    if (dto.hasta && dto.hasta < dto.desde) {
      throw new BadRequestException("La fecha de fin debe ser igual o posterior a la de inicio.");
    }
    if (Boolean(dto.accionTexto) !== Boolean(dto.accionUrl)) {
      throw new BadRequestException(
        "Completa el texto y el enlace del botón, o deja ambos vacíos.",
      );
    }
    if (dto.accionUrl && !enlacePermitido(dto.accionUrl)) {
      throw new BadRequestException(
        "El enlace del botón debe ser una ruta interna o una URL HTTPS válida.",
      );
    }
    const datos = {
      ...dto,
      puntos: dto.puntos.map((punto) => punto.trim()).filter(Boolean),
      subtitulo: dto.subtitulo ?? null,
      nota: dto.nota ?? null,
      imagen: dto.imagen ?? null,
      accionTexto: dto.accionTexto ?? null,
      accionUrl: dto.accionUrl ?? null,
      hasta: dto.hasta ?? null,
    };

    if (id) {
      const resultado = await this.repository.actualizar(id, datos);
      if (!resultado) throw new NotFoundException("El aviso del portal ya no está disponible.");
      await this.auditoria.log({
        accion: "actualizar",
        tabla: "avisos_portal",
        registroId: id,
        usuarioId,
        direccionIp: ip,
        valorAnterior: resultado.anterior,
        valorNuevo: resultado.aviso,
      });
      return resultado.aviso;
    }

    const aviso = await this.repository.crear(datos);
    await this.auditoria.log({
      accion: "crear",
      tabla: "avisos_portal",
      registroId: aviso.id,
      usuarioId,
      direccionIp: ip,
      valorNuevo: aviso,
    });
    return aviso;
  }
}
