import { Module } from "@nestjs/common";
import { AuditService } from "../../common/services/audit.service";
import { EquiposAccesoModule } from "../equipos-acceso/equipos-acceso.module";
import { VariablesSistemaModule } from "../variables-sistema/variables-sistema.module";
import { BiometricoController } from "./biometrico.controller";
import { BiometricoService } from "./biometrico.service";
import { BiometricoApiKeyGuard } from "./guards/biometrico-api-key.guard";
import { BiometricoRepository, UsuariosBiometricoRepository } from "./repositories";
import { UsuariosRelojService } from "./usuarios-reloj.service";

@Module({
  imports: [EquiposAccesoModule, VariablesSistemaModule],
  controllers: [BiometricoController],
  providers: [
    BiometricoService,
    BiometricoRepository,
    UsuariosBiometricoRepository,
    UsuariosRelojService,
    BiometricoApiKeyGuard,
    AuditService,
  ],
  exports: [BiometricoService, BiometricoRepository, UsuariosRelojService, BiometricoApiKeyGuard],
})
export class BiometricoModule {}
