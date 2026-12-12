import { BadRequestException, ForbiddenException, Injectable } from "@nestjs/common";
import { MENU_SESIONES_HOY } from "../../../common/constants";
import { AuditService } from "../../../common/services/audit.service";
import { RolMenusService } from "../../../common/services/rol-menus.service";
import type { AuthenticatedUser } from "../../auth/interfaces/jwt-payload.interface";
import { MENSAJES_COMENTARIOS_SESION } from "../constants";
import type { ComentariosSesionResponseDto } from "../dto";
import { SesionesClaseRepository } from "../repositories";
import { SesionesComentariosRepository } from "../repositories/sesiones-comentarios.repository";
import { SesionesContextoHelper } from "./sesiones-contexto.helper";

/**
 * Comentarios del seguimiento de una sesión: comenta todo rol que tenga asignado el menú «Seguimiento de
 * sesiones» (Roles-Menú) y el propio docente de la sesión; todos quedan como historial, con su rol y su hora.
 */
@Injectable()
export class SesionesComentariosService {
  constructor(
    private readonly repository: SesionesComentariosRepository,
    private readonly sesiones: SesionesClaseRepository,
    private readonly ctx: SesionesContextoHelper,
    private readonly auditService: AuditService,
    private readonly rolMenus: RolMenusService,
  ) {}

  private async puedeComentar(sesionDocenteId: string, usuario: AuthenticatedUser) {
    if (usuario.impersonatedBy) return false;
    if (usuario.role === "Administrador") return true;
    if (await this.rolMenus.tieneMenu(usuario.roleId, MENU_SESIONES_HOY)) return true;
    const docente = await this.sesiones.docenteDePersona(usuario.personaId);
    return docente?.id === sesionDocenteId;
  }

  async listar(
    sesionId: string,
    usuario: AuthenticatedUser,
  ): Promise<ComentariosSesionResponseDto> {
    const sesion = await this.ctx.requireSesion(sesionId);
    const [comentarios, puedeComentar] = await Promise.all([
      this.repository.deSesion(sesionId),
      this.puedeComentar(sesion.docenteId, usuario),
    ]);
    return { comentarios, puedeComentar };
  }

  async comentar(
    sesionId: string,
    texto: string,
    usuario: AuthenticatedUser,
    ip?: string,
  ): Promise<ComentariosSesionResponseDto> {
    const limpio = texto.trim();
    if (!limpio) throw new BadRequestException(MENSAJES_COMENTARIOS_SESION.FALTA_TEXTO);
    if (usuario.impersonatedBy)
      throw new ForbiddenException(MENSAJES_COMENTARIOS_SESION.SIMULACION);
    const sesion = await this.ctx.requireSesion(sesionId);
    if (!(await this.puedeComentar(sesion.docenteId, usuario))) {
      throw new ForbiddenException(MENSAJES_COMENTARIOS_SESION.SIN_PERMISO);
    }
    const id = await this.repository.agregar(sesionId, usuario.id, usuario.role, limpio);
    await this.auditService.log({
      usuarioId: usuario.id,
      accion: "crear",
      tabla: "sesiones_comentarios",
      registroId: id,
      valorAnterior: null,
      valorNuevo: { sesionId, rol: usuario.role },
      direccionIp: ip,
    });
    return this.listar(sesionId, usuario);
  }
}
