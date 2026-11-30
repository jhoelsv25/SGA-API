import { Controller, Get } from "@nestjs/common";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { Public } from "./common/decorators";
import { AppService } from "./app.service";
import { ahoraEnLima, ZONA_HORARIA_LIMA } from "./common/utils/fecha-lima.util";

@ApiTags("Sistema")
@Public()
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get("tiempo")
  @ApiOperation({
    summary: "Obtener fecha, hora y marca de tiempo actual del servidor (America/Lima)",
  })
  @ApiResponse({
    status: 200,
    description: "Fecha y hora oficial del servidor con la que opera el sistema",
  })
  obtenerTiempoServidor() {
    const ahora = new Date();
    const lima = ahoraEnLima(ahora);
    return {
      iso: ahora.toISOString(),
      timestamp: ahora.getTime(),
      fecha: lima.fecha,
      hora: lima.hora,
      zonaHoraria: ZONA_HORARIA_LIMA,
    };
  }
}
