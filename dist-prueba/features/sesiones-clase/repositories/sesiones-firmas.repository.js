"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SesionesFirmasRepository", {
    enumerable: true,
    get: function() {
        return SesionesFirmasRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
const _sesionessharedhelper = require("./sesiones-shared.helper");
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
let SesionesFirmasRepository = class SesionesFirmasRepository {
    async insertarSesiones(fecha, planes) {
        if (planes.length === 0) return 0;
        const creadas = await this.db.insert(_schema.sesionesClase).values(planes.map((p)=>({
                horarioId: p.horarioId,
                docenteId: p.docenteId,
                fecha,
                horaInicioPlan: p.horaInicio,
                horaFinPlan: p.horaFin
            }))).onConflictDoNothing({
            target: [
                _schema.sesionesClase.horarioId,
                _schema.sesionesClase.fecha
            ]
        }).returning({
            id: _schema.sesionesClase.id
        });
        return creadas.length;
    }
    async cerrarDia(fecha, salidaAutomatica, observacion) {
        return this.db.transaction(async (tx)=>{
            const noCumplidas = await tx.update(_schema.sesionesClase).set({
                estado: "no_cumplida",
                // Sin firma de ingreso se pierde toda la sesión (RF-011 V8).
                minutosPerdidos: _sesionessharedhelper.duracionPlanificadaSql,
                actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
            }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.sesionesClase.estado, "pendiente"), (0, _drizzleorm.sql)`${_schema.sesionesClase.fecha} <= ${fecha}`)).returning({
                id: _schema.sesionesClase.id,
                docenteId: _schema.sesionesClase.docenteId
            });
            const parciales = await tx.update(_schema.sesionesClase).set({
                estado: "parcial",
                observaciones: observacion,
                // Sin firma de salida se pierde toda la sesión hasta que se registre la hora real.
                minutosPerdidos: _sesionessharedhelper.duracionPlanificadaSql,
                ...salidaAutomatica ? {
                    salidaAutomatica: true,
                    horaFinReal: (0, _drizzleorm.sql)`${_schema.sesionesClase.horaFinPlan}`,
                    firmadaFinEn: (0, _drizzleorm.sql)`(${_schema.sesionesClase.fecha} + ${_schema.sesionesClase.horaFinPlan})`
                } : {},
                actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
            }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.sesionesClase.estado, "en_curso"), (0, _drizzleorm.sql)`${_schema.sesionesClase.fecha} <= ${fecha}`)).returning({
                id: _schema.sesionesClase.id,
                docenteId: _schema.sesionesClase.docenteId
            });
            const docentesAfectados = Array.from(new Set([
                ...noCumplidas,
                ...parciales
            ].map((s)=>s.docenteId).filter((id)=>Boolean(id))));
            return {
                noCumplidas: noCumplidas.length,
                parciales: parciales.length,
                docentesAfectados
            };
        });
    }
    /** Marca como `no_cumplida` las sesiones `pendiente` cuyo bloque ya terminó hasta `fecha` y `hora`. */ async cerrarVencidas(fecha, hora) {
        const noCumplidas = await this.db.update(_schema.sesionesClase).set({
            estado: "no_cumplida",
            // Sin firma de ingreso se pierde toda la sesión (RF-011 V8).
            minutosPerdidos: _sesionessharedhelper.duracionPlanificadaSql,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.sesionesClase.estado, "pendiente"), (0, _drizzleorm.sql)`(${_schema.sesionesClase.fecha} < ${fecha} OR (${_schema.sesionesClase.fecha} = ${fecha} AND ${_schema.sesionesClase.horaFinPlan} <= ${hora}::time))`)).returning({
            id: _schema.sesionesClase.id,
            docenteId: _schema.sesionesClase.docenteId
        });
        const docentesAfectados = Array.from(new Set(noCumplidas.map((s)=>s.docenteId).filter((id)=>Boolean(id))));
        return {
            noCumplidas: noCumplidas.length,
            parciales: 0,
            docentesAfectados
        };
    }
    async firmarIngreso(id, docenteId, datos) {
        const filas = await this.db.update(_schema.sesionesClase).set({
            estado: "en_curso",
            tema: datos.tema,
            horaInicioReal: datos.hora,
            firmadaInicioEn: (0, _drizzleorm.sql)`(${_schema.sesionesClase.fecha} + ${datos.hora}::time)`,
            minutosRetraso: datos.minutosRetraso,
            equipoIngresoId: datos.equipoId,
            equipoIngresoCodigo: datos.equipoCodigo ?? null,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.sesionesClase.id, id), (0, _drizzleorm.eq)(_schema.sesionesClase.docenteId, docenteId), (0, _drizzleorm.eq)(_schema.sesionesClase.estado, "pendiente"))).returning({
            id: _schema.sesionesClase.id
        });
        return filas.length === 1;
    }
    async firmarSalida(id, docenteId, datos) {
        const filas = await this.db.update(_schema.sesionesClase).set({
            estado: datos.estado,
            horaFinReal: datos.hora,
            firmadaFinEn: (0, _drizzleorm.sql)`(${_schema.sesionesClase.fecha} + ${datos.hora}::time)`,
            minutosPerdidos: datos.minutosPerdidos,
            equipoSalidaId: datos.equipoId,
            equipoSalidaCodigo: datos.equipoCodigo ?? null,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.sesionesClase.id, id), (0, _drizzleorm.eq)(_schema.sesionesClase.docenteId, docenteId), (0, _drizzleorm.eq)(_schema.sesionesClase.estado, "en_curso"))).returning({
            id: _schema.sesionesClase.id
        });
        return filas.length === 1;
    }
    async registrarSalidaReal(id, datos) {
        const filas = await this.db.update(_schema.sesionesClase).set({
            estado: datos.estado,
            horaFinReal: datos.hora,
            firmadaFinEn: (0, _drizzleorm.sql)`(${_schema.sesionesClase.fecha} + ${datos.hora}::time)`,
            salidaAutomatica: false,
            minutosPerdidos: datos.minutosPerdidos,
            observaciones: datos.observaciones,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.sesionesClase.id, id), _sesionessharedhelper.sinFirmaDeSalida)).returning({
            id: _schema.sesionesClase.id
        });
        return filas.length === 1;
    }
    async actualizarTema(id, tema) {
        await this.db.update(_schema.sesionesClase).set({
            tema,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.sesionesClase.id, id));
    }
    async reemplazar(id, docenteId) {
        const filas = await this.db.update(_schema.sesionesClase).set({
            docenteTitularId: (0, _drizzleorm.sql)`COALESCE(${_schema.sesionesClase.docenteTitularId}, ${_schema.sesionesClase.docenteId})`,
            docenteId,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.sesionesClase.id, id), (0, _drizzleorm.eq)(_schema.sesionesClase.estado, "pendiente"))).returning({
            id: _schema.sesionesClase.id
        });
        return filas.length === 1;
    }
    constructor(db){
        this.db = db;
    }
};
SesionesFirmasRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], SesionesFirmasRepository);

//# sourceMappingURL=sesiones-firmas.repository.js.map