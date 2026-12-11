import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  UploadedFile,
  UseInterceptors,
} from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express";
import { ApiConsumes, ApiOperation, ApiTags } from "@nestjs/swagger";
import { MENU_IMPORTAR_ASISTENCIA } from "../../../common/constants";
import {
  ClientInfo,
  type ClientInfoData,
  CurrentUser,
  MenuAccess,
} from "../../../common/decorators";
import type { AuthenticatedUser } from "../../auth/interfaces/jwt-payload.interface";
import { IMPORTACION_ARCHIVO_MAX_BYTES } from "../constants/importacion-asistencia.constants";
import {
  ConfirmarImportacionDto,
  CorregirMarcasDto,
  CrearImportacionDto,
  VincularEmpleadoDto,
} from "../dto/importacion-asistencia.dto";
import { AccesosService } from "../../credenciales/accesos.service";
import { BuscarAccesosDto } from "../../credenciales/dto";
import { ImportacionAsistenciaService } from "../services/importacion-asistencia.service";

@ApiTags("Importar asistencia del personal (RF-022 V10)")
@MenuAccess(MENU_IMPORTAR_ASISTENCIA)
@Controller("importacion-asistencia")
export class ImportacionAsistenciaController {
  constructor(
    private readonly service: ImportacionAsistenciaService,
    private readonly accesos: AccesosService,
  ) {}

  @Get("personas")
  @ApiOperation({ summary: "Buscar personas por DNI o nombre para vincular un código del reloj" })
  buscarPersonas(@Query() query: BuscarAccesosDto) {
    return this.accesos.buscar(query.q);
  }

  @Get()
  @ApiOperation({ summary: "Importaciones recientes, por mes" })
  listar() {
    return this.service.listar();
  }

  @Get("cierre-disponible")
  @ApiOperation({ summary: "Indica si el usuario puede cerrar la asistencia del mes" })
  cierreDisponible(@CurrentUser() usuario: AuthenticatedUser) {
    return this.service.cierreDisponible(usuario);
  }

  @Post()
  @UseInterceptors(
    FileInterceptor("archivo", {
      limits: { fileSize: IMPORTACION_ARCHIVO_MAX_BYTES + 1024 * 1024 },
    }),
  )
  @ApiConsumes("multipart/form-data")
  @ApiOperation({
    summary: "Subir el Excel del reloj de un mes y generar la vista previa (borrador)",
  })
  crear(
    @UploadedFile() archivo: Express.Multer.File | undefined,
    @Body() dto: CrearImportacionDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() info: ClientInfoData,
  ) {
    return this.service.crear(archivo, dto.mes, usuario, info.ip);
  }

  @Get(":id")
  @ApiOperation({ summary: "Detalle del mes: marcas, tardanzas y descuento por persona" })
  detalle(@Param("id", ParseUUIDPipe) id: string) {
    return this.service.detalle(id);
  }

  @Patch(":id/vinculo")
  @ApiOperation({ summary: "Vincular (o ignorar) un código del reloj con una persona" })
  vincular(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: VincularEmpleadoDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() info: ClientInfoData,
  ) {
    return this.service.vincular(id, dto, usuario, info.ip);
  }

  @Post(":id/ignorar-sin-vincular")
  @HttpCode(200)
  @ApiOperation({ summary: "Ignorar de una vez los códigos que siguen sin persona" })
  ignorarSinVincular(
    @Param("id", ParseUUIDPipe) id: string,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() info: ClientInfoData,
  ) {
    return this.service.ignorarSinVincular(id, usuario, info.ip);
  }

  @Patch(":id/marcas")
  @ApiOperation({ summary: "Corregir las marcas de un día en la vista previa" })
  corregirMarcas(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: CorregirMarcasDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() info: ClientInfoData,
  ) {
    return this.service.corregirMarcas(id, dto, usuario, info.ip);
  }

  @Post(":id/confirmar")
  @HttpCode(200)
  @ApiOperation({
    summary: "Confirmar la importación (pide confirmar el reemplazo si el mes ya tenía una)",
  })
  confirmar(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: ConfirmarImportacionDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() info: ClientInfoData,
  ) {
    return this.service.confirmar(id, dto, usuario, info.ip);
  }

  @Post(":id/cerrar")
  @HttpCode(200)
  @ApiOperation({ summary: "Cerrar la asistencia del mes: ya no se puede importar ni editar" })
  cerrar(
    @Param("id", ParseUUIDPipe) id: string,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() info: ClientInfoData,
  ) {
    return this.service.cerrar(id, usuario, info.ip);
  }

  @Delete(":id")
  @HttpCode(204)
  @ApiOperation({ summary: "Descartar un borrador" })
  async descartar(
    @Param("id", ParseUUIDPipe) id: string,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() info: ClientInfoData,
  ): Promise<void> {
    await this.service.descartar(id, usuario, info.ip);
  }
}
