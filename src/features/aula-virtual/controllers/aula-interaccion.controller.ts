import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  UploadedFile,
  UploadedFiles,
  UseInterceptors,
} from "@nestjs/common";
import { FileFieldsInterceptor, FileInterceptor } from "@nestjs/platform-express";
import {
  ApiBearerAuth,
  ApiConsumes,
  ApiHeader,
  ApiOperation,
  ApiParam,
  ApiTags,
} from "@nestjs/swagger";
import { HEADER_ANIO_ACADEMICO } from "../../../common/anio-lectivo";
import { ClientInfo, type ClientInfoData, CurrentUser } from "../../../common/decorators";
import type { AuthenticatedUser } from "../../auth/interfaces/jwt-payload.interface";
import {
  LIMITE_DURO_SUBIDA_BYTES,
  MAX_ARCHIVOS_PUBLICACION_MURO,
  type TipoModeracion,
} from "../constants";
import {
  CerrarEncuestaDto,
  CrearComentarioDto,
  CrearPublicacionDto,
  EditarComentarioDto,
  EditarPublicacionDto,
  EnviarMensajeChatDto,
  FijarPublicacionDto,
  OcultarContenidoDto,
  RegistrarActividadDto,
  VotarEncuestaDto,
} from "../dto";
import { ChatAulaGateway } from "../gateways/chat-aula.gateway";
import type {
  ActividadEstudianteMaterial,
  ActividadEstudianteTarea,
  ComentarioMuroFila,
  HistorialModeracionFila,
  MensajeChatFila,
  PublicacionMuroFila,
} from "../interfaces";
import { AulaActividadService, AulaInteraccionService } from "../services";
import { BimestreAbierto } from "../../cierre-bimestre/bimestre-abierto.guard";

const OPCIONES_SUBIDA = { limits: { fileSize: LIMITE_DURO_SUBIDA_BYTES } };
const CAMPOS_ARCHIVOS_MURO = [
  { name: "archivos", maxCount: MAX_ARCHIVOS_PUBLICACION_MURO },
  { name: "archivo", maxCount: 1 },
];

type ArchivosMuroSubidos = {
  archivos?: Express.Multer.File[];
  archivo?: Express.Multer.File[];
};

function extraerArchivosMuro(files?: ArchivosMuroSubidos): Express.Multer.File[] {
  return [...(files?.archivos ?? []), ...(files?.archivo ?? [])];
}

@ApiTags("Aula virtual - Interacción y actividad")
@ApiBearerAuth()
@ApiHeader({
  name: HEADER_ANIO_ACADEMICO,
  required: false,
  description: "Año lectivo de trabajo. Si se omite, se opera con el año en curso.",
})
@Controller("aula-virtual")
export class AulaInteraccionController {
  constructor(
    private readonly interaccionSvc: AulaInteraccionService,
    private readonly actividadSvc: AulaActividadService,
    private readonly chatGateway: ChatAulaGateway,
  ) {}

  @Get("cursos/:cursoSeccionId/muro")
  @ApiOperation({ summary: "Listar publicaciones del muro del curso" })
  @ApiParam({ name: "cursoSeccionId", description: "UUID del curso de la sección" })
  async listarMuro(
    @Param("cursoSeccionId", ParseUUIDPipe) cursoSeccionId: string,
    @CurrentUser() usuario: AuthenticatedUser,
  ): Promise<PublicacionMuroFila[]> {
    return this.interaccionSvc.listarPublicacionesMuro(cursoSeccionId, usuario);
  }

  @Post("cursos/:cursoSeccionId/muro")
  @UseInterceptors(FileFieldsInterceptor(CAMPOS_ARCHIVOS_MURO, OPCIONES_SUBIDA))
  @ApiConsumes("multipart/form-data")
  @ApiOperation({ summary: "Publicar en el muro del curso (admite múltiples archivos y enlaces)" })
  @ApiParam({ name: "cursoSeccionId", description: "UUID del curso de la sección" })
  async crearPublicacion(
    @Param("cursoSeccionId", ParseUUIDPipe) cursoSeccionId: string,
    @Body() dto: CrearPublicacionDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @UploadedFiles() files?: ArchivosMuroSubidos,
    @ClientInfo() clientInfo?: ClientInfoData,
  ): Promise<PublicacionMuroFila> {
    const pub = await this.interaccionSvc.crearPublicacion(
      cursoSeccionId,
      dto,
      usuario,
      extraerArchivosMuro(files),
      clientInfo?.ip,
    );
    this.chatGateway.emitirEventoMuro(cursoSeccionId, "muro:publicacion_creada", {
      publicacion: pub,
    });
    return pub;
  }

  @BimestreAbierto({ entidad: "publicacionMuro", param: "id" })
  @Patch("muro/publicaciones/:id")
  @UseInterceptors(FileFieldsInterceptor(CAMPOS_ARCHIVOS_MURO, OPCIONES_SUBIDA))
  @ApiConsumes("multipart/form-data")
  @ApiOperation({ summary: "Editar una publicación dentro de los 15 minutos" })
  @ApiParam({ name: "id", description: "UUID de la publicación" })
  async editarPublicacion(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: EditarPublicacionDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @UploadedFiles() files?: ArchivosMuroSubidos,
    @ClientInfo() clientInfo?: ClientInfoData,
  ): Promise<PublicacionMuroFila> {
    const pub = await this.interaccionSvc.editarPublicacion(
      id,
      dto,
      usuario,
      extraerArchivosMuro(files),
      clientInfo?.ip,
    );
    this.chatGateway.emitirEventoMuro(pub.cursoSeccionId, "muro:publicacion_actualizada", {
      publicacion: pub,
    });
    return pub;
  }

  @BimestreAbierto({ entidad: "publicacionMuro", param: "id" })
  @Patch("muro/publicaciones/:id/fijar")
  @ApiOperation({ summary: "Fijar o desfijar publicación arriba del muro (solo docente)" })
  @ApiParam({ name: "id", description: "UUID de la publicación" })
  async fijarPublicacion(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: FijarPublicacionDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() clientInfo?: ClientInfoData,
  ): Promise<PublicacionMuroFila> {
    const pub = await this.interaccionSvc.fijarPublicacion(id, dto, usuario, clientInfo?.ip);
    this.chatGateway.emitirEventoMuro(pub.cursoSeccionId, "muro:publicacion_actualizada", {
      publicacion: pub,
    });
    return pub;
  }

  @BimestreAbierto({ entidad: "publicacionMuro", param: "id" })
  @Post("muro/publicaciones/:id/votar")
  @ApiOperation({ summary: "Registrar o cambiar voto en una encuesta del muro" })
  @ApiParam({ name: "id", description: "UUID de la publicación" })
  async votarEncuesta(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: VotarEncuestaDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() clientInfo?: ClientInfoData,
  ): Promise<PublicacionMuroFila> {
    const pub = await this.interaccionSvc.votarEncuesta(id, dto, usuario, clientInfo?.ip);
    this.chatGateway.emitirEventoMuro(pub.cursoSeccionId, "muro:publicacion_actualizada", {
      publicacion: pub,
    });
    return pub;
  }

  @BimestreAbierto({ entidad: "publicacionMuro", param: "id" })
  @Patch("muro/publicaciones/:id/cerrar-encuesta")
  @ApiOperation({ summary: "Cerrar o reabrir una encuesta del muro (solo docente)" })
  @ApiParam({ name: "id", description: "UUID de la publicación" })
  async cerrarEncuesta(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: CerrarEncuestaDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() clientInfo?: ClientInfoData,
  ): Promise<PublicacionMuroFila> {
    const pub = await this.interaccionSvc.cerrarEncuesta(id, dto, usuario, clientInfo?.ip);
    this.chatGateway.emitirEventoMuro(pub.cursoSeccionId, "muro:publicacion_actualizada", {
      publicacion: pub,
    });
    return pub;
  }

  @Get("muro/publicaciones/:id/comentarios")
  @ApiOperation({ summary: "Listar comentarios de una publicación" })
  @ApiParam({ name: "id", description: "UUID de la publicación" })
  async listarComentarios(
    @Param("id", ParseUUIDPipe) id: string,
    @CurrentUser() usuario: AuthenticatedUser,
  ): Promise<ComentarioMuroFila[]> {
    return this.interaccionSvc.listarComentarios(id, usuario);
  }

  @BimestreAbierto({ entidad: "publicacionMuro", param: "id" })
  @Post("muro/publicaciones/:id/comentarios")
  @ApiOperation({ summary: "Comentar una publicación" })
  @ApiParam({ name: "id", description: "UUID de la publicación" })
  async crearComentario(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: CrearComentarioDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() clientInfo?: ClientInfoData,
  ): Promise<ComentarioMuroFila> {
    const comentario = await this.interaccionSvc.crearComentario(id, dto, usuario, clientInfo?.ip);
    if (comentario.cursoSeccionId) {
      this.chatGateway.emitirEventoMuro(comentario.cursoSeccionId, "muro:comentario_creado", {
        publicacionId: id,
        comentario,
      });
    }
    return comentario;
  }

  @BimestreAbierto({ entidad: "comentarioMuro", param: "id" })
  @Patch("muro/comentarios/:id")
  @ApiOperation({ summary: "Editar un comentario dentro de los 15 minutos" })
  @ApiParam({ name: "id", description: "UUID del comentario" })
  async editarComentario(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: EditarComentarioDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() clientInfo?: ClientInfoData,
  ): Promise<ComentarioMuroFila> {
    const comentario = await this.interaccionSvc.editarComentario(id, dto, usuario, clientInfo?.ip);
    if (comentario.cursoSeccionId) {
      this.chatGateway.emitirEventoMuro(comentario.cursoSeccionId, "muro:comentario_creado", {
        publicacionId: comentario.publicacionId,
        comentario,
      });
    }
    return comentario;
  }

  @Get("cursos/:cursoSeccionId/chat")
  @ApiOperation({ summary: "Listar mensajes del chat grupal del curso" })
  @ApiParam({ name: "cursoSeccionId", description: "UUID del curso de la sección" })
  async listarChat(
    @Param("cursoSeccionId", ParseUUIDPipe) cursoSeccionId: string,
    @CurrentUser() usuario: AuthenticatedUser,
  ): Promise<MensajeChatFila[]> {
    return this.interaccionSvc.listarMensajesChat(cursoSeccionId, usuario);
  }

  @Post("cursos/:cursoSeccionId/chat")
  @UseInterceptors(FileInterceptor("archivo", OPCIONES_SUBIDA))
  @ApiConsumes("multipart/form-data")
  @ApiOperation({ summary: "Enviar mensaje al chat grupal del curso" })
  @ApiParam({ name: "cursoSeccionId", description: "UUID del curso de la sección" })
  async enviarMensajeChat(
    @Param("cursoSeccionId", ParseUUIDPipe) cursoSeccionId: string,
    @Body() dto: EnviarMensajeChatDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @UploadedFile() archivo?: Express.Multer.File,
  ): Promise<MensajeChatFila> {
    const mensaje = await this.interaccionSvc.enviarMensajeChat(
      cursoSeccionId,
      dto,
      usuario,
      archivo,
    );
    void this.chatGateway.emitirNuevoMensaje(cursoSeccionId, mensaje);
    return mensaje;
  }

  @Get("cursos/:cursoSeccionId/chat/no-leidos")
  @ApiOperation({ summary: "Contador de mensajes sin leer en el chat grupal" })
  @ApiParam({ name: "cursoSeccionId", description: "UUID del curso de la sección" })
  async obtenerMensajesNoLeidosChat(
    @Param("cursoSeccionId", ParseUUIDPipe) cursoSeccionId: string,
    @CurrentUser() usuario: AuthenticatedUser,
  ): Promise<{ noLeidos: number }> {
    return this.interaccionSvc.obtenerMensajesNoLeidosChat(cursoSeccionId, usuario);
  }

  @Post("cursos/:cursoSeccionId/chat/marcar-leido")
  @ApiOperation({ summary: "Marcar el chat grupal como leído" })
  @ApiParam({ name: "cursoSeccionId", description: "UUID del curso de la sección" })
  async marcarChatLeido(
    @Param("cursoSeccionId", ParseUUIDPipe) cursoSeccionId: string,
    @CurrentUser() usuario: AuthenticatedUser,
  ): Promise<{ ok: boolean }> {
    return this.interaccionSvc.marcarChatLeido(cursoSeccionId, usuario);
  }

  @Post("moderacion/:tipo/:id/ocultar")
  @ApiOperation({ summary: "Ocultar publicación, comentario o mensaje por moderación (docente)" })
  @ApiParam({ name: "tipo", enum: ["publicacion", "comentario", "chat"] })
  @ApiParam({ name: "id", description: "UUID del contenido a ocultar" })
  async ocultarContenido(
    @Param("tipo") tipo: TipoModeracion,
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: OcultarContenidoDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() clientInfo?: ClientInfoData,
  ): Promise<{ mensaje: string }> {
    const res = await this.interaccionSvc.ocultarContenido(tipo, id, dto, usuario, clientInfo?.ip);
    if (tipo === "chat") {
      this.chatGateway.emitirMensajeModerado(res.cursoSeccionId, id, false);
    } else {
      this.chatGateway.emitirEventoMuro(res.cursoSeccionId, "muro:moderado", {
        tipo,
        id,
        vigente: false,
      });
    }
    return { mensaje: res.mensaje };
  }

  @Post("moderacion/:tipo/:id/restaurar")
  @ApiOperation({ summary: "Restaurar publicación, comentario o mensaje ocultado (docente)" })
  @ApiParam({ name: "tipo", enum: ["publicacion", "comentario", "chat"] })
  @ApiParam({ name: "id", description: "UUID del contenido a restaurar" })
  async restaurarContenido(
    @Param("tipo") tipo: TipoModeracion,
    @Param("id", ParseUUIDPipe) id: string,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() clientInfo?: ClientInfoData,
  ): Promise<{ mensaje: string }> {
    const res = await this.interaccionSvc.restaurarContenido(tipo, id, usuario, clientInfo?.ip);
    if (tipo === "chat") {
      this.chatGateway.emitirMensajeModerado(res.cursoSeccionId, id, true);
    } else {
      this.chatGateway.emitirEventoMuro(res.cursoSeccionId, "muro:moderado", {
        tipo,
        id,
        vigente: true,
      });
    }
    return { mensaje: res.mensaje };
  }

  @Get("cursos/:cursoSeccionId/moderacion")
  @ApiOperation({ summary: "Historial de moderación del curso (docente y directivos)" })
  @ApiParam({ name: "cursoSeccionId", description: "UUID del curso de la sección" })
  async listarHistorialModeracion(
    @Param("cursoSeccionId", ParseUUIDPipe) cursoSeccionId: string,
    @CurrentUser() usuario: AuthenticatedUser,
  ): Promise<HistorialModeracionFila[]> {
    return this.interaccionSvc.listarHistorialModeracion(cursoSeccionId, usuario);
  }

  @Post("actividad")
  @ApiOperation({
    summary: "Registrar actividad automática de un estudiante en un material o tarea",
  })
  async registrarActividad(
    @Body() dto: RegistrarActividadDto,
    @CurrentUser() usuario: AuthenticatedUser,
  ): Promise<{ ok: boolean }> {
    return this.actividadSvc.registrarActividad(dto, usuario);
  }

  @Get("materiales/:materialId/actividad")
  @ApiOperation({ summary: "Ver qué estudiantes revisaron o descargaron un material" })
  @ApiParam({ name: "materialId", description: "UUID del material" })
  async obtenerActividadMaterial(
    @Param("materialId", ParseUUIDPipe) materialId: string,
    @CurrentUser() usuario: AuthenticatedUser,
  ): Promise<ActividadEstudianteMaterial[]> {
    return this.actividadSvc.obtenerActividadMaterial(materialId, usuario);
  }

  @Get("tareas/:tareaId/actividad")
  @ApiOperation({ summary: "Ver qué estudiantes abrieron o completaron una tarea" })
  @ApiParam({ name: "tareaId", description: "UUID de la tarea" })
  async obtenerActividadTarea(
    @Param("tareaId", ParseUUIDPipe) tareaId: string,
    @CurrentUser() usuario: AuthenticatedUser,
  ): Promise<ActividadEstudianteTarea[]> {
    return this.actividadSvc.obtenerActividadTarea(tareaId, usuario);
  }
}
