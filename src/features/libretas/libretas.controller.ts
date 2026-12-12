import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Header,
  NotFoundException,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  StreamableFile,
  UploadedFiles,
  UseInterceptors,
} from "@nestjs/common";
import { FilesInterceptor } from "@nestjs/platform-express";
import { createReadStream, existsSync } from "node:fs";
import { ApiBearerAuth, ApiConsumes, ApiHeader, ApiTags } from "@nestjs/swagger";
import { HEADER_ANIO_ACADEMICO } from "@/common/anio-lectivo";
import { MENU_LIBRETAS, MENU_MIS_LIBRETAS } from "@/common/constants";
import { ClientInfo, type ClientInfoData, CurrentUser, MenuAccess } from "@/common/decorators";
import type { AuthenticatedUser } from "@/features/auth/interfaces/jwt-payload.interface";
import { MAX_ARCHIVOS_POR_CARGA, MAX_BYTES_PDF, MENSAJES_LIBRETAS } from "./constants";
import {
  CambiarAlcanceLibretasDto,
  CambiarFechaLibretasDto,
  ProgramarLibretasDto,
  PublicarLibretasDto,
  VistaPreviaLibretasDto,
} from "./dto";
import type { ActorLibreta, ArchivoCarga, AsignacionManual } from "./interfaces";
import { LibretasService } from "./libretas.service";
import { cargaLibretasEnMemoria } from "./utils/carga-libretas-en-memoria";

interface ArchivoMulter {
  originalname: string;
  mimetype: string;
  size: number;
  buffer: Buffer;
}

function decodificarNombreArchivo(nombre: string): string {
  // Multer/Busboy decodifica originalname como latin1; restauramos UTF-8 y normalizamos a NFC (macOS usa NFD).
  const decodificado = Buffer.from(nombre, "latin1").toString("utf8");
  const limpio = decodificado.includes("\uFFFD") ? nombre : decodificado;
  return limpio.normalize("NFC");
}

function aCarga(archivos: ArchivoMulter[] | undefined): ArchivoCarga[] {
  return (archivos ?? []).map((archivo) => ({
    nombre: decodificarNombreArchivo(archivo.originalname),
    mime: archivo.mimetype,
    tamanoBytes: archivo.size,
    buffer: archivo.buffer,
  }));
}

function actorDe(usuario: AuthenticatedUser): ActorLibreta {
  return {
    id: usuario.id,
    roleId: usuario.roleId,
    role: usuario.role,
    personaId: usuario.personaId,
  };
}

function leerAsignaciones(raw?: string): AsignacionManual[] {
  if (!raw?.trim()) return [];
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw) as unknown;
  } catch {
    throw new BadRequestException(MENSAJES_LIBRETAS.ASIGNACION_INVALIDA);
  }
  if (!Array.isArray(parsed)) {
    throw new BadRequestException(MENSAJES_LIBRETAS.ASIGNACION_INVALIDA);
  }
  return parsed.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const fila = item as Record<string, unknown>;
    if (typeof fila.nombreArchivo !== "string" || typeof fila.matriculaId !== "string") return [];
    return [
      {
        nombreArchivo: fila.nombreArchivo,
        matriculaId: fila.matriculaId,
        motivo: typeof fila.motivo === "string" ? fila.motivo : undefined,
        origen: fila.origen === "ocr" ? "ocr" : undefined,
      },
    ];
  });
}

@ApiTags("Libretas")
@ApiBearerAuth()
@ApiHeader({ name: HEADER_ANIO_ACADEMICO, required: false })
@Controller("libretas")
export class LibretasController {
  constructor(private readonly service: LibretasService) {}

  @Get("contexto")
  @MenuAccess(MENU_LIBRETAS)
  contexto(@CurrentUser() usuario: AuthenticatedUser) {
    return this.service.contexto(actorDe(usuario));
  }

  @Post("programar")
  @MenuAccess(MENU_LIBRETAS)
  programar(
    @Body() dto: ProgramarLibretasDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() clientInfo: ClientInfoData,
  ) {
    return this.service.programar(dto.periodoId, dto.fechaLimite, actorDe(usuario), clientInfo.ip);
  }

  @Patch("programaciones/:periodoId")
  @MenuAccess(MENU_LIBRETAS)
  cambiarFecha(
    @Param("periodoId", ParseUUIDPipe) periodoId: string,
    @Body() dto: CambiarFechaLibretasDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() clientInfo: ClientInfoData,
  ) {
    return this.service.cambiarFecha(periodoId, dto.fechaLimite, actorDe(usuario), clientInfo.ip);
  }

  @Post("vista-previa")
  @MenuAccess(MENU_LIBRETAS)
  @ApiConsumes("multipart/form-data")
  @UseInterceptors(
    FilesInterceptor("archivos", MAX_ARCHIVOS_POR_CARGA, {
      storage: cargaLibretasEnMemoria,
      limits: { fileSize: MAX_BYTES_PDF },
    }),
  )
  vistaPrevia(
    @UploadedFiles() archivos: ArchivoMulter[],
    @Body() dto: VistaPreviaLibretasDto,
    @CurrentUser() usuario: AuthenticatedUser,
  ) {
    return this.service.vistaPrevia(
      dto.seccionId,
      dto.periodoId,
      aCarga(archivos),
      actorDe(usuario),
      true,
    );
  }

  @Post("vista-previa/pdf")
  @MenuAccess(MENU_LIBRETAS)
  @Header("Cache-Control", "private, no-store")
  @ApiConsumes("multipart/form-data")
  @UseInterceptors(
    FilesInterceptor("archivos", 1, {
      storage: cargaLibretasEnMemoria,
      limits: { fileSize: MAX_BYTES_PDF },
    }),
  )
  async vistaPreviaPdf(
    @UploadedFiles() archivos: ArchivoMulter[],
    @Body() dto: VistaPreviaLibretasDto,
    @CurrentUser() usuario: AuthenticatedUser,
  ): Promise<StreamableFile> {
    const documento = await this.service.vistaPreviaPdf(
      dto.seccionId,
      dto.periodoId,
      aCarga(archivos),
      actorDe(usuario),
    );
    return new StreamableFile(documento, {
      type: "application/pdf",
      disposition: 'inline; filename="libreta-sga.pdf"',
    });
  }

  @Post("publicar")
  @MenuAccess(MENU_LIBRETAS)
  @ApiConsumes("multipart/form-data")
  @UseInterceptors(
    FilesInterceptor("archivos", MAX_ARCHIVOS_POR_CARGA, {
      storage: cargaLibretasEnMemoria,
      limits: { fileSize: MAX_BYTES_PDF },
    }),
  )
  publicar(
    @UploadedFiles() archivos: ArchivoMulter[],
    @Body() dto: PublicarLibretasDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() clientInfo: ClientInfoData,
  ) {
    return this.service.publicar(
      dto.seccionId,
      dto.periodoId,
      aCarga(archivos),
      leerAsignaciones(dto.asignaciones),
      actorDe(usuario),
      clientInfo.ip,
      true,
    );
  }

  @Get("alcances")
  @MenuAccess(MENU_LIBRETAS)
  alcances(@CurrentUser() usuario: AuthenticatedUser) {
    return this.service.listarAlcances(actorDe(usuario));
  }

  @Patch("alcances")
  @MenuAccess(MENU_LIBRETAS)
  cambiarAlcance(
    @Body() dto: CambiarAlcanceLibretasDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() clientInfo: ClientInfoData,
  ) {
    return this.service.cambiarAlcance(dto.rolId, dto.alcance, actorDe(usuario), clientInfo.ip);
  }

  @Get("seguimiento")
  @MenuAccess(MENU_LIBRETAS)
  seguimiento(
    @Query("periodoId", ParseUUIDPipe) periodoId: string,
    @CurrentUser() usuario: AuthenticatedUser,
  ) {
    return this.service.seguimiento(periodoId, actorDe(usuario));
  }

  @Get("seguimiento/:seccionId")
  @MenuAccess(MENU_LIBRETAS)
  detalle(
    @Param("seccionId", ParseUUIDPipe) seccionId: string,
    @Query("periodoId", ParseUUIDPipe) periodoId: string,
    @CurrentUser() usuario: AuthenticatedUser,
  ) {
    return this.service.detalle(seccionId, periodoId, actorDe(usuario));
  }

  @Get("mias")
  @MenuAccess(MENU_MIS_LIBRETAS)
  mias(@CurrentUser() usuario: AuthenticatedUser) {
    return this.service.misLibretas(actorDe(usuario));
  }

  @Get(":id/historial")
  @MenuAccess(MENU_LIBRETAS)
  historial(@Param("id", ParseUUIDPipe) id: string, @CurrentUser() usuario: AuthenticatedUser) {
    return this.service.historial(id, actorDe(usuario));
  }

  @Get(":id/archivo")
  @Header("Cache-Control", "private, no-store")
  async archivo(
    @Param("id", ParseUUIDPipe) id: string,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() clientInfo: ClientInfoData,
  ): Promise<StreamableFile> {
    const archivo = await this.service.abrir(id, actorDe(usuario), clientInfo.ip);
    if ("documento" in archivo && archivo.documento) {
      return new StreamableFile(archivo.documento, {
        type: "application/pdf",
        disposition: 'inline; filename="libreta-sga.pdf"',
      });
    }
    if (!archivo.ruta || !existsSync(archivo.ruta)) {
      throw new NotFoundException("El archivo PDF de la libreta no se encuentra en el servidor.");
    }
    return new StreamableFile(createReadStream(archivo.ruta), {
      type: "application/pdf",
      disposition: `inline; filename="${archivo.nombre.replace(/"/g, "")}"`,
    });
  }
}
