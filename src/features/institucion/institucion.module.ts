import { Module } from "@nestjs/common";
import { AuditService } from "../../common/services/audit.service";
import { InstitucionController } from "./institucion.controller";
import { InstitucionRepository } from "./repositories/institucion.repository";
import { InstitucionService } from "./institucion.service";

import { AvisosPortalController } from "./avisos-portal.controller";
import { AvisosPortalService } from "./avisos-portal.service";
import { AvisosPortalRepository } from "./repositories/avisos-portal.repository";

@Module({
  controllers: [InstitucionController, AvisosPortalController],
  providers: [
    InstitucionService,
    InstitucionRepository,
    AuditService,
    AvisosPortalService,
    AvisosPortalRepository,
  ],
  exports: [InstitucionService, InstitucionRepository],
})
export class InstitucionModule {}
