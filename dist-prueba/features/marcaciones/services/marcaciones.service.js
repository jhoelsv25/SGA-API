"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MarcacionesService", {
    enumerable: true,
    get: function() {
        return MarcacionesService;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../../common/services/audit.service");
const _aniosservice = require("../../anio-escolar/anios.service");
const _calendarioservice = require("../../calendario/calendario.service");
const _equiposservice = require("../../equipos/equipos.service");
const _notificacionesservice = require("../../notificaciones/notificaciones.service");
const _turnosrepository = require("../../turnos/repositories/turnos.repository");
const _variablessistemaservice = require("../../variables-sistema/variables-sistema.service");
const _repositories = require("../repositories");
const _marcarenkiosko = /*#__PURE__*/ _interop_require_wildcard(require("./marcaciones/marcar-en-kiosko"));
const _paneldehoy = /*#__PURE__*/ _interop_require_wildcard(require("./marcaciones/panel-de-hoy"));
function _getRequireWildcardCache(nodeInterop) {
    if (typeof WeakMap !== "function") return null;
    var cacheBabelInterop = new WeakMap();
    var cacheNodeInterop = new WeakMap();
    return (_getRequireWildcardCache = function(nodeInterop) {
        return nodeInterop ? cacheNodeInterop : cacheBabelInterop;
    })(nodeInterop);
}
function _interop_require_wildcard(obj, nodeInterop) {
    if (!nodeInterop && obj && obj.__esModule) return obj;
    if (obj === null || typeof obj !== "object" && typeof obj !== "function") return {
        default: obj
    };
    var cache = _getRequireWildcardCache(nodeInterop);
    if (cache && cache.has(obj)) return cache.get(obj);
    var newObj = {
        __proto__: null
    };
    var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for(var key in obj){
        if (key !== "default" && Object.prototype.hasOwnProperty.call(obj, key)) {
            var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;
            if (desc && (desc.get || desc.set)) Object.defineProperty(newObj, key, desc);
            else newObj[key] = obj[key];
        }
    }
    newObj.default = obj;
    if (cache) cache.set(obj, newObj);
    return newObj;
}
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
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}
function _ts_param(paramIndex, decorator) {
    return function(target, key) {
        decorator(target, key, paramIndex);
    };
}
let MarcacionesService = class MarcacionesService {
    dependencias() {
        return {
            repository: this.repository,
            equiposService: this.equiposService,
            turnosRepository: this.turnosRepository,
            calendarioService: this.calendarioService,
            aniosService: this.aniosService,
            auditService: this.auditService,
            variablesService: this.variablesService,
            notificacionesService: this.notificacionesService
        };
    }
    llamadas() {
        return {
            autenticarCredencial: (codigo, pin)=>this.autenticarCredencial(codigo, pin),
            exigirMatriculaSiEstudiante: (persona)=>this.exigirMatriculaSiEstudiante(persona),
            turnoDePersona: (personaId, tipoPersona, fecha)=>this.turnoDePersona(personaId, tipoPersona, fecha),
            exigirTurno: (turno)=>this.exigirTurno(turno),
            esDiaDeAsistencia: (fecha, turno, tipoPersona)=>this.esDiaDeAsistencia(fecha, turno, tipoPersona),
            esDiaConClases: (fecha, turno)=>this.esDiaConClases(fecha, turno),
            segundosDobleLectura: ()=>this.segundosDobleLectura(),
            minutosEntreVias: ()=>this.minutosEntreVias(),
            exigirOrdenDelDia: (tipo, fechaHora, previas)=>this.exigirOrdenDelDia(tipo, fechaHora, previas),
            guardarMarca: (repositorio, nueva, reemplazada)=>this.guardarMarca(repositorio, nueva, reemplazada),
            auditarReemplazo: (cambio, autor)=>this.auditarReemplazo(cambio, autor),
            reetiquetarEntradaComoSalida: (repositorio, entrada, turno, diaConClases)=>this.reetiquetarEntradaComoSalida(repositorio, entrada, turno, diaConClases),
            auditarReetiquetado: (cambio, autor)=>this.auditarReetiquetado(cambio, autor),
            dejarRastroDeIgnorada: (personaId, fechaHora, origen, decision)=>this.dejarRastroDeIgnorada(personaId, fechaHora, origen, decision),
            respuestaIgnorada: (persona, previas, decision)=>this.respuestaIgnorada(persona, previas, decision),
            respuestaYaMarco: (persona, previas)=>this.respuestaYaMarco(persona, previas),
            mensajeDeResultado: (nombre, tipo, hora, resultado, minutos)=>this.mensajeDeResultado(nombre, tipo, hora, resultado, minutos),
            despacharAlertaTardanza: (persona, minutosTardanza, horaMarcada)=>this.despacharAlertaTardanza(persona, minutosTardanza, horaMarcada)
        };
    }
    /** Marcación en un kiosko autorizado: código/QR + PIN. Usa siempre la hora del servidor. */ async marcarEnKiosko(tokenEquipo, dto) {
        return _marcarenkiosko.marcarEnKiosko(this.dependencias(), this.llamadas(), tokenEquipo, dto);
    }
    /**
   * RF-022: registra una marcación leída de un reloj biométrico. Usa la hora del reloj (la que
   * llega en `fechaHora`, hora de Lima) y las mismas reglas de RF-010: la primera del día es
   * entrada y la siguiente, salida, que queda fija; el botón del reloj no cuenta. Si el docente pone el dedo otra
   * vez dentro de `minutosAntirrebote`, se ignora para no convertir un rebote en salida.
   */ async registrarDesdeReloj(persona, equipoId, fechaHora, minutosAntirrebote) {
        return _marcarenkiosko.registrarDesdeReloj(this.dependencias(), this.llamadas(), persona, equipoId, fechaHora, minutosAntirrebote);
    }
    /**
   * Valida código (o DNI) + PIN y que la credencial y la persona estén activas.
   * También lo usa el Kiosko de Sesiones (RF-011).
   */ async autenticarCredencial(codigo, pin) {
        return _marcarenkiosko.autenticarCredencial(this.dependencias(), codigo, pin);
    }
    async identificarCodigoEnKiosko(llaveEquipo, codigo) {
        return _marcarenkiosko.identificarCodigoEnKiosko(this.dependencias(), llaveEquipo, codigo);
    }
    /** Marcación a mano (equipo con falla u olvido del carné): hora real y observación obligatoria. */ async registrarManual(dto, actorId, ip) {
        return _marcarenkiosko.registrarManual(this.dependencias(), this.llamadas(), dto, actorId, ip);
    }
    /** Justifica una tardanza o salida anticipada; conserva el resultado. */ async justificar(id, dto, actorId, ip) {
        return _marcarenkiosko.justificar(this.dependencias(), id, dto, actorId, ip);
    }
    async panelDeHoy() {
        return _paneldehoy.panelDeHoy(this.dependencias(), this.llamadas());
    }
    async reporte(query) {
        return _paneldehoy.reporte(this.dependencias(), query);
    }
    async exigirMatriculaSiEstudiante(persona) {
        return _paneldehoy.exigirMatriculaSiEstudiante(this.dependencias(), persona);
    }
    /** La entrada va antes que la salida, también cuando se registran a mano. */ exigirOrdenDelDia(tipo, fechaHora, previas) {
        return _paneldehoy.exigirOrdenDelDia(tipo, fechaHora, previas);
    }
    /** Guarda la marca como nueva o en el lugar de la que reemplaza. Devuelve también lo que había, para auditarlo. */ async guardarMarca(repositorio, nueva, reemplazada) {
        return _paneldehoy.guardarMarca(repositorio, nueva, reemplazada);
    }
    async auditarReemplazo(cambio, autor) {
        return _paneldehoy.auditarReemplazo(this.dependencias(), cambio, autor);
    }
    /**
   * Turno con el que se evalúa a una persona en una fecha. Para el docente con clases ese día, la entrada y la salida
   * esperadas salen de su horario; en los demás casos vale el turno general de su tipo.
   */ async turnoDePersona(personaId, tipoPersona, fecha) {
        return _paneldehoy.turnoDePersona(this.dependencias(), personaId, tipoPersona, fecha);
    }
    exigirTurno(turno) {
        return _paneldehoy.exigirTurno(turno);
    }
    /** Estudiantes: día con clases. Personal: día en que trabaja, aunque no haya clases. */ async esDiaDeAsistencia(fecha, turno, tipoPersona) {
        return _paneldehoy.esDiaDeAsistencia(this.dependencias(), this.llamadas(), fecha, turno, tipoPersona);
    }
    async esDiaConClases(fecha, turno) {
        return _paneldehoy.esDiaConClases(this.dependencias(), fecha, turno);
    }
    async segundosDobleLectura() {
        return _paneldehoy.segundosDobleLectura(this.dependencias());
    }
    /** Minutos en los que una marca de otra vía se toma como la misma asistencia (variable del sistema). */ async minutosEntreVias() {
        return _paneldehoy.minutosEntreVias(this.dependencias());
    }
    /**
   * Llegó una marca anterior a la entrada ya guardada (p. ej. un lote atrasado del reloj): la anterior pasa a ser
   * la entrada y la guardada se convierte en salida, con su resultado recalculado. La justificación era de la
   * entrada, así que no pasa a la salida. Devuelve el cambio para auditarlo.
   */ async reetiquetarEntradaComoSalida(repositorio, entrada, turno, diaConClases) {
        return _paneldehoy.reetiquetarEntradaComoSalida(repositorio, entrada, turno, diaConClases);
    }
    /** Se audita después de confirmar la transacción: la bitácora usa otra conexión. */ async auditarReetiquetado(cambio, autor) {
        return _paneldehoy.auditarReetiquetado(this.dependencias(), cambio, autor);
    }
    /** Una marca descartada por coincidir con otra vía no se guarda como asistencia, pero queda a la vista. */ async dejarRastroDeIgnorada(personaId, fechaHora, origen, decision) {
        return _paneldehoy.dejarRastroDeIgnorada(this.dependencias(), personaId, fechaHora, origen, decision);
    }
    respuestaIgnorada(persona, previas, decision) {
        return _paneldehoy.respuestaIgnorada(this.llamadas(), persona, previas, decision);
    }
    respuestaYaMarco(persona, previas) {
        return _paneldehoy.respuestaYaMarco(persona, previas);
    }
    mensajeDeResultado(nombre, tipo, hora, resultado, minutos) {
        return _paneldehoy.mensajeDeResultado(nombre, tipo, hora, resultado, minutos);
    }
    async despacharAlertaTardanza(persona, minutosTardanza, horaMarcada) {
        return _paneldehoy.despacharAlertaTardanza(this.dependencias(), persona, minutosTardanza, horaMarcada);
    }
    constructor(repository, equiposService, turnosRepository, calendarioService, aniosService, auditService, variablesService, notificacionesService){
        this.repository = repository;
        this.equiposService = equiposService;
        this.turnosRepository = turnosRepository;
        this.calendarioService = calendarioService;
        this.aniosService = aniosService;
        this.auditService = auditService;
        this.variablesService = variablesService;
        this.notificacionesService = notificacionesService;
    }
};
MarcacionesService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(7, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.MarcacionesRepository === "undefined" ? Object : _repositories.MarcacionesRepository,
        typeof _equiposservice.EquiposService === "undefined" ? Object : _equiposservice.EquiposService,
        typeof _turnosrepository.TurnosRepository === "undefined" ? Object : _turnosrepository.TurnosRepository,
        typeof _calendarioservice.CalendarioService === "undefined" ? Object : _calendarioservice.CalendarioService,
        typeof _aniosservice.AniosAcademicosService === "undefined" ? Object : _aniosservice.AniosAcademicosService,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _variablessistemaservice.VariablesSistemaService === "undefined" ? Object : _variablessistemaservice.VariablesSistemaService,
        typeof _notificacionesservice.NotificacionesService === "undefined" ? Object : _notificacionesservice.NotificacionesService
    ])
], MarcacionesService);

//# sourceMappingURL=marcaciones.service.js.map