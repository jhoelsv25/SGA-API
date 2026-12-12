import { Permiso } from "../../common/permisos";
import { MenuAlternativo } from "../../common/decorators/menu-alternativo.decorator";
import { MENU_DOCENTES } from "../../common/constants/menu-rutas.constants";
import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { ClientInfo, type ClientInfoData, CurrentUser } from "../../common/decorators";
import type { AuthenticatedUser } from "../auth/interfaces/jwt-payload.interface";
import { DocentesService } from "./docentes.service";
import {
  CesarDocenteDto,
  CreateDocenteDto,
  CreateDocenteResponseDto,
  DocenteQueryDto,
  DocenteResponseDto,
  PaginatedDocentesResponseDto,
  UpdateDocenteDto,
} from "./dto";

@ApiTags("Comunidad - Docentes")
@ApiBearerAuth()
@MenuAlternativo(MENU_DOCENTES)
@Controller("docentes")
export class DocentesController {
  constructor(private readonly docentesService: DocentesService) {}

  @Get()
  @Permiso("permiso.docentes.consultar")
  @ApiOperation({
    summary: "Listar docentes con paginación por cursor y filtros",
  })
  @ApiResponse({ status: 200, type: PaginatedDocentesResponseDto })
  async findAll(@Query() query: DocenteQueryDto): Promise<PaginatedDocentesResponseDto> {
    return this.docentesService.findAll(query);
  }

  @Get("resumen")
  @Permiso("permiso.docentes.consultar")
  @ApiOperation({
    summary: "Resumen de totales de la plana docente por estado y régimen laboral",
  })
  async obtenerResumen(@Query() query: DocenteQueryDto) {
    return this.docentesService.obtenerResumen(query);
  }

  @Get(":id/detalle")
  @Permiso("permiso.docentes.consultar")
  @ApiOperation({
    summary:
      "Obtener perfil del docente por vista (resumen, sesiones, notas, observaciones, secciones, horario, historico o todo)",
  })
  @ApiResponse({ status: 404, description: "Docente no encontrado" })
  async obtenerDetalle(
    @Param("id", ParseUUIDPipe) id: string,
    @Query("vista")
    vista?:
      | "resumen"
      | "sesiones"
      | "notas"
      | "observaciones"
      | "secciones"
      | "horario"
      | "historico"
      | "todo",
  ) {
    return this.docentesService.obtenerDetalle(id, vista);
  }

  @Get(":id")
  @Permiso("permiso.docentes.consultar")
  @ApiOperation({ summary: "Obtener detalle completo de un docente por ID" })
  @ApiResponse({ status: 200, type: DocenteResponseDto })
  @ApiResponse({ status: 404, description: "Docente no encontrado" })
  async findById(@Param("id", ParseUUIDPipe) id: string): Promise<DocenteResponseDto> {
    return this.docentesService.findById(id);
  }

  @Post()
  @Permiso("permiso.docentes.administrar")
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: "Registrar docente con vinculación al padrón, cargo, cuenta y credencial de marcación",
  })
  @ApiResponse({ status: 201, type: CreateDocenteResponseDto })
  @ApiResponse({ status: 400, description: "Datos inválidos" })
  @ApiResponse({ status: 409, description: "Código duplicado o persona ya docente" })
  async create(
    @Body() dto: CreateDocenteDto,
    @CurrentUser() user: AuthenticatedUser,
    @ClientInfo() client: ClientInfoData,
  ): Promise<CreateDocenteResponseDto> {
    return this.docentesService.create(dto, user.id, client.ip);
  }

  @Patch(":id")
  @ApiOperation({
    summary:
      "Actualizar datos de la ficha docente (Administrador, Director, Subdirector o el propio docente)",
  })
  @ApiResponse({ status: 200, type: DocenteResponseDto })
  @ApiResponse({ status: 400, description: "Fechas inválidas" })
  @ApiResponse({ status: 403, description: "Sin permiso para editar esta ficha docente" })
  @ApiResponse({ status: 404, description: "Docente no encontrado" })
  async update(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: UpdateDocenteDto,
    @CurrentUser() user: AuthenticatedUser,
    @ClientInfo() client: ClientInfoData,
  ): Promise<DocenteResponseDto> {
    return this.docentesService.update(id, dto, user.id, client.ip, user);
  }

  @Post(":id/cesar")
  @Permiso("permiso.docentes.administrar")
  @ApiOperation({
    summary: "Registrar cese del docente, evaluando retiro de rol o desactivación de cuenta",
  })
  @ApiResponse({ status: 200, description: "Docente cesado correctamente" })
  @ApiResponse({ status: 400, description: "Docente ya cesado o fecha inválida" })
  @ApiResponse({ status: 404, description: "Docente no encontrado" })
  async cesar(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: CesarDocenteDto,
    @CurrentUser() user: AuthenticatedUser,
    @ClientInfo() client: ClientInfoData,
  ): Promise<{ docente: DocenteResponseDto; message: string }> {
    return this.docentesService.cesar(id, dto, user.id, client.ip);
  }

  @Post(":id/reactivar")
  @Permiso("permiso.docentes.administrar")
  @ApiOperation({
    summary: "Reactivar un docente cesado (la persona no debe tener ficha de estudiante vigente)",
  })
  @ApiResponse({ status: 200, description: "Docente reactivado" })
  @ApiResponse({ status: 400, description: "El docente no está cesado" })
  @ApiResponse({ status: 404, description: "Docente no encontrado" })
  @ApiResponse({ status: 409, description: "La persona tiene una ficha de estudiante vigente" })
  async reactivar(
    @Param("id", ParseUUIDPipe) id: string,
    @CurrentUser() user: AuthenticatedUser,
    @ClientInfo() client: ClientInfoData,
  ): Promise<{ docente: DocenteResponseDto; message: string }> {
    return this.docentesService.reactivar(id, user.id, client.ip);
  }
}
