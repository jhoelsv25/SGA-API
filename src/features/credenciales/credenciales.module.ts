import { Module } from "@nestjs/common";
import { AuditService } from "../../common/services/audit.service";
import { PersonasModule } from "../personas/personas.module";
import { VariablesSistemaModule } from "../variables-sistema/variables-sistema.module";
import { AccesosController } from "./accesos.controller";
import { AccesosService } from "./accesos.service";
import { ClavesMarcadoController } from "./claves-marcado.controller";
import { ClavesMarcadoService } from "./claves-marcado.service";
import { CredencialesController } from "./credenciales.controller";
import { CredencialesService } from "./credenciales.service";
import { AccesosRepository, ClavesMarcadoRepository, CredencialesRepository } from "./repositories";

@Module({
  imports: [PersonasModule, VariablesSistemaModule],
  controllers: [CredencialesController, AccesosController, ClavesMarcadoController],
  providers: [
    CredencialesService,
    CredencialesRepository,
    AccesosService,
    AccesosRepository,
    ClavesMarcadoService,
    ClavesMarcadoRepository,
    AuditService,
  ],
  exports: [CredencialesService, CredencialesRepository, AccesosService],
})
export class CredencialesModule {}
