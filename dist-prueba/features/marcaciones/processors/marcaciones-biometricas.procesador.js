"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: Object.getOwnPropertyDescriptor(all, name).get
    });
}
_export(exports, {
    get CANAL_PROCESAR_BIOMETRICO () {
        return CANAL_PROCESAR_BIOMETRICO;
    },
    get MarcacionesBiometricasProcesador () {
        return MarcacionesBiometricasProcesador;
    }
});
const _common = require("@nestjs/common");
const _config = require("@nestjs/config");
const _pg = require("pg");
const _marcacionesbiometricasservice = require("../services/marcaciones-biometricas.service");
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
const CANAL_PROCESAR_BIOMETRICO = "biometrico_procesar";
const ESPERA_RECONEXION_MS = 5_000;
const ESPERA_RECONEXION_MAXIMA_MS = 60_000;
let MarcacionesBiometricasProcesador = class MarcacionesBiometricasProcesador {
    onApplicationBootstrap() {
        if (this.config.get("BIOMETRICO_PROCESADOR_ACTIVO") === "false") return;
        if (this.config.get("NODE_ENV") === "test") return;
        void this.escuchar();
    }
    async onModuleDestroy() {
        this.cerrando = true;
        if (this.temporizadorReconexion) clearTimeout(this.temporizadorReconexion);
        await this.cliente?.end().catch(()=>undefined);
    }
    /** Conexión propia (no del pool): LISTEN necesita una sesión que quede abierta. Si se cae, se reconecta. */ async escuchar() {
        const connectionString = this.config.getOrThrow("DATABASE_URL");
        const isLocal = /@(localhost|127\.0\.0\.1)[:/]/.test(connectionString);
        const cliente = new _pg.Client({
            connectionString,
            ssl: isLocal ? false : {
                rejectUnauthorized: false
            },
            keepAlive: true,
            keepAliveInitialDelayMillis: 10_000
        });
        this.cliente = cliente;
        cliente.on("notification", (aviso)=>{
            if (aviso.channel === CANAL_PROCESAR_BIOMETRICO) void this.ejecutar();
        });
        cliente.on("error", (error)=>this.reconectar(cliente, error));
        cliente.on("end", ()=>this.reconectar(cliente));
        try {
            await cliente.connect();
            await cliente.query(`LISTEN ${CANAL_PROCESAR_BIOMETRICO}`);
            this.esperaReconexionMs = ESPERA_RECONEXION_MS;
            this.logger.log(`Esperando sincronizaciones del reloj (LISTEN ${CANAL_PROCESAR_BIOMETRICO}).`);
        } catch (error) {
            this.reconectar(cliente, error);
        }
    }
    reconectar(cliente, error) {
        if (this.cerrando || this.cliente !== cliente) return;
        this.cliente = undefined;
        cliente.removeAllListeners();
        void cliente.end().catch(()=>undefined);
        const detalle = error instanceof Error ? `: ${error.message}` : "";
        this.logger.warn(`Se perdió la escucha de sincronizaciones del reloj${detalle}. Reintento en ${this.esperaReconexionMs / 1000} s.`);
        this.temporizadorReconexion = setTimeout(()=>void this.escuchar(), this.esperaReconexionMs);
        this.temporizadorReconexion.unref();
        this.esperaReconexionMs = Math.min(this.esperaReconexionMs * 2, ESPERA_RECONEXION_MAXIMA_MS);
    }
    /**
   * Nunca se solapan dos corridas. Si llega otro aviso mientras se procesa, se hace una corrida más al terminar,
   * para no dejar sin convertir las marcas de esa última sincronización.
   */ async ejecutar() {
        if (this.enCurso) {
            this.repetir = true;
            return;
        }
        this.enCurso = true;
        try {
            do {
                this.repetir = false;
                await this.servicio.procesarPendientes();
            }while (this.repetir)
        } catch (error) {
            this.logger.error(`No se pudieron procesar las marcaciones del reloj: ${error instanceof Error ? error.message : String(error)}`);
        } finally{
            this.enCurso = false;
        }
    }
    constructor(servicio, config){
        this.servicio = servicio;
        this.config = config;
        this.logger = new _common.Logger(MarcacionesBiometricasProcesador.name);
        this.cerrando = false;
        this.esperaReconexionMs = ESPERA_RECONEXION_MS;
        this.enCurso = false;
        this.repetir = false;
    }
};
MarcacionesBiometricasProcesador = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _marcacionesbiometricasservice.MarcacionesBiometricasService === "undefined" ? Object : _marcacionesbiometricasservice.MarcacionesBiometricasService,
        typeof _config.ConfigService === "undefined" ? Object : _config.ConfigService
    ])
], MarcacionesBiometricasProcesador);

//# sourceMappingURL=marcaciones-biometricas.procesador.js.map