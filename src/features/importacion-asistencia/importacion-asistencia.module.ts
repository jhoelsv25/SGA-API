import { Module } from "@nestjs/common";
import { AuditService } from "../../common/services/audit.service";
import { BiometricoModule } from "../biometrico/biometrico.module";
import { CredencialesModule } from "../credenciales/credenciales.module";
import { CalendarioModule } from "../calendario/calendario.module";
import { MarcacionesModule } from "../marcaciones/marcaciones.module";
import { VariablesSistemaModule } from "../variables-sistema/variables-sistema.module";
import { ImportacionAsistenciaController } from "./controllers/importacion-asistencia.controller";
import { ImportacionAsistenciaRepository } from "./repositories/importacion-asistencia.repository";
import { ImportacionAsistenciaService } from "./services/importacion-asistencia.service";

@Module({
  imports: [
    CredencialesModule,
    MarcacionesModule,
    BiometricoModule,
    CalendarioModule,
    VariablesSistemaModule,
  ],
  controllers: [ImportacionAsistenciaController],
  providers: [ImportacionAsistenciaService, ImportacionAsistenciaRepository, AuditService],
})
export class ImportacionAsistenciaModule {}
