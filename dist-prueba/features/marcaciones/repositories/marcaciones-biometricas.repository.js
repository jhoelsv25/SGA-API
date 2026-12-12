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
    get MOTIVO_SIN_PERSONA () {
        return MOTIVO_SIN_PERSONA;
    },
    get MarcacionesBiometricasRepository () {
        return MarcacionesBiometricasRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
const _cierrebimestresql = require("../../cierre-bimestre/cierre-bimestre.sql");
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
let MarcacionesBiometricasRepository = class MarcacionesBiometricasRepository {
    /**
   * Las más antiguas primero, para que entrada y salida se asignen en orden. Con `despuesDe` sigue desde la última
   * fila ya revisada: así las que quedan pendientes (por ejemplo, sin turno) no tapan a las siguientes.
   */ async pendientes(limite, despuesDe) {
        return this.db.select({
            id: _schema.marcacionesBiometricas.id,
            relojSerie: _schema.marcacionesBiometricas.relojSerie,
            codigoUsuario: _schema.marcacionesBiometricas.codigoUsuario,
            fechaHora: _schema.marcacionesBiometricas.fechaHora,
            tipoReloj: _schema.marcacionesBiometricas.tipoReloj
        }).from(_schema.marcacionesBiometricas).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.marcacionesBiometricas.estado, "pendiente"), // RF-005 V4: una marca atrasada de un bimestre cerrado espera la autorización del Director.
        (0, _drizzleorm.sql)`NOT (${_schema.marcacionesBiometricas.fechaHora}::date < (now() AT TIME ZONE 'America/Lima')::date
            AND EXISTS (SELECT 1 FROM ${_schema.periodosAcademicos}
              WHERE ${_cierrebimestresql.bimestreBloqueadoSql}
                AND ${_schema.marcacionesBiometricas.fechaHora}::date
                  BETWEEN ${_schema.periodosAcademicos.fechaInicio} AND ${_schema.periodosAcademicos.fechaFin}))`, despuesDe ? (0, _drizzleorm.or)((0, _drizzleorm.gt)(_schema.marcacionesBiometricas.fechaHora, despuesDe.fechaHora), (0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.marcacionesBiometricas.fechaHora, despuesDe.fechaHora), (0, _drizzleorm.gt)(_schema.marcacionesBiometricas.id, despuesDe.id))) : undefined)).orderBy((0, _drizzleorm.asc)(_schema.marcacionesBiometricas.fechaHora), (0, _drizzleorm.asc)(_schema.marcacionesBiometricas.id)).limit(limite);
    }
    /**
   * El código del reloj es el código biométrico asignado a la persona; si no hay, el de la credencial (carné), el del
   * docente o el documento de la persona, en ese orden.
   */ /** Todas las marcas del reloj de una fecha, convertidas o no. */ async delDia(fecha) {
        return this.db.select({
            codigoUsuario: _schema.marcacionesBiometricas.codigoUsuario,
            fechaHora: _schema.marcacionesBiometricas.fechaHora,
            estado: _schema.marcacionesBiometricas.estado,
            motivo: _schema.marcacionesBiometricas.motivoRechazo
        }).from(_schema.marcacionesBiometricas).where((0, _drizzleorm.sql)`${_schema.marcacionesBiometricas.fechaHora}::date = ${fecha}::date`).orderBy(_schema.marcacionesBiometricas.fechaHora);
    }
    async buscarPersonaId(codigo) {
        const [porBiometrico] = await this.db.select({
            id: _schema.personas.id
        }).from(_schema.personas).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.personas.codigoBiometrico, codigo), (0, _drizzleorm.isNull)(_schema.personas.eliminadoEn))).limit(1);
        if (porBiometrico) return porBiometrico.id;
        const [porCredencial] = await this.db.select({
            personaId: _schema.credenciales.personaId
        }).from(_schema.credenciales).where((0, _drizzleorm.eq)(_schema.credenciales.codigo, codigo)).orderBy((0, _drizzleorm.desc)(_schema.credenciales.activa), (0, _drizzleorm.desc)(_schema.credenciales.emitidaEn)).limit(1);
        if (porCredencial) return porCredencial.personaId;
        const [porDocente] = await this.db.select({
            personaId: _schema.docentes.personaId
        }).from(_schema.docentes).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.docentes.codigo, codigo), (0, _drizzleorm.isNull)(_schema.docentes.eliminadoEn))).limit(1);
        if (porDocente) return porDocente.personaId;
        const [porDocumento] = await this.db.select({
            id: _schema.personas.id
        }).from(_schema.personas).where((0, _drizzleorm.eq)(_schema.personas.numeroDocumento, codigo)).limit(1);
        return porDocumento?.id ?? null;
    }
    /** Quien guardó la asistencia manda: corrige la fila aunque otra instancia ya la hubiera rechazado. */ async marcarProcesada(id, marcacionId) {
        await this.db.update(_schema.marcacionesBiometricas).set({
            estado: "procesada",
            marcacionId,
            motivoRechazo: null,
            procesadaEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.marcacionesBiometricas.id, id));
    }
    /** Solo rechaza lo que sigue pendiente: con dos instancias, la otra ya pudo haberla procesado. */ async marcarRechazada(id, motivo) {
        await this.db.update(_schema.marcacionesBiometricas).set({
            estado: "rechazada",
            motivoRechazo: motivo.slice(0, 255),
            procesadaEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.marcacionesBiometricas.id, id), (0, _drizzleorm.eq)(_schema.marcacionesBiometricas.estado, "pendiente")));
    }
    /** Inserta un lote de marcaciones crudas del reloj ignorando duplicados (idempotente). */ async insertarLote(relojSerie, items) {
        if (items.length === 0) return 0;
        const insertadas = await this.db.insert(_schema.marcacionesBiometricas).values(items.map((item)=>({
                relojSerie,
                codigoUsuario: item.codigoUsuario.trim(),
                fechaHora: item.fechaHora,
                tipoReloj: item.tipoReloj?.trim() || null,
                estado: "pendiente"
            }))).onConflictDoNothing().returning({
            id: _schema.marcacionesBiometricas.id
        });
        return insertadas.length;
    }
    condicionesRechazadas(filtro) {
        return (0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.marcacionesBiometricas.estado, "rechazada"), (0, _drizzleorm.sql)`${_schema.marcacionesBiometricas.fechaHora}::date >= ${filtro.desde}::date`, (0, _drizzleorm.sql)`${_schema.marcacionesBiometricas.fechaHora}::date <= ${filtro.hasta}::date`, filtro.motivo ? (0, _drizzleorm.ilike)(_schema.marcacionesBiometricas.motivoRechazo, `%${escaparLike(filtro.motivo)}%`) : undefined, filtro.codigo ? (0, _drizzleorm.ilike)(_schema.marcacionesBiometricas.codigoUsuario, `%${escaparLike(filtro.codigo)}%`) : undefined);
    }
    /** Marcas rechazadas, las más recientes primero. El equipo es el de la última sincronización de ese reloj. */ async listarRechazadas(filtro, pagina, limite) {
        const where = this.condicionesRechazadas(filtro);
        const [datos, [conteo]] = await Promise.all([
            this.db.select({
                id: _schema.marcacionesBiometricas.id,
                relojSerie: _schema.marcacionesBiometricas.relojSerie,
                codigoUsuario: _schema.marcacionesBiometricas.codigoUsuario,
                fechaHora: _schema.marcacionesBiometricas.fechaHora,
                motivo: _schema.marcacionesBiometricas.motivoRechazo,
                equipo: _schema.sincronizacionesBiometrico.equipo
            }).from(_schema.marcacionesBiometricas).leftJoin(_schema.sincronizacionesBiometrico, (0, _drizzleorm.eq)(_schema.sincronizacionesBiometrico.relojSerie, _schema.marcacionesBiometricas.relojSerie)).where(where).orderBy((0, _drizzleorm.desc)(_schema.marcacionesBiometricas.fechaHora), (0, _drizzleorm.desc)(_schema.marcacionesBiometricas.id)).limit(limite).offset((pagina - 1) * limite),
            this.db.select({
                total: (0, _drizzleorm.sql)`count(*)::int`
            }).from(_schema.marcacionesBiometricas).where(where)
        ]);
        return {
            datos,
            total: conteo?.total ?? 0
        };
    }
    async resumenRechazadas(filtro) {
        const where = this.condicionesRechazadas(filtro);
        const total = (0, _drizzleorm.sql)`count(*)::int`;
        const [porMotivo, porCodigo] = await Promise.all([
            this.db.select({
                motivo: _schema.marcacionesBiometricas.motivoRechazo,
                total
            }).from(_schema.marcacionesBiometricas).where(where).groupBy(_schema.marcacionesBiometricas.motivoRechazo).orderBy((0, _drizzleorm.desc)(total)),
            this.db.select({
                codigoUsuario: _schema.marcacionesBiometricas.codigoUsuario,
                total,
                sinPersona: (0, _drizzleorm.sql)`count(*) FILTER (WHERE ${_schema.marcacionesBiometricas.motivoRechazo} = ${MOTIVO_SIN_PERSONA})::int`
            }).from(_schema.marcacionesBiometricas).where(where).groupBy(_schema.marcacionesBiometricas.codigoUsuario).orderBy((0, _drizzleorm.desc)(total), (0, _drizzleorm.asc)(_schema.marcacionesBiometricas.codigoUsuario)).limit(50)
        ]);
        return {
            porMotivo,
            porCodigo
        };
    }
    /**
   * Vuelve a pendiente las marcas rechazadas por «sin persona» de un código, para reprocesarlas tras asignarlo.
   * Solo toca esas filas: un segundo llamado no encuentra nada que reabrir.
   */ async reabrirSinPersona(codigoUsuario, relojSerie) {
        const filas = await this.db.update(_schema.marcacionesBiometricas).set({
            estado: "pendiente",
            motivoRechazo: null,
            procesadaEn: null
        }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.marcacionesBiometricas.estado, "rechazada"), (0, _drizzleorm.eq)(_schema.marcacionesBiometricas.motivoRechazo, MOTIVO_SIN_PERSONA), (0, _drizzleorm.eq)(_schema.marcacionesBiometricas.codigoUsuario, codigoUsuario), relojSerie ? (0, _drizzleorm.eq)(_schema.marcacionesBiometricas.relojSerie, relojSerie) : undefined)).returning({
            id: _schema.marcacionesBiometricas.id
        });
        return filas.length;
    }
    /** Las descarta sin borrarlas (siguen en la tabla, con su motivo original); salen de la lista de rechazadas. */ async descartar(ids) {
        const filas = await this.db.update(_schema.marcacionesBiometricas).set({
            estado: "descartada"
        }).where((0, _drizzleorm.and)((0, _drizzleorm.inArray)(_schema.marcacionesBiometricas.id, ids), (0, _drizzleorm.eq)(_schema.marcacionesBiometricas.estado, "rechazada"))).returning({
            id: _schema.marcacionesBiometricas.id
        });
        return filas.map((f)=>f.id);
    }
    constructor(db){
        this.db = db;
    }
};
MarcacionesBiometricasRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], MarcacionesBiometricasRepository);
const MOTIVO_SIN_PERSONA = "El código del reloj no corresponde a ninguna persona.";
function escaparLike(texto) {
    return texto.replace(/[\\%_]/g, (c)=>`\\${c}`);
}

//# sourceMappingURL=marcaciones-biometricas.repository.js.map