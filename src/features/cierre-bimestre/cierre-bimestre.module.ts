import { Module } from "@nestjs/common";
import { AuditService } from "../../common/services/audit.service";
import { AutorizacionesBimestreController } from "./autorizaciones.controller";
import { AutorizacionesBimestreRepository } from "./autorizaciones.repository";
import { AutorizacionesBimestreService } from "./autorizaciones.service";
import { BimestreAbiertoGuard } from "./bimestre-abierto.guard";
import { CierreBimestreService } from "./cierre-bimestre.service";

/** Lo importa todo módulo que marque rutas con `@BimestreAbierto`. */
@Module({
  controllers: [AutorizacionesBimestreController],
  providers: [
    CierreBimestreService,
    BimestreAbiertoGuard,
    AutorizacionesBimestreService,
    AutorizacionesBimestreRepository,
    AuditService,
  ],
  exports: [CierreBimestreService, BimestreAbiertoGuard],
})
export class CierreBimestreModule {}
