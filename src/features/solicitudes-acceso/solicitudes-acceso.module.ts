import { Module } from "@nestjs/common";
import { AuditService } from "../../common/services/audit.service";
import { NotificacionesModule } from "../notificaciones";
import { SolicitudesAccesoRepository } from "./repositories";
import { SolicitudesAccesoController } from "./solicitudes-acceso.controller";
import { SolicitudesAccesoService } from "./solicitudes-acceso.service";

@Module({
  imports: [NotificacionesModule],
  controllers: [SolicitudesAccesoController],
  providers: [SolicitudesAccesoRepository, SolicitudesAccesoService, AuditService],
  exports: [SolicitudesAccesoService],
})
export class SolicitudesAccesoModule {}
