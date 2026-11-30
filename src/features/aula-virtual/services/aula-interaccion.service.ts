import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
  Optional,
} from "@nestjs/common";
import { AnioLectivoCls } from "../../../common/anio-lectivo";
import { AuditService } from "../../../common/services/audit.service";
import { AniosAcademicosService } from "../../anio-escolar/anios.service";
import type { AuthenticatedUser } from "../../auth/interfaces/jwt-payload.interface";
import { NotificacionesService } from "../../notificaciones/notificaciones.service";
import {
  CARPETA_INTERACCION,
  MENSAJES_AULA_VIRTUAL,
  MENSAJES_INTERACCION,
  type TipoModeracion,
} from "../constants";
import type {
  CerrarEncuestaDto,
  CrearComentarioDto,
  CrearPublicacionDto,
  EditarComentarioDto,
  EditarPublicacionDto,
  EnviarMensajeChatDto,
  FijarPublicacionDto,
  OcultarContenidoDto,
  VotarEncuestaDto,
} from "../dto";
import type {
  AdjuntoPublicacion,
  ComentarioMuroFila,
  EncuestaPublicacionDef,
  HistorialModeracionFila,
  MensajeChatFila,
  PublicacionMuroFila,
} from "../interfaces";
import { AulaVirtualRepository } from "../repositories";
import {
  esEnlaceValido,
  estaDentroDePlazoEdicion,
  normalizarArchivosSubidos,
  obtenerAdjuntosDePublicacion,
  parsearAdjuntosConservados,
  parsearEnlacesAdjuntos,
  validarArchivoInteraccion,
  validarLimitesAdjuntosMuro,
  validarTextoOAdjunto,
} from "../utils";
import { AulaContextoHelper } from "./aula-contexto.helper";
import {
  avisarComentarioMuro,
  avisarPublicacionMuro,
} from "./aula-interaccion-notificaciones.helper";
import { AulaModeracionHelper } from "./aula-moderacion.helper";

/**
 * Servicio de dominio para el muro del curso, comentarios,
 * chat grupal en tiempo real y moderación docente (RF-017).
 */
@Injectable()
export class AulaInteraccionService {
  private readonly ctx: AulaContextoHelper;
  private readonly moderacion: AulaModeracionHelper;

  constructor(
    private readonly repository: AulaVirtualRepository,
    aniosService: AniosAcademicosService,
    anioLectivoCls: AnioLectivoCls,
    private readonly notificaciones: NotificacionesService,
    auditService: AuditService,
    @Optional() contexto?: AulaContextoHelper,
  ) {
    this.ctx =
      contexto ?? new AulaContextoHelper(repository, aniosService, anioLectivoCls, auditService);
    this.moderacion = new AulaModeracionHelper(repository, this.ctx);
  }

  // ── Muro del curso ───────────────────────────────────────────────────────

  async listarPublicacionesMuro(
    cursoSeccionId: string,
    usuario: AuthenticatedUser,
  ): Promise<PublicacionMuroFila[]> {
    const curso = await this.ctx.requerirCurso(cursoSeccionId);
    await this.ctx.verificarParticipante(curso, usuario, true);
    return this.repository.listarPublicacionesMuro(cursoSeccionId, false, usuario.id);
  }

  async crearPublicacion(
    cursoSeccionId: string,
    dto: CrearPublicacionDto,
    usuario: AuthenticatedUser,
    archivoOArchivos?: Express.Multer.File | Express.Multer.File[],
    ip?: string,
  ): Promise<PublicacionMuroFila> {
    const curso = await this.ctx.requerirCurso(cursoSeccionId);
    await this.ctx.verificarParticipante(curso, usuario);
    await this.ctx.verificarAnioAbierto(cursoSeccionId);

    const archivos = normalizarArchivosSubidos(archivoOArchivos);
    const enlaces = parsearEnlacesAdjuntos(dto.enlacesAdjuntos, dto.enlaceAdjunto);
    const adjuntos = await this.guardarMultiplesAdjuntos(archivos, enlaces, []);
    const adjuntoUrl = adjuntos[0]?.url ?? null;
    const encuesta = this.parsearYValidarEncuesta(dto.encuesta);

    const validacionTexto = validarTextoOAdjunto(
      dto.contenido,
      adjuntos.length > 0 || Boolean(encuesta),
    );
    if (!validacionTexto.valido) throw new BadRequestException(validacionTexto.mensaje);

    const pub = await this.repository.crearPublicacion({
      cursoSeccionId,
      autorId: usuario.id,
      contenido: dto.contenido?.trim() || "",
      adjuntoUrl,
      ...(adjuntos.length > 0 ? { adjuntos } : {}),
      ...(encuesta ? { encuesta } : {}),
      fijada: false,
    });

    await avisarPublicacionMuro(this.repository, this.notificaciones, curso, usuario.id, pub);
    await this.ctx.auditar(
      "crear",
      "publicaciones_aula",
      pub.id,
      usuario.id,
      null,
      { contenido: pub.contenido, adjuntoUrl, totalAdjuntos: adjuntos.length },
      ip,
    );
    return pub;
  }

  async editarPublicacion(
    id: string,
    dto: EditarPublicacionDto,
    usuario: AuthenticatedUser,
    archivoOArchivos?: Express.Multer.File | Express.Multer.File[],
    ip?: string,
  ): Promise<PublicacionMuroFila> {
    const pub = await this.repository.obtenerPublicacion(id);
    if (!pub) throw new NotFoundException(MENSAJES_INTERACCION.PUBLICACION_NO_ENCONTRADA);

    await this.ctx.verificarAnioAbierto(pub.cursoSeccionId);
    if (pub.autorId !== usuario.id) {
      throw new ForbiddenException(MENSAJES_INTERACCION.SOLO_AUTOR_EDITA);
    }
    if (!estaDentroDePlazoEdicion(pub.creadoEn)) {
      throw new BadRequestException(MENSAJES_INTERACCION.EDICION_FUERA_DE_PLAZO);
    }

    const { adjuntosFinales, adjuntoUrl, actualizoAdjuntos } = await this.resolverAdjuntosEdicion(
      pub,
      dto,
      archivoOArchivos,
    );

    const nuevoContenido = dto.contenido !== undefined ? dto.contenido.trim() : pub.contenido;
    const validacionTexto = validarTextoOAdjunto(
      nuevoContenido,
      adjuntosFinales.length > 0 || Boolean(adjuntoUrl),
    );
    if (!validacionTexto.valido) throw new BadRequestException(validacionTexto.mensaje);

    const pubEditada = await this.repository.actualizarPublicacion(id, {
      contenido: nuevoContenido,
      adjuntoUrl,
      ...(actualizoAdjuntos ? { adjuntos: adjuntosFinales } : {}),
    });

    await this.ctx.auditar(
      "actualizar",
      "publicaciones_aula",
      id,
      usuario.id,
      { contenido: pub.contenido, adjuntoUrl: pub.adjuntoUrl },
      { contenido: pubEditada.contenido, adjuntoUrl: pubEditada.adjuntoUrl },
      ip,
    );
    return pubEditada;
  }

  async fijarPublicacion(
    id: string,
    dto: FijarPublicacionDto,
    usuario: AuthenticatedUser,
    ip?: string,
  ): Promise<PublicacionMuroFila> {
    const pub = await this.repository.obtenerPublicacion(id);
    if (!pub) throw new NotFoundException(MENSAJES_INTERACCION.PUBLICACION_NO_ENCONTRADA);

    const curso = await this.ctx.requerirCurso(pub.cursoSeccionId);
    if (!(await this.ctx.esDocenteDelCurso(curso, usuario))) {
      throw new ForbiddenException(MENSAJES_INTERACCION.SOLO_DOCENTE_FIJA);
    }

    const pubActualizada = await this.repository.fijarPublicacion(id, dto.fijada);
    await this.ctx.auditar(
      "actualizar",
      "publicaciones_aula",
      id,
      usuario.id,
      { fijada: pub.fijada },
      { fijada: dto.fijada },
      ip,
    );
    return pubActualizada;
  }

  async votarEncuesta(
    publicacionId: string,
    dto: VotarEncuestaDto,
    usuario: AuthenticatedUser,
    ip?: string,
  ): Promise<PublicacionMuroFila> {
    const pub = await this.repository.obtenerPublicacion(publicacionId, usuario.id);
    if (!pub || !pub.vigente) {
      throw new NotFoundException(MENSAJES_INTERACCION.PUBLICACION_NO_ENCONTRADA);
    }
    if (!pub.encuesta) {
      throw new BadRequestException("Esta publicación no tiene una encuesta.");
    }
    if (pub.encuesta.cerrada) {
      throw new BadRequestException("La encuesta ya fue cerrada.");
    }

    const curso = await this.ctx.requerirCurso(pub.cursoSeccionId);
    await this.ctx.verificarParticipante(curso, usuario);
    await this.ctx.verificarAnioAbierto(pub.cursoSeccionId);

    const existeOpcion = pub.encuesta.opciones.some((o) => o.id === dto.opcionId);
    if (!existeOpcion) {
      throw new BadRequestException("La opción seleccionada no pertenece a la encuesta.");
    }

    const actualizada = await this.repository.votarEncuesta(
      publicacionId,
      usuario.id,
      dto.opcionId,
    );
    await this.ctx.auditar(
      "actualizar",
      "publicaciones_aula",
      publicacionId,
      usuario.id,
      null,
      { accion: "votar_encuesta", opcionId: dto.opcionId },
      ip,
    );
    return actualizada;
  }

  async cerrarEncuesta(
    publicacionId: string,
    dto: CerrarEncuestaDto,
    usuario: AuthenticatedUser,
    ip?: string,
  ): Promise<PublicacionMuroFila> {
    const pub = await this.repository.obtenerPublicacion(publicacionId, usuario.id);
    if (!pub || !pub.vigente) {
      throw new NotFoundException(MENSAJES_INTERACCION.PUBLICACION_NO_ENCONTRADA);
    }
    if (!pub.encuesta) {
      throw new BadRequestException("Esta publicación no tiene una encuesta.");
    }

    const curso = await this.ctx.requerirCurso(pub.cursoSeccionId);
    if (!(await this.ctx.esDocenteDelCurso(curso, usuario))) {
      throw new ForbiddenException("Solo el docente del aula puede cerrar o reabrir encuestas.");
    }

    const actualizada = await this.repository.cerrarEncuesta(
      publicacionId,
      dto.cerrada,
      usuario.id,
    );
    await this.ctx.auditar(
      "actualizar",
      "publicaciones_aula",
      publicacionId,
      usuario.id,
      { encuestaCerrada: pub.encuesta.cerrada },
      { encuestaCerrada: dto.cerrada },
      ip,
    );
    return actualizada;
  }

  private parsearYValidarEncuesta(raw?: string): EncuestaPublicacionDef | null {
    if (!raw || !raw.trim()) return null;
    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      throw new BadRequestException("El formato de la encuesta no es válido.");
    }
    if (!parsed || typeof parsed !== "object") {
      throw new BadRequestException("El formato de la encuesta no es válido.");
    }
    const obj = parsed as { pregunta?: unknown; opciones?: unknown };
    const pregunta = typeof obj.pregunta === "string" ? obj.pregunta.trim() : "";
    if (pregunta.length < 3 || pregunta.length > 250) {
      throw new BadRequestException(
        "La pregunta de la encuesta debe tener entre 3 y 250 caracteres.",
      );
    }
    if (!Array.isArray(obj.opciones)) {
      throw new BadRequestException("La encuesta debe incluir entre 2 y 6 opciones.");
    }
    const opcionesLimpias = obj.opciones
      .map((o) => (typeof o === "string" ? o.trim() : ""))
      .filter((o) => o.length > 0);
    const unicas = Array.from(new Set(opcionesLimpias));
    if (unicas.length < 2 || unicas.length > 6) {
      throw new BadRequestException("La encuesta debe tener entre 2 y 6 opciones distintas.");
    }
    return {
      pregunta,
      cerrada: false,
      opciones: unicas.map((texto, idx) => ({ id: `opt_${idx + 1}`, texto })),
    };
  }

  // ── Comentarios del muro ─────────────────────────────────────────────────

  async listarComentarios(
    publicacionId: string,
    usuario: AuthenticatedUser,
  ): Promise<ComentarioMuroFila[]> {
    const pub = await this.repository.obtenerPublicacion(publicacionId);
    if (!pub) throw new NotFoundException(MENSAJES_INTERACCION.PUBLICACION_NO_ENCONTRADA);

    const curso = await this.ctx.requerirCurso(pub.cursoSeccionId);
    const participante = await this.ctx.verificarParticipante(curso, usuario, true);
    const revisaOcultos = participante.esDocente || this.ctx.esRolDeSeguimiento(usuario);
    if (!pub.vigente && !revisaOcultos) {
      throw new NotFoundException(MENSAJES_INTERACCION.PUBLICACION_NO_ENCONTRADA);
    }
    return this.repository.listarComentarios(publicacionId, false);
  }

  async crearComentario(
    publicacionId: string,
    dto: CrearComentarioDto,
    usuario: AuthenticatedUser,
    ip?: string,
  ): Promise<ComentarioMuroFila> {
    const pub = await this.repository.obtenerPublicacion(publicacionId);
    if (!pub) throw new NotFoundException(MENSAJES_INTERACCION.PUBLICACION_NO_ENCONTRADA);

    const curso = await this.ctx.requerirCurso(pub.cursoSeccionId);
    await this.ctx.verificarParticipante(curso, usuario);
    await this.ctx.verificarAnioAbierto(pub.cursoSeccionId);
    if (!pub.vigente) {
      throw new NotFoundException(MENSAJES_INTERACCION.PUBLICACION_NO_ENCONTRADA);
    }

    const validacionTexto = validarTextoOAdjunto(dto.contenido, false);
    if (!validacionTexto.valido) throw new BadRequestException(validacionTexto.mensaje);

    const comentario = await this.repository.crearComentario({
      publicacionId,
      autorId: usuario.id,
      contenido: dto.contenido.trim(),
    });

    await avisarComentarioMuro(
      this.repository,
      this.notificaciones,
      curso,
      pub,
      usuario,
      comentario,
    );
    await this.ctx.auditar(
      "crear",
      "comentarios_publicacion",
      comentario.id,
      usuario.id,
      null,
      { contenido: comentario.contenido },
      ip,
    );
    return { ...comentario, cursoSeccionId: pub.cursoSeccionId };
  }

  async editarComentario(
    id: string,
    dto: EditarComentarioDto,
    usuario: AuthenticatedUser,
    ip?: string,
  ): Promise<ComentarioMuroFila> {
    const com = await this.repository.obtenerComentario(id);
    if (!com) throw new NotFoundException(MENSAJES_INTERACCION.COMENTARIO_NO_ENCONTRADO);

    const pub = await this.repository.obtenerPublicacion(com.publicacionId);
    if (pub) await this.ctx.verificarAnioAbierto(pub.cursoSeccionId);

    if (com.autorId !== usuario.id) {
      throw new ForbiddenException(MENSAJES_INTERACCION.SOLO_AUTOR_EDITA);
    }
    if (!estaDentroDePlazoEdicion(com.creadoEn)) {
      throw new BadRequestException(MENSAJES_INTERACCION.EDICION_FUERA_DE_PLAZO);
    }

    const validacionTexto = validarTextoOAdjunto(dto.contenido, false);
    if (!validacionTexto.valido) throw new BadRequestException(validacionTexto.mensaje);

    const comEditado = await this.repository.actualizarComentario(id, {
      contenido: dto.contenido.trim(),
    });
    await this.ctx.auditar(
      "actualizar",
      "comentarios_publicacion",
      id,
      usuario.id,
      { contenido: com.contenido },
      { contenido: comEditado.contenido },
      ip,
    );
    return pub ? { ...comEditado, cursoSeccionId: pub.cursoSeccionId } : comEditado;
  }

  // ── Chat grupal del curso ────────────────────────────────────────────────

  async listarMensajesChat(
    cursoSeccionId: string,
    usuario: AuthenticatedUser,
  ): Promise<MensajeChatFila[]> {
    const curso = await this.ctx.requerirCurso(cursoSeccionId);
    await this.ctx.verificarParticipante(curso, usuario, true);
    const mensajes = await this.repository.listarMensajesChat(cursoSeccionId, false);
    await this.repository.actualizarUltimaLecturaChat(cursoSeccionId, usuario.id);
    return mensajes;
  }

  async enviarMensajeChat(
    cursoSeccionId: string,
    dto: EnviarMensajeChatDto,
    usuario: AuthenticatedUser,
    archivo?: Express.Multer.File,
  ): Promise<MensajeChatFila> {
    const curso = await this.ctx.requerirCurso(cursoSeccionId);
    await this.ctx.verificarParticipante(curso, usuario);
    await this.ctx.verificarAnioAbierto(cursoSeccionId);

    const adjuntoUrl = await this.guardarAdjuntoChat(archivo, dto.enlaceAdjunto);
    const validacionTexto = validarTextoOAdjunto(dto.mensaje, Boolean(adjuntoUrl));
    if (!validacionTexto.valido) throw new BadRequestException(validacionTexto.mensaje);

    const msg = await this.repository.enviarMensajeChat({
      cursoSeccionId,
      emisorId: usuario.id,
      contenido: dto.mensaje?.trim() || "",
      adjuntoUrl,
    });
    await this.repository.actualizarUltimaLecturaChat(cursoSeccionId, usuario.id);
    return msg;
  }

  async obtenerMensajesNoLeidosChat(
    cursoSeccionId: string,
    usuario: AuthenticatedUser,
  ): Promise<{ noLeidos: number }> {
    const curso = await this.ctx.requerirCurso(cursoSeccionId);
    await this.ctx.verificarParticipante(curso, usuario, true);
    return {
      noLeidos: await this.repository.contarMensajesNoLeidosChat(cursoSeccionId, usuario.id),
    };
  }

  async marcarChatLeido(
    cursoSeccionId: string,
    usuario: AuthenticatedUser,
  ): Promise<{ ok: boolean }> {
    const curso = await this.ctx.requerirCurso(cursoSeccionId);
    await this.ctx.verificarParticipante(curso, usuario, true);
    await this.repository.actualizarUltimaLecturaChat(cursoSeccionId, usuario.id);
    return { ok: true };
  }

  // ── Moderación docente ───────────────────────────────────────────────────

  ocultarContenido(
    tipo: TipoModeracion,
    id: string,
    dto: OcultarContenidoDto,
    usuario: AuthenticatedUser,
    ip?: string,
  ): Promise<{ mensaje: string; cursoSeccionId: string }> {
    return this.moderacion.ocultarContenido(tipo, id, dto, usuario, ip);
  }

  restaurarContenido(
    tipo: TipoModeracion,
    id: string,
    usuario: AuthenticatedUser,
    ip?: string,
  ): Promise<{ mensaje: string; cursoSeccionId: string }> {
    return this.moderacion.restaurarContenido(tipo, id, usuario, ip);
  }

  listarHistorialModeracion(
    cursoSeccionId: string,
    usuario: AuthenticatedUser,
  ): Promise<HistorialModeracionFila[]> {
    return this.moderacion.listarHistorialModeracion(cursoSeccionId, usuario);
  }

  // ── Persistencia de adjuntos ─────────────────────────────────────────────

  private async resolverAdjuntosEdicion(
    pub: PublicacionMuroFila,
    dto: EditarPublicacionDto,
    archivoOArchivos?: Express.Multer.File | Express.Multer.File[],
  ): Promise<{
    adjuntosFinales: AdjuntoPublicacion[];
    adjuntoUrl: string | null;
    actualizoAdjuntos: boolean;
  }> {
    const archivos = normalizarArchivosSubidos(archivoOArchivos);
    const existentes = obtenerAdjuntosDePublicacion(pub);
    const usaMultiAdjunto =
      dto.adjuntosConservados !== undefined ||
      dto.enlacesAdjuntos !== undefined ||
      archivos.length > 1;

    if (usaMultiAdjunto) {
      const conservados =
        dto.adjuntosConservados !== undefined
          ? parsearAdjuntosConservados(dto.adjuntosConservados, existentes)
          : existentes;
      const enlacesNuevos = parsearEnlacesAdjuntos(dto.enlacesAdjuntos, dto.enlaceAdjunto);
      const finales = await this.guardarMultiplesAdjuntos(archivos, enlacesNuevos, conservados);
      return {
        adjuntosFinales: finales,
        adjuntoUrl: finales[0]?.url ?? null,
        actualizoAdjuntos: true,
      };
    }

    const cambiaEnlace = dto.enlaceAdjunto !== undefined && dto.enlaceAdjunto !== pub.adjuntoUrl;
    if (archivos.length === 1 || cambiaEnlace) {
      const nuevos = await this.guardarMultiplesAdjuntos(
        archivos,
        parsearEnlacesAdjuntos(undefined, dto.enlaceAdjunto),
        [],
      );
      return {
        adjuntosFinales: nuevos,
        adjuntoUrl: nuevos[0]?.url ?? null,
        actualizoAdjuntos: true,
      };
    }

    return { adjuntosFinales: existentes, adjuntoUrl: pub.adjuntoUrl, actualizoAdjuntos: false };
  }

  private async guardarMultiplesAdjuntos(
    archivos: Express.Multer.File[],
    enlaces: string[],
    conservados: AdjuntoPublicacion[],
  ): Promise<AdjuntoPublicacion[]> {
    validarLimitesAdjuntosMuro(
      archivos.length,
      conservados.length + archivos.length + enlaces.length,
    );

    const nuevosArchivos: AdjuntoPublicacion[] = [];
    for (const archivo of archivos) {
      validarArchivoInteraccion(archivo);
      const guardado = await this.ctx.guardarArchivoLocal(CARPETA_INTERACCION, archivo, true);
      nuevosArchivos.push({
        tipo: "archivo",
        url: guardado.url,
        nombre: archivo.originalname,
      });
    }

    const urlsExistentes = new Set(conservados.map((a) => a.url));
    const nuevosEnlaces: AdjuntoPublicacion[] = enlaces
      .filter((url) => !urlsExistentes.has(url))
      .map((url) => ({ tipo: "enlace", url }));

    return [...conservados, ...nuevosArchivos, ...nuevosEnlaces];
  }

  private async guardarAdjuntoChat(
    archivo?: Express.Multer.File,
    enlace?: string,
  ): Promise<string | null> {
    if (archivo) {
      validarArchivoInteraccion(archivo);
      const guardado = await this.ctx.guardarArchivoLocal(CARPETA_INTERACCION, archivo, true);
      return guardado.url;
    }
    const direccion = enlace?.trim();
    if (!direccion) return null;
    if (!esEnlaceValido(direccion)) {
      throw new BadRequestException(MENSAJES_AULA_VIRTUAL.ENLACE_INVALIDO);
    }
    return direccion;
  }
}
