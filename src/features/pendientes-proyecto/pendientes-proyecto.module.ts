import { Module } from "@nestjs/common";
import { AuditService } from "@/common/services/audit.service";
import { PendientesProyectoController } from "./pendientes-proyecto.controller";
import { PendientesProyectoService } from "./pendientes-proyecto.service";
import { PendientesProyectoRepository } from "./repositories";

@Module({
  controllers: [PendientesProyectoController],
  providers: [PendientesProyectoService, PendientesProyectoRepository, AuditService],
})
export class PendientesProyectoModule {}
