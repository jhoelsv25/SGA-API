import { CatalogosModule } from "../catalogos/catalogos.module";
import { Module } from "@nestjs/common";
import { AuditService } from "@/common/services/audit.service";
import { NotificacionesModule } from "@/features/notificaciones/notificaciones.module";
import { ConductaRepository } from "./repositories/conducta.repository";
import { ConductaService } from "./services/conducta.service";
import { ConductaController } from "./controllers/conducta.controller";
import { CierreBimestreModule } from "../cierre-bimestre/cierre-bimestre.module";

@Module({
  imports: [CatalogosModule, CierreBimestreModule, NotificacionesModule],
  controllers: [ConductaController],
  providers: [ConductaRepository, ConductaService, AuditService],
  exports: [ConductaService, ConductaRepository],
})
export class ConductaModule {}
