"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AniosAcademicosService", {
    enumerable: true,
    get: function() {
        return AniosAcademicosService;
    }
});
const _common = require("@nestjs/common");
const _bullmq = require("@nestjs/bullmq");
const _bullmq1 = require("bullmq");
const _auditservice = require("../../common/services/audit.service");
const _queuesconstants = require("../../core/queues/queues.constants");
const _notificacionesservice = require("../notificaciones/notificaciones.service");
const _aniosrepository = require("./repositories/anios.repository");
const _utils = require("./utils");
const _onmoduleinit = /*#__PURE__*/ _interop_require_wildcard(require("./services/anios/on-module-init"));
const _verificarfinbimestre = /*#__PURE__*/ _interop_require_wildcard(require("./services/anios/verificar-fin-bimestre"));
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
let AniosAcademicosService = class AniosAcademicosService {
    dependencias() {
        return {
            aniosRepository: this.aniosRepository,
            auditService: this.auditService,
            cola: this.cola,
            notificacionesService: this.notificacionesService,
            logger: this.logger
        };
    }
    llamadas() {
        return {
            cerrarReaperturasVencidas: (hoy)=>this.cerrarReaperturasVencidas(hoy),
            anioVigente: ()=>this.anioVigente(),
            requireAnio: (id)=>this.requireAnio(id),
            assertPlanificado: (anio)=>this.assertPlanificado(anio),
            assertRangoAnio: (inicio, fin)=>this.assertRangoAnio(inicio, fin),
            assertBimestres: (anio, bimestres)=>this.assertBimestres(anio, bimestres),
            resumen: (anio)=>this.resumen(anio),
            auditarEstado: (tabla, registroId, anterior, nuevo, actorId, ip)=>this.auditarEstado(tabla, registroId, anterior, nuevo, actorId, ip)
        };
    }
    async onModuleInit() {
        return _onmoduleinit.onModuleInit(this.dependencias());
    }
    async findAll() {
        return _onmoduleinit.findAll(this.dependencias(), this.llamadas());
    }
    async findEnCurso() {
        return _onmoduleinit.findEnCurso(this.llamadas());
    }
    async findById(id) {
        return _onmoduleinit.findById(this.dependencias(), id);
    }
    async create(dto, actorId, ip) {
        return _onmoduleinit.create(this.dependencias(), this.llamadas(), dto, actorId, ip);
    }
    async update(id, dto, actorId, ip) {
        return _onmoduleinit.update(this.dependencias(), this.llamadas(), id, dto, actorId, ip);
    }
    async guardarBimestres(id, bimestres, actorId, ip) {
        return _onmoduleinit.guardarBimestres(this.dependencias(), this.llamadas(), id, bimestres, actorId, ip);
    }
    async iniciar(id, actorId, ip) {
        return _onmoduleinit.iniciar(this.dependencias(), this.llamadas(), id, actorId, ip);
    }
    async cerrar(id, actorId, ip) {
        return _onmoduleinit.cerrar(this.dependencias(), this.llamadas(), id, actorId, ip);
    }
    async reabrir(id, dto, actorId, ip) {
        return _onmoduleinit.reabrir(this.dependencias(), this.llamadas(), id, dto, actorId, ip);
    }
    async iniciarBimestre(anioId, bimestreId, actorId, ip) {
        return _onmoduleinit.iniciarBimestre(this.dependencias(), this.llamadas(), anioId, bimestreId, actorId, ip);
    }
    async cerrarBimestre(anioId, bimestreId, actorId, ip) {
        return _onmoduleinit.cerrarBimestre(this.dependencias(), this.llamadas(), anioId, bimestreId, actorId, ip);
    }
    /** Lo consulta RF-011: un bimestre cerrado bloquea sesiones y ausencias de sus fechas. */ async sesionesBloqueadasEn(fecha) {
        return _onmoduleinit.sesionesBloqueadasEn(this.dependencias(), fecha);
    }
    async cerrarReaperturasVencidas(hoy = (0, _utils.hoyEnColegio)()) {
        return _onmoduleinit.cerrarReaperturasVencidas(this.dependencias(), hoy);
    }
    /**
   * Proceso de recordatorio periódico (BullMQ diario):
   * 1. Si faltan 5 o 2 días para el fin del bimestre en curso, avisa a los docentes con carga
   *    para que regularicen sesiones, notas de tareas y materiales de reforzamiento.
   * 2. Si hoy es la fecha fin del bimestre, alerta a los directivos para coordinar el cierre.
   */ async verificarYNotificarFinBimestre(hoy = (0, _utils.hoyEnColegio)()) {
        return _verificarfinbimestre.verificarYNotificarFinBimestre(this.dependencias(), this.llamadas(), hoy);
    }
    async anioVigente() {
        return _verificarfinbimestre.anioVigente(this.dependencias());
    }
    async requireAnio(id) {
        return _verificarfinbimestre.requireAnio(this.dependencias(), id);
    }
    assertPlanificado(anio) {
        return _verificarfinbimestre.assertPlanificado(anio);
    }
    assertRangoAnio(inicio, fin) {
        return _verificarfinbimestre.assertRangoAnio(inicio, fin);
    }
    assertBimestres(anio, bimestres) {
        return _verificarfinbimestre.assertBimestres(anio, bimestres);
    }
    resumen(anio) {
        return _verificarfinbimestre.resumen(anio);
    }
    async auditarEstado(tabla, registroId, anterior, nuevo, actorId, ip) {
        return _verificarfinbimestre.auditarEstado(this.dependencias(), tabla, registroId, anterior, nuevo, actorId, ip);
    }
    constructor(aniosRepository, auditService, cola, notificacionesService){
        this.aniosRepository = aniosRepository;
        this.auditService = auditService;
        this.cola = cola;
        this.notificacionesService = notificacionesService;
        this.logger = new _common.Logger(AniosAcademicosService.name);
    }
};
AniosAcademicosService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(2, (0, _common.Optional)()),
    _ts_param(2, (0, _bullmq.InjectQueue)(_queuesconstants.QUEUES.ANIO_ESCOLAR)),
    _ts_param(3, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _aniosrepository.AniosAcademicosRepository === "undefined" ? Object : _aniosrepository.AniosAcademicosRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _bullmq1.Queue === "undefined" ? Object : _bullmq1.Queue,
        typeof _notificacionesservice.NotificacionesService === "undefined" ? Object : _notificacionesservice.NotificacionesService
    ])
], AniosAcademicosService);

//# sourceMappingURL=anios.service.js.map