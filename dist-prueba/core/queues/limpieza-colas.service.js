"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "LimpiezaColasService", {
    enumerable: true,
    get: function() {
        return LimpiezaColasService;
    }
});
const _promises = require("node:fs/promises");
const _nodepath = require("node:path");
const _bullmq = require("@nestjs/bullmq");
const _common = require("@nestjs/common");
const _core = require("@nestjs/core");
const _bullmq1 = require("bullmq");
const _drizzleorm = require("drizzle-orm");
const _database = require("../database");
const _schema = require("../database/schema");
const _queuesconstants = require("./queues.constants");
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
let LimpiezaColasService = class LimpiezaColasService {
    async onModuleInit() {
        if (!this.colaMantenimiento) return;
        try {
            await this.colaMantenimiento.upsertJobScheduler(_queuesconstants.JOB_LIMPIAR_COLAS, {
                pattern: _queuesconstants.CRON_LIMPIEZA_COLAS,
                tz: _queuesconstants.ZONA_HORARIA_LIMPIEZA
            }, {
                name: _queuesconstants.JOB_LIMPIAR_COLAS,
                data: {}
            });
        } catch (error) {
            this.logger.warn(`No se pudo programar la limpieza diaria de colas: ${error.message}`);
        }
    }
    /**
   * Ejecuta todas las tareas de mantenimiento diario de forma aislada.
   */ async ejecutarMantenimientoDiario() {
        const colas = await this.limpiarColas();
        const temporales = await this.limpiarTemporalesDisco();
        const sesionesEliminadas = await this.limpiarSesionesExpiradas();
        return {
            colas,
            temporales,
            sesionesEliminadas
        };
    }
    /**
   * Recorre todas las colas registradas en el contenedor de NestJS y elimina
   * jobs completados (>24h) y fallidos (>7d) que puedan haber quedado acumulados.
   */ async limpiarColas() {
        const resumen = {
            colasRevisadas: 0,
            completadosEliminados: 0,
            fallidosEliminados: 0,
            errores: 0
        };
        for (const nombreCola of Object.values(_queuesconstants.QUEUES)){
            const cola = this.obtenerCola(nombreCola);
            if (!cola) continue;
            resumen.colasRevisadas += 1;
            try {
                const completados = await cola.clean(_queuesconstants.GRACIA_LIMPIEZA_COMPLETADOS_MS, _queuesconstants.LIMITE_POR_BARRIDO_LIMPIEZA, "completed");
                const fallidos = await cola.clean(_queuesconstants.GRACIA_LIMPIEZA_FALLIDOS_MS, _queuesconstants.LIMITE_POR_BARRIDO_LIMPIEZA, "failed");
                resumen.completadosEliminados += completados.length;
                resumen.fallidosEliminados += fallidos.length;
            } catch (error) {
                resumen.errores += 1;
                this.logger.warn(`Error al limpiar la cola ${nombreCola}: ${error.message}`);
            }
        }
        this.logger.log(`Limpieza de colas Redis finalizada: ${resumen.colasRevisadas} colas revisadas, ${resumen.completadosEliminados} completados y ${resumen.fallidosEliminados} fallidos eliminados (${resumen.errores} errores).`);
        return resumen;
    }
    /**
   * Elimina archivos o subcarpetas con más de 24 horas en los directorios
   * temporales de `uploads/` (`reportes-temp` y `temp-fotos`).
   */ async limpiarTemporalesDisco(raizUploads = (0, _nodepath.join)(process.cwd(), "uploads")) {
        const resumen = {
            elementosEliminados: 0,
            errores: 0
        };
        const limiteMs = Date.now() - _queuesconstants.RETENCION_ARCHIVOS_TEMP_MS;
        for (const subcarpeta of _queuesconstants.DIRECTORIOS_TEMPORALES_UPLOADS){
            const rutaCarpeta = (0, _nodepath.join)(raizUploads, subcarpeta);
            let entradas;
            try {
                entradas = await (0, _promises.readdir)(rutaCarpeta);
            } catch (error) {
                if (error.code === "ENOENT") {
                    continue;
                }
                resumen.errores += 1;
                this.logger.warn(`No se pudo leer el directorio temporal ${subcarpeta}: ${error.message}`);
                continue;
            }
            for (const entrada of entradas){
                const rutaElemento = (0, _nodepath.join)(rutaCarpeta, entrada);
                try {
                    const info = await (0, _promises.stat)(rutaElemento);
                    if (info.mtimeMs < limiteMs) {
                        await (0, _promises.rm)(rutaElemento, {
                            recursive: true,
                            force: true
                        });
                        resumen.elementosEliminados += 1;
                    }
                } catch (error) {
                    resumen.errores += 1;
                    this.logger.warn(`No se pudo eliminar el temporal ${subcarpeta}/${entrada}: ${error.message}`);
                }
            }
        }
        this.logger.log(`Limpieza de temporales en disco finalizada: ${resumen.elementosEliminados} elementos eliminados (${resumen.errores} errores).`);
        return resumen;
    }
    /**
   * Elimina de PostgreSQL las sesiones expiradas o cerradas con más de 30 días.
   */ async limpiarSesionesExpiradas() {
        if (!this.db) return 0;
        const fechaCorte = new Date(Date.now() - _queuesconstants.RETENCION_SESIONES_EXPIRADAS_MS).toISOString();
        try {
            const eliminadas = await this.db.delete(_schema.sesiones).where((0, _drizzleorm.or)((0, _drizzleorm.lt)(_schema.sesiones.expiraEn, fechaCorte), (0, _drizzleorm.lt)(_schema.sesiones.cerradaEn, fechaCorte))).returning({
                id: _schema.sesiones.id
            });
            this.logger.log(`Limpieza de sesiones expiradas finalizada: ${eliminadas.length} registros eliminados.`);
            return eliminadas.length;
        } catch (error) {
            this.logger.warn(`Error al limpiar sesiones expiradas en PostgreSQL: ${error.message}`);
            return 0;
        }
    }
    obtenerCola(nombreCola) {
        try {
            return this.moduleRef.get((0, _bullmq.getQueueToken)(nombreCola), {
                strict: false
            });
        } catch  {
            return null;
        }
    }
    constructor(moduleRef, colaMantenimiento, db){
        this.moduleRef = moduleRef;
        this.colaMantenimiento = colaMantenimiento;
        this.db = db;
        this.logger = new _common.Logger(LimpiezaColasService.name);
    }
};
LimpiezaColasService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(1, (0, _common.Optional)()),
    _ts_param(1, (0, _bullmq.InjectQueue)(_queuesconstants.QUEUES.MANTENIMIENTO)),
    _ts_param(2, (0, _common.Optional)()),
    _ts_param(2, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _core.ModuleRef === "undefined" ? Object : _core.ModuleRef,
        typeof _bullmq1.Queue === "undefined" ? Object : _bullmq1.Queue,
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], LimpiezaColasService);

//# sourceMappingURL=limpieza-colas.service.js.map