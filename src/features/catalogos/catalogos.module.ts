import { Module } from "@nestjs/common";
import { AuditService } from "../../common/services/audit.service";
import { RolMenusService } from "../../common/services/rol-menus.service";
import { CatalogosController } from "./catalogos.controller";
import { CatalogosService } from "./catalogos.service";
import { CatalogosRepository } from "./repositories";
import { TablasSistemaController } from "./tablas-sistema.controller";
import { TablasSistemaService } from "./tablas-sistema.service";

/** Los módulos que guardan un valor de estas tablas lo importan para validarlo. */
@Module({
  controllers: [CatalogosController, TablasSistemaController],
  providers: [
    CatalogosRepository,
    CatalogosService,
    TablasSistemaService,
    RolMenusService,
    AuditService,
  ],
  exports: [CatalogosService],
})
export class CatalogosModule {}
