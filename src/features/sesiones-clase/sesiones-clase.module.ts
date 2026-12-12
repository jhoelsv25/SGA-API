import { RolMenusService } from "../../common/services/rol-menus.service";
import { CatalogosModule } from "../catalogos/catalogos.module";
import { BullModule } from "@nestjs/bullmq";
import { Module } from "@nestjs/common";
import { AuditService } from "../../common/services/audit.service";
import { QUEUES } from "../../core/queues/queues.constants";
import { QueuesModule } from "../../core/queues/queues.module";
import { AnioEscolarModule } from "../anio-escolar/anio-escolar.module";
import { AulaVirtualModule } from "../aula-virtual/aula-virtual.module";
import { CalendarioModule } from "../calendario/calendario.module";
import { ConsolidadoDocenteModule } from "../consolidado-docente/consolidado-docente.module";
import { EquiposModule } from "../equipos/equipos.module";
import { MarcacionesModule } from "../marcaciones/marcaciones.module";
import { NotificacionesModule } from "../notificaciones/notificaciones.module";
import { PlanificacionSesionesModule } from "../planificacion-sesiones/planificacion-sesiones.module";
import { VariablesSistemaModule } from "../variables-sistema/variables-sistema.module";
import { SesionesClaseProcessor } from "./processors";
import {
  SesionesClaseRepository,
  SesionesComentariosRepository,
  SesionesFirmasRepository,
  SesionesJustificacionesRepository,
  SesionesLecturaRepository,
} from "./repositories";
import {
  SesionesCicloService,
  SesionesComentariosService,
  SesionesContextoHelper,
  SesionesFirmasService,
  SesionesIaService,
  SesionesJustificacionesService,
  SesionesPanelService,
} from "./services";
import { SesionesClaseController } from "./sesiones-clase.controller";
import { SesionesClaseService } from "./sesiones-clase.service";

@Module({
  imports: [
    CatalogosModule,
    QueuesModule,
    BullModule.registerQueue({ name: QUEUES.SESIONES_CLASE }),
    EquiposModule,
    MarcacionesModule,
    AnioEscolarModule,
    AulaVirtualModule,
    CalendarioModule,
    ConsolidadoDocenteModule,
    NotificacionesModule,
    PlanificacionSesionesModule,
    VariablesSistemaModule,
  ],
  controllers: [SesionesClaseController],
  providers: [
    RolMenusService,
    SesionesLecturaRepository,
    SesionesFirmasRepository,
    SesionesJustificacionesRepository,
    SesionesClaseRepository,
    SesionesComentariosRepository,
    SesionesComentariosService,
    SesionesContextoHelper,
    SesionesCicloService,
    SesionesIaService,
    SesionesFirmasService,
    SesionesPanelService,
    SesionesJustificacionesService,
    SesionesClaseService,
    SesionesClaseProcessor,
    AuditService,
  ],
  exports: [SesionesClaseService],
})
export class SesionesClaseModule {}
