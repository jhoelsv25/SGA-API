import { Module } from "@nestjs/common";
import { AnioEscolarModule } from "./anio-escolar";
import { ApoderadosModule } from "./apoderados";
import { AuditModule } from "./audit";
import { AuthModule } from "./auth";
import { CalendarioModule } from "./calendario";
import { CargaAcademicaModule } from "./carga-academica";
import { CargosModule } from "./cargos";
import { CatalogosModule } from "./catalogos";
import { CierreBimestreModule } from "./cierre-bimestre/cierre-bimestre.module";
import { PendientesProyectoModule } from "./pendientes-proyecto";
import { CredencialesModule } from "./credenciales";
import { CursosModule } from "./cursos";
import { DocentesModule } from "./docentes";
import { BiometricoModule } from "./biometrico";
import { EquiposModule } from "./equipos";
import { EquiposAccesoModule } from "./equipos-acceso";
import { EstudiantesModule } from "./estudiantes";
import { ExportacionModule } from "./exportacion";
import { GradosModule } from "./grados";
import { HorariosModule } from "./horarios";
import { HorariosObservacionesModule } from "./horarios-observaciones";
import { ImportacionModule } from "./importacion";
import { InstitucionModule } from "./institucion";
import { MatriculasModule } from "./matriculas";
import { MenusModule } from "./menus";
import { NotificacionesModule } from "./notificaciones";
import { ComunicadosModule } from "./comunicados";
import { ConductaModule } from "./conducta";
import { PersonasModule } from "./personas";

import { PlanEstudiosModule } from "./plan-estudios";
import { RolesModule } from "./roles";
import { SeccionesModule } from "./secciones";
import { TurnosModule } from "./turnos";
import { UsersModule } from "./users";
import { VariablesSistemaModule } from "./variables-sistema";
import { MarcacionesModule } from "./marcaciones";
import { ImportacionAsistenciaModule } from "./importacion-asistencia/importacion-asistencia.module";
import { MiPerfilModule } from "./mi-perfil/mi-perfil.module";
import { FeriadosModule } from "./feriados/feriados.module";
import { AsistenciaClaseModule } from "./asistencia-clase";
import { SesionesClaseModule } from "./sesiones-clase";
import { AusenciasDocenteModule } from "./ausencias-docente";
import { AulaVirtualModule } from "./aula-virtual";
import { LibretasModule } from "./libretas";
import { ConsolidadoDocenteModule } from "./consolidado-docente";
import { IndicadoresModule } from "./indicadores";
import { DashboardModule } from "./dashboard";
import { ObservacionesAulaModule } from "./observaciones-aula";
import { PlanificacionSesionesModule } from "./planificacion-sesiones";
import { SolicitudesAccesoModule } from "./solicitudes-acceso";

import { AsistenciaUgelModule } from "./asistencia-ugel/asistencia-ugel.module";

@Module({
  imports: [
    AuthModule,
    RolesModule,
    UsersModule,
    MenusModule,
    AuditModule,
    InstitucionModule,
    TurnosModule,
    BiometricoModule,
    EquiposModule,
    EquiposAccesoModule,
    VariablesSistemaModule,
    AnioEscolarModule,
    CierreBimestreModule,
    CalendarioModule,
    GradosModule,
    SeccionesModule,
    CargaAcademicaModule,
    HorariosModule,
    HorariosObservacionesModule,
    MatriculasModule,
    CursosModule,
    PlanEstudiosModule,
    CargosModule,
    CatalogosModule,
    PendientesProyectoModule,
    PersonasModule,
    DocentesModule,
    EstudiantesModule,
    ApoderadosModule,
    CredencialesModule,
    ImportacionModule,
    ExportacionModule,
    NotificacionesModule,
    ComunicadosModule,
    MarcacionesModule,
    ImportacionAsistenciaModule,
    MiPerfilModule,
    FeriadosModule,
    AsistenciaUgelModule,
    AsistenciaClaseModule,
    SesionesClaseModule,
    AusenciasDocenteModule,
    AulaVirtualModule,
    ConductaModule,
    LibretasModule,
    ConsolidadoDocenteModule,
    ObservacionesAulaModule,
    PlanificacionSesionesModule,
    IndicadoresModule,
    DashboardModule,
    SolicitudesAccesoModule,
  ],
  exports: [
    AuthModule,
    RolesModule,
    UsersModule,
    MenusModule,
    AuditModule,
    InstitucionModule,
    TurnosModule,
    BiometricoModule,
    EquiposModule,
    EquiposAccesoModule,
    VariablesSistemaModule,
    AnioEscolarModule,
    CierreBimestreModule,
    CalendarioModule,
    GradosModule,
    SeccionesModule,
    CargaAcademicaModule,
    HorariosModule,
    HorariosObservacionesModule,
    MatriculasModule,
    CursosModule,
    PlanEstudiosModule,
    CargosModule,
    CatalogosModule,
    PendientesProyectoModule,
    PersonasModule,
    DocentesModule,
    EstudiantesModule,
    ApoderadosModule,
    CredencialesModule,
    ImportacionModule,
    NotificacionesModule,
    ComunicadosModule,
    MarcacionesModule,
    ImportacionAsistenciaModule,
    MiPerfilModule,
    FeriadosModule,
    AsistenciaUgelModule,
    AsistenciaClaseModule,
    SesionesClaseModule,
    AusenciasDocenteModule,
    AulaVirtualModule,
    ConductaModule,
    LibretasModule,
    ConsolidadoDocenteModule,
    IndicadoresModule,
    DashboardModule,
    SolicitudesAccesoModule,
  ],
})
export class FeaturesModule {}
