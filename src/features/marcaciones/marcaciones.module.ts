import { Module } from "@nestjs/common";
import { AuditService } from "../../common/services/audit.service";
import { AnioEscolarModule } from "../anio-escolar/anio-escolar.module";
import { CalendarioModule } from "../calendario/calendario.module";
import { EquiposAccesoModule } from "../equipos-acceso/equipos-acceso.module";
import { EquiposModule } from "../equipos/equipos.module";
import { NotificacionesModule } from "../notificaciones/notificaciones.module";
import { TurnosModule } from "../turnos/turnos.module";
import { VariablesSistemaModule } from "../variables-sistema/variables-sistema.module";
// Deshabilitado: ya no se utiliza el listener de sincronización directa del reloj biométrico.
// import { MarcacionesBiometricasProcesador } from "./processors/marcaciones-biometricas.procesador";
import { BiometricoAgenteService } from "./services/biometrico-agente.service";
import { MarcacionesBiometricasService } from "./services/marcaciones-biometricas.service";
import { ControlDiarioService } from "./control-diario.service";
import { ConciliacionService } from "./conciliacion/conciliacion.service";
import { BiometricoModule } from "../biometrico/biometrico.module";
import { ControlDiarioRepository } from "./repositories/control-diario.repository";
// Deshabilitados: endpoints del agente ZKTeco y marcas rechazadas del reloj biométrico.
// import { BiometricoAgenteController } from "./controllers/biometrico-agente.controller";
// import { MarcasRechazadasController } from "./controllers/marcas-rechazadas.controller";
import { MarcasRechazadasService } from "./services/marcas-rechazadas.service";
import { MarcacionesController } from "./controllers/marcaciones.controller";
import { MarcacionesService } from "./services/marcaciones.service";
import { MarcacionesBiometricasRepository, MarcacionesRepository } from "./repositories";
import { CierreBimestreModule } from "../cierre-bimestre/cierre-bimestre.module";

@Module({
  imports: [
    CierreBimestreModule,
    BiometricoModule,
    EquiposAccesoModule,
    EquiposModule,
    TurnosModule,
    CalendarioModule,
    AnioEscolarModule,
    NotificacionesModule,
    VariablesSistemaModule,
  ],
  controllers: [
    MarcacionesController,
    // BiometricoAgenteController,
    // MarcasRechazadasController,
  ],
  providers: [
    MarcacionesService,
    ControlDiarioService,
    ConciliacionService,
    ControlDiarioRepository,
    MarcacionesRepository,
    MarcacionesBiometricasRepository,
    MarcacionesBiometricasService,
    BiometricoAgenteService,
    MarcasRechazadasService,
    // MarcacionesBiometricasProcesador,
    AuditService,
  ],
  exports: [MarcacionesService, MarcacionesRepository, MarcacionesBiometricasRepository],
})
export class MarcacionesModule {}
