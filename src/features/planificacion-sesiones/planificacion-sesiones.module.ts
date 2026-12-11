import { CatalogosModule } from "../catalogos/catalogos.module";
import { Module } from "@nestjs/common";
import { AuditService } from "../../common/services/audit.service";
import { InstitucionModule } from "../institucion/institucion.module";
import { VariablesSistemaModule } from "../variables-sistema/variables-sistema.module";
import { NotificacionesModule } from "../notificaciones/notificaciones.module";
import { CatalogoCurricularAltasController } from "./controllers/catalogo-curricular-altas.controller";
import { CatalogoCurricularAltasService } from "./services/catalogo-curricular-altas.service";
import { CatalogoCurricularController } from "./controllers/catalogo-curricular.controller";
import { CatalogoCurricularService } from "./services/catalogo-curricular.service";
import { PlanificacionSesionesController } from "./controllers/planificacion-sesiones.controller";
import { PlanificacionIaService } from "./services/planificacion-ia.service";
import { PlanificacionSesionesService } from "./services/planificacion-sesiones.service";
import { CatalogoCurricularAltasRepository, PlanificacionSesionesRepository } from "./repositories";
import { SupervisionPlanificacionController } from "./controllers/supervision-planificacion.controller";
import { SupervisionPlanificacionService } from "./services/supervision-planificacion.service";
import { CierreBimestreModule } from "../cierre-bimestre/cierre-bimestre.module";

@Module({
  imports: [
    CatalogosModule,
    CierreBimestreModule,
    NotificacionesModule,
    InstitucionModule,
    VariablesSistemaModule,
  ],
  controllers: [
    CatalogoCurricularController,
    CatalogoCurricularAltasController,
    PlanificacionSesionesController,
    SupervisionPlanificacionController,
  ],
  providers: [
    PlanificacionSesionesRepository,
    CatalogoCurricularService,
    CatalogoCurricularAltasRepository,
    CatalogoCurricularAltasService,
    PlanificacionIaService,
    PlanificacionSesionesService,
    SupervisionPlanificacionService,
    AuditService,
  ],
  exports: [PlanificacionSesionesService],
})
export class PlanificacionSesionesModule {}
