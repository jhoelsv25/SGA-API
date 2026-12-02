import { Module } from "@nestjs/common";
import { AuditService } from "../../common/services/audit.service";
import { EquiposAccesoModule } from "../equipos-acceso/equipos-acceso.module";
import { BiometricoController } from "./biometrico.controller";
import { BiometricoService } from "./biometrico.service";
import { BiometricoApiKeyGuard } from "./guards/biometrico-api-key.guard";
import { BiometricoRepository } from "./repositories";

@Module({
  imports: [EquiposAccesoModule],
  controllers: [BiometricoController],
  providers: [BiometricoService, BiometricoRepository, BiometricoApiKeyGuard, AuditService],
  exports: [BiometricoService, BiometricoRepository, BiometricoApiKeyGuard],
})
export class BiometricoModule {}
