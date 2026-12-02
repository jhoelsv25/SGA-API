import { Body, Controller, Get, HttpCode, Post, Query } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { ClientInfo, type ClientInfoData, CurrentUser } from "../../../common/decorators";
import { Permiso } from "../../../common/permisos";
import type { AuthenticatedUser } from "../../auth/interfaces/jwt-payload.interface";
import {
  DescartarMarcasDto,
  DescartarMarcasResponseDto,
  ListarMarcasRechazadasQueryDto,
  MarcasRechazadasPaginadasResponseDto,
  MarcasRechazadasRangoQueryDto,
  ReprocesarMarcasDto,
  ReprocesarMarcasResponseDto,
  ResumenMarcasRechazadasResponseDto,
} from "../dto";
import { MarcasRechazadasService } from "../services/marcas-rechazadas.service";

@ApiTags("Biométrico (RF-022)")
@ApiBearerAuth()
@Permiso("permiso.biometrico.marcas")
@Controller("biometrico/marcas-rechazadas")
export class MarcasRechazadasController {
  constructor(private readonly service: MarcasRechazadasService) {}

  @Get()
  @ApiOperation({ summary: "Marcas del reloj rechazadas (últimos 7 días por defecto)" })
  @ApiResponse({ status: 200, type: MarcasRechazadasPaginadasResponseDto })
  listar(@Query() query: ListarMarcasRechazadasQueryDto) {
    return this.service.listar(query);
  }

  @Get("resumen")
  @ApiOperation({
    summary: "Rechazos agrupados por motivo y por código (los más frecuentes primero)",
  })
  @ApiResponse({ status: 200, type: ResumenMarcasRechazadasResponseDto })
  resumen(@Query() query: MarcasRechazadasRangoQueryDto) {
    return this.service.resumen(query);
  }

  @Post("reprocesar")
  @HttpCode(200)
  @ApiOperation({
    summary: "Reprocesar las marcas «sin persona» de un código, después de asignarlo a una persona",
  })
  @ApiResponse({ status: 200, type: ReprocesarMarcasResponseDto })
  reprocesar(
    @Body() dto: ReprocesarMarcasDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() clientInfo: ClientInfoData,
  ) {
    return this.service.reprocesar(dto, usuario.id, clientInfo.ip);
  }

  @Post("descartar")
  @HttpCode(200)
  @ApiOperation({
    summary: "Descartar marcas rechazadas (por ejemplo, las de prueba) sin borrarlas",
  })
  @ApiResponse({ status: 200, type: DescartarMarcasResponseDto })
  descartar(
    @Body() dto: DescartarMarcasDto,
    @CurrentUser() usuario: AuthenticatedUser,
    @ClientInfo() clientInfo: ClientInfoData,
  ) {
    return this.service.descartar(dto, usuario.id, clientInfo.ip);
  }
}
