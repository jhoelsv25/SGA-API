import { Module } from "@nestjs/common";
import { AuditService } from "../../common/services/audit.service";
import { VariablesSistemaModule } from "../variables-sistema/variables-sistema.module";
import { MiPerfilController } from "./mi-perfil.controller";
import { MiPerfilRepository } from "./mi-perfil.repository";
import { MiPerfilService } from "./mi-perfil.service";

@Module({
  imports: [VariablesSistemaModule],
  controllers: [MiPerfilController],
  providers: [MiPerfilService, MiPerfilRepository, AuditService],
})
export class MiPerfilModule {}
