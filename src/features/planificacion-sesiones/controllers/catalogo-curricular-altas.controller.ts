import { Body, Controller, Param, ParseUUIDPipe, Patch, Post } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiTags } from "@nestjs/swagger";
import { MENU_CATALOGO_CURRICULAR } from "../../../common/constants";
import { CurrentUser, MenuAccess } from "../../../common/decorators";
import type { AuthenticatedUser } from "../../auth/interfaces/jwt-payload.interface";
import {
  ActivoCurricularDto,
  CrearCompetenciaDto,
  NombreCapacidadDto,
  NombreCurricularDto,
} from "../dto";
import { CatalogoCurricularAltasService } from "../services/catalogo-curricular-altas.service";
import { actorDe } from "./planificacion-sesiones.controller";

/** Altas y bajas del catálogo curricular (RF-026, HU3). */
@ApiTags("Catálogo curricular")
@ApiBearerAuth()
@MenuAccess(MENU_CATALOGO_CURRICULAR)
@Controller("catalogo-curricular")
export class CatalogoCurricularAltasController {
  constructor(private readonly service: CatalogoCurricularAltasService) {}

  @Post("competencias")
  @ApiOperation({ summary: "Registrar una competencia (sin área es transversal)" })
  crearCompetencia(@Body() dto: CrearCompetenciaDto, @CurrentUser() u: AuthenticatedUser) {
    return this.service.crearCompetencia(dto, actorDe(u));
  }

  @Post("competencias/:id/capacidades")
  @ApiOperation({ summary: "Registrar una capacidad" })
  crearCapacidad(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: NombreCapacidadDto,
    @CurrentUser() u: AuthenticatedUser,
  ) {
    return this.service.crearHijo("capacidad", id, dto.nombre, actorDe(u));
  }

  @Post("enfoques")
  @ApiOperation({ summary: "Registrar un enfoque transversal" })
  crearEnfoque(@Body() dto: NombreCurricularDto, @CurrentUser() u: AuthenticatedUser) {
    return this.service.crearEnfoque(dto.nombre, actorDe(u));
  }

  @Post("enfoques/:id/valores")
  @ApiOperation({ summary: "Registrar un valor de un enfoque" })
  crearValor(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: NombreCurricularDto,
    @CurrentUser() u: AuthenticatedUser,
  ) {
    return this.service.crearHijo("valor", id, dto.nombre, actorDe(u));
  }

  @Patch("competencias/:id")
  @ApiOperation({ summary: "Dar de baja o activar una competencia" })
  competencia(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: ActivoCurricularDto,
    @CurrentUser() u: AuthenticatedUser,
  ) {
    return this.service.cambiarActivo("competencia", id, dto.activo, actorDe(u));
  }

  @Patch("capacidades/:id")
  @ApiOperation({ summary: "Dar de baja o activar una capacidad" })
  capacidad(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: ActivoCurricularDto,
    @CurrentUser() u: AuthenticatedUser,
  ) {
    return this.service.cambiarActivo("capacidad", id, dto.activo, actorDe(u));
  }

  @Patch("enfoques/:id")
  @ApiOperation({ summary: "Dar de baja o activar un enfoque" })
  enfoque(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: ActivoCurricularDto,
    @CurrentUser() u: AuthenticatedUser,
  ) {
    return this.service.cambiarActivo("enfoque", id, dto.activo, actorDe(u));
  }

  @Patch("valores-enfoque/:id")
  @ApiOperation({ summary: "Dar de baja o activar un valor" })
  valor(
    @Param("id", ParseUUIDPipe) id: string,
    @Body() dto: ActivoCurricularDto,
    @CurrentUser() u: AuthenticatedUser,
  ) {
    return this.service.cambiarActivo("valor", id, dto.activo, actorDe(u));
  }
}
