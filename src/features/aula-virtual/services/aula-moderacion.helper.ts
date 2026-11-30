import { BadRequestException, ForbiddenException, NotFoundException } from "@nestjs/common";
import type { AuthenticatedUser } from "../../auth/interfaces/jwt-payload.interface";
import { MENSAJES_INTERACCION, type TipoModeracion } from "../constants";
import type { OcultarContenidoDto } from "../dto";
import type { HistorialModeracionFila } from "../interfaces";
import type { AulaVirtualRepository } from "../repositories";
import { validarMotivoOcultamiento } from "../utils";
import type { AulaContextoHelper } from "./aula-contexto.helper";

/**
 * Helper cohesivo de moderación docente sobre muro, comentarios y chat (RF-017 HU3).
 */
export class AulaModeracionHelper {
  constructor(
    private readonly repository: AulaVirtualRepository,
    private readonly ctx: AulaContextoHelper,
  ) {}

  async ocultarContenido(
    tipo: TipoModeracion,
    id: string,
    dto: OcultarContenidoDto,
    usuario: AuthenticatedUser,
    ip?: string,
  ): Promise<{ mensaje: string; cursoSeccionId: string }> {
    const validacionMotivo = validarMotivoOcultamiento(dto.motivo);
    if (!validacionMotivo.valido) throw new BadRequestException(validacionMotivo.mensaje);

    const { cursoSeccionId, tabla } = await this.resolverObjetivoModeracion(tipo, id, usuario);
    const motivoLimpio = dto.motivo.trim();
    await this.repository.ocultarContenido(tipo, id, usuario.id, motivoLimpio);
    await this.ctx.auditar(
      "eliminar",
      tabla,
      id,
      usuario.id,
      { vigente: true },
      { vigente: false, motivo: motivoLimpio },
      ip,
    );
    return { mensaje: MENSAJES_INTERACCION.CONTENIDO_OCULTADO, cursoSeccionId };
  }

  async restaurarContenido(
    tipo: TipoModeracion,
    id: string,
    usuario: AuthenticatedUser,
    ip?: string,
  ): Promise<{ mensaje: string; cursoSeccionId: string }> {
    const { cursoSeccionId, tabla } = await this.resolverObjetivoModeracion(tipo, id, usuario);
    await this.repository.restaurarContenido(tipo, id);
    await this.ctx.auditar(
      "actualizar",
      tabla,
      id,
      usuario.id,
      { vigente: false },
      { vigente: true },
      ip,
    );
    return { mensaje: MENSAJES_INTERACCION.CONTENIDO_RESTAURADO, cursoSeccionId };
  }

  async listarHistorialModeracion(
    cursoSeccionId: string,
    usuario: AuthenticatedUser,
  ): Promise<HistorialModeracionFila[]> {
    const curso = await this.ctx.requerirCurso(cursoSeccionId);
    const esDocente = await this.ctx.esDocenteDelCurso(curso, usuario);
    const esDirectivo = this.ctx.esRolDeSeguimiento(usuario);
    if (!esDocente && !esDirectivo) throw new ForbiddenException(MENSAJES_INTERACCION.SIN_ACCESO);
    return this.repository.listarHistorialModeracion(cursoSeccionId);
  }

  private async resolverObjetivoModeracion(
    tipo: TipoModeracion,
    id: string,
    usuario: AuthenticatedUser,
  ): Promise<{ cursoSeccionId: string; tabla: string }> {
    let cursoSeccionId: string;
    let tabla: string;

    if (tipo === "publicacion") {
      const p = await this.repository.obtenerPublicacion(id);
      if (!p) throw new NotFoundException(MENSAJES_INTERACCION.PUBLICACION_NO_ENCONTRADA);
      cursoSeccionId = p.cursoSeccionId;
      tabla = "publicaciones_aula";
    } else if (tipo === "comentario") {
      const c = await this.repository.obtenerComentario(id);
      if (!c) throw new NotFoundException(MENSAJES_INTERACCION.COMENTARIO_NO_ENCONTRADO);
      const p = await this.repository.obtenerPublicacion(c.publicacionId);
      if (!p) throw new NotFoundException(MENSAJES_INTERACCION.PUBLICACION_NO_ENCONTRADA);
      cursoSeccionId = p.cursoSeccionId;
      tabla = "comentarios_publicacion";
    } else {
      const m = await this.repository.obtenerMensajeChat(id);
      if (!m) throw new NotFoundException(MENSAJES_INTERACCION.MENSAJE_NO_ENCONTRADO);
      cursoSeccionId = m.cursoSeccionId;
      tabla = "mensajes_chat";
    }

    const curso = await this.ctx.requerirCurso(cursoSeccionId);
    if (!(await this.ctx.esDocenteDelCurso(curso, usuario))) {
      throw new ForbiddenException(MENSAJES_INTERACCION.SOLO_DOCENTE_MODERA);
    }

    return { cursoSeccionId, tabla };
  }
}
