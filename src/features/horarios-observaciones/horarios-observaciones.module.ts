import { Module } from "@nestjs/common";
import { AuditService } from "../../common/services/audit.service";
import { HorariosObservacionesController } from "./horarios-observaciones.controller";
import { HorariosObservacionesService } from "./horarios-observaciones.service";
import { HorariosObservacionesRepository } from "./repositories";

@Module({
  controllers: [HorariosObservacionesController],
  providers: [HorariosObservacionesRepository, HorariosObservacionesService, AuditService],
  exports: [HorariosObservacionesService, HorariosObservacionesRepository],
})
export class HorariosObservacionesModule {}
