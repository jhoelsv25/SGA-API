import { Controller, Get, Param } from "@nestjs/common";
import { ApiBearerAuth, ApiOperation, ApiTags } from "@nestjs/swagger";
import { CatalogosService } from "./catalogos.service";

/** Valores para los formularios: los lee cualquier usuario con sesión. */
@ApiTags("Tablas del sistema")
@ApiBearerAuth()
@Controller("catalogos")
export class CatalogosController {
  constructor(private readonly service: CatalogosService) {}

  @Get(":clave")
  @ApiOperation({ summary: "Valores de una tabla del sistema, con su disponibilidad" })
  valores(@Param("clave") clave: string) {
    return this.service.valores(clave);
  }
}
