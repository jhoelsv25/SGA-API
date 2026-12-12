"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "FeaturesModule", {
    enumerable: true,
    get: function() {
        return FeaturesModule;
    }
});
const _common = require("@nestjs/common");
const _anioescolar = require("./anio-escolar");
const _apoderados = require("./apoderados");
const _audit = require("./audit");
const _auth = require("./auth");
const _calendario = require("./calendario");
const _cargaacademica = require("./carga-academica");
const _cargos = require("./cargos");
const _catalogos = require("./catalogos");
const _cierrebimestremodule = require("./cierre-bimestre/cierre-bimestre.module");
const _pendientesproyecto = require("./pendientes-proyecto");
const _credenciales = require("./credenciales");
const _cursos = require("./cursos");
const _docentes = require("./docentes");
const _biometrico = require("./biometrico");
const _equipos = require("./equipos");
const _equiposacceso = require("./equipos-acceso");
const _estudiantes = require("./estudiantes");
const _exportacion = require("./exportacion");
const _grados = require("./grados");
const _horarios = require("./horarios");
const _horariosobservaciones = require("./horarios-observaciones");
const _importacion = require("./importacion");
const _institucion = require("./institucion");
const _matriculas = require("./matriculas");
const _menus = require("./menus");
const _notificaciones = require("./notificaciones");
const _comunicados = require("./comunicados");
const _conducta = require("./conducta");
const _personas = require("./personas");
const _planestudios = require("./plan-estudios");
const _roles = require("./roles");
const _secciones = require("./secciones");
const _turnos = require("./turnos");
const _users = require("./users");
const _variablessistema = require("./variables-sistema");
const _marcaciones = require("./marcaciones");
const _importacionasistenciamodule = require("./importacion-asistencia/importacion-asistencia.module");
const _miperfilmodule = require("./mi-perfil/mi-perfil.module");
const _asistenciaclase = require("./asistencia-clase");
const _sesionesclase = require("./sesiones-clase");
const _ausenciasdocente = require("./ausencias-docente");
const _aulavirtual = require("./aula-virtual");
const _libretas = require("./libretas");
const _consolidadodocente = require("./consolidado-docente");
const _indicadores = require("./indicadores");
const _dashboard = require("./dashboard");
const _observacionesaula = require("./observaciones-aula");
const _planificacionsesiones = require("./planificacion-sesiones");
const _solicitudesacceso = require("./solicitudes-acceso");
const _asistenciaugelmodule = require("./asistencia-ugel/asistencia-ugel.module");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
let FeaturesModule = class FeaturesModule {
};
FeaturesModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _auth.AuthModule,
            _roles.RolesModule,
            _users.UsersModule,
            _menus.MenusModule,
            _audit.AuditModule,
            _institucion.InstitucionModule,
            _turnos.TurnosModule,
            _biometrico.BiometricoModule,
            _equipos.EquiposModule,
            _equiposacceso.EquiposAccesoModule,
            _variablessistema.VariablesSistemaModule,
            _anioescolar.AnioEscolarModule,
            _cierrebimestremodule.CierreBimestreModule,
            _calendario.CalendarioModule,
            _grados.GradosModule,
            _secciones.SeccionesModule,
            _cargaacademica.CargaAcademicaModule,
            _horarios.HorariosModule,
            _horariosobservaciones.HorariosObservacionesModule,
            _matriculas.MatriculasModule,
            _cursos.CursosModule,
            _planestudios.PlanEstudiosModule,
            _cargos.CargosModule,
            _catalogos.CatalogosModule,
            _pendientesproyecto.PendientesProyectoModule,
            _personas.PersonasModule,
            _docentes.DocentesModule,
            _estudiantes.EstudiantesModule,
            _apoderados.ApoderadosModule,
            _credenciales.CredencialesModule,
            _importacion.ImportacionModule,
            _exportacion.ExportacionModule,
            _notificaciones.NotificacionesModule,
            _comunicados.ComunicadosModule,
            _marcaciones.MarcacionesModule,
            _importacionasistenciamodule.ImportacionAsistenciaModule,
            _miperfilmodule.MiPerfilModule,
            _asistenciaugelmodule.AsistenciaUgelModule,
            _asistenciaclase.AsistenciaClaseModule,
            _sesionesclase.SesionesClaseModule,
            _ausenciasdocente.AusenciasDocenteModule,
            _aulavirtual.AulaVirtualModule,
            _conducta.ConductaModule,
            _libretas.LibretasModule,
            _consolidadodocente.ConsolidadoDocenteModule,
            _observacionesaula.ObservacionesAulaModule,
            _planificacionsesiones.PlanificacionSesionesModule,
            _indicadores.IndicadoresModule,
            _dashboard.DashboardModule,
            _solicitudesacceso.SolicitudesAccesoModule
        ],
        exports: [
            _auth.AuthModule,
            _roles.RolesModule,
            _users.UsersModule,
            _menus.MenusModule,
            _audit.AuditModule,
            _institucion.InstitucionModule,
            _turnos.TurnosModule,
            _biometrico.BiometricoModule,
            _equipos.EquiposModule,
            _equiposacceso.EquiposAccesoModule,
            _variablessistema.VariablesSistemaModule,
            _anioescolar.AnioEscolarModule,
            _cierrebimestremodule.CierreBimestreModule,
            _calendario.CalendarioModule,
            _grados.GradosModule,
            _secciones.SeccionesModule,
            _cargaacademica.CargaAcademicaModule,
            _horarios.HorariosModule,
            _horariosobservaciones.HorariosObservacionesModule,
            _matriculas.MatriculasModule,
            _cursos.CursosModule,
            _planestudios.PlanEstudiosModule,
            _cargos.CargosModule,
            _catalogos.CatalogosModule,
            _pendientesproyecto.PendientesProyectoModule,
            _personas.PersonasModule,
            _docentes.DocentesModule,
            _estudiantes.EstudiantesModule,
            _apoderados.ApoderadosModule,
            _credenciales.CredencialesModule,
            _importacion.ImportacionModule,
            _notificaciones.NotificacionesModule,
            _comunicados.ComunicadosModule,
            _marcaciones.MarcacionesModule,
            _importacionasistenciamodule.ImportacionAsistenciaModule,
            _miperfilmodule.MiPerfilModule,
            _asistenciaugelmodule.AsistenciaUgelModule,
            _asistenciaclase.AsistenciaClaseModule,
            _sesionesclase.SesionesClaseModule,
            _ausenciasdocente.AusenciasDocenteModule,
            _aulavirtual.AulaVirtualModule,
            _conducta.ConductaModule,
            _libretas.LibretasModule,
            _consolidadodocente.ConsolidadoDocenteModule,
            _indicadores.IndicadoresModule,
            _dashboard.DashboardModule,
            _solicitudesacceso.SolicitudesAccesoModule
        ]
    })
], FeaturesModule);

//# sourceMappingURL=features.module.js.map