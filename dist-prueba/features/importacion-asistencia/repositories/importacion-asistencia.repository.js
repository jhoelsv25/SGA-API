"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ImportacionAsistenciaRepository", {
    enumerable: true,
    get: function() {
        return ImportacionAsistenciaRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
const _clasesdocentequery = require("../../marcaciones/repositories/clases-docente.query");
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
const columnas = {
    id: _schema.importacionesAsistencia.id,
    codigo: _schema.importacionesAsistencia.codigo,
    periodoDesde: _schema.importacionesAsistencia.periodoDesde,
    periodoHasta: _schema.importacionesAsistencia.periodoHasta,
    estado: _schema.importacionesAsistencia.estado,
    nombreArchivo: _schema.importacionesAsistencia.nombreArchivo,
    archivoUrl: _schema.importacionesAsistencia.archivoUrl,
    hoja: _schema.importacionesAsistencia.hoja,
    datos: _schema.importacionesAsistencia.datos,
    creadaPorId: _schema.importacionesAsistencia.creadaPorId,
    creadaEn: _schema.importacionesAsistencia.creadaEn,
    confirmadaEn: _schema.importacionesAsistencia.confirmadaEn,
    cerradaEn: _schema.importacionesAsistencia.cerradaEn
};
const aFila = (f)=>({
        ...f,
        estado: f.estado,
        datos: f.datos
    });
let ImportacionAsistenciaRepository = class ImportacionAsistenciaRepository {
    async buscar(id) {
        const [fila] = await this.db.select(columnas).from(_schema.importacionesAsistencia).where((0, _drizzleorm.eq)(_schema.importacionesAsistencia.id, id)).limit(1);
        return fila ? aFila(fila) : null;
    }
    /** Importaciones del mes (de la más reciente a la más antigua). */ async delMes(periodoDesde) {
        const filas = await this.db.select(columnas).from(_schema.importacionesAsistencia).where((0, _drizzleorm.eq)(_schema.importacionesAsistencia.periodoDesde, periodoDesde)).orderBy((0, _drizzleorm.desc)(_schema.importacionesAsistencia.creadaEn));
        return filas.map(aFila);
    }
    async recientes(limite = 24) {
        const filas = await this.db.select(columnas).from(_schema.importacionesAsistencia).orderBy((0, _drizzleorm.desc)(_schema.importacionesAsistencia.periodoDesde), (0, _drizzleorm.desc)(_schema.importacionesAsistencia.creadaEn)).limit(limite);
        return filas.map(aFila);
    }
    async contarDelMes(periodoDesde) {
        const [fila] = await this.db.select({
            total: (0, _drizzleorm.sql)`count(*)::int`
        }).from(_schema.importacionesAsistencia).where((0, _drizzleorm.eq)(_schema.importacionesAsistencia.periodoDesde, periodoDesde));
        return fila?.total ?? 0;
    }
    async crear(datos) {
        const [fila] = await this.db.insert(_schema.importacionesAsistencia).values(datos).returning(columnas);
        return aFila(fila);
    }
    async guardarDatos(id, datos) {
        await this.db.update(_schema.importacionesAsistencia).set({
            datos
        }).where((0, _drizzleorm.eq)(_schema.importacionesAsistencia.id, id));
    }
    async descartar(id) {
        await this.db.delete(_schema.importacionesAsistencia).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.importacionesAsistencia.id, id), (0, _drizzleorm.eq)(_schema.importacionesAsistencia.estado, "borrador")));
    }
    async turnosDelPersonal() {
        return this.db.select({
            id: _schema.turnos.id,
            aplicaA: _schema.turnos.aplicaA,
            horaEntrada: (0, _drizzleorm.sql)`${_schema.turnos.horaEntrada}::text`,
            horaSalida: (0, _drizzleorm.sql)`${_schema.turnos.horaSalida}::text`,
            diasLaborables: _schema.turnos.diasLaborables
        }).from(_schema.turnos).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.turnos.activo, true), (0, _drizzleorm.inArray)(_schema.turnos.aplicaA, [
            "docentes",
            "administrativos"
        ])));
    }
    clasesDe(personaIds, fechas) {
        return (0, _clasesdocentequery.clasesDeDocentes)(this.db, personaIds, fechas);
    }
    /**
   * Deja el mes como lo importado: borra las marcaciones de la importación reemplazada, inserta las
   * nuevas conservando las justificaciones ya hechas sobre la misma persona, fecha y tipo, y actualiza
   * los estados. Todo en una transacción.
   */ async confirmar(params) {
        return this.db.transaction(async (tx)=>{
            const justificadas = new Map();
            if (params.reemplazadaId) {
                const previas = await tx.select({
                    personaId: _schema.marcaciones.personaId,
                    tipo: _schema.marcaciones.tipo,
                    fecha: (0, _drizzleorm.sql)`${_schema.marcaciones.fechaHora}::date::text`,
                    justificada: _schema.marcaciones.justificada,
                    motivoJustificacion: _schema.marcaciones.motivoJustificacion,
                    justificadaPorId: _schema.marcaciones.justificadaPorId,
                    justificadaEn: _schema.marcaciones.justificadaEn
                }).from(_schema.marcaciones).where((0, _drizzleorm.eq)(_schema.marcaciones.importacionId, params.reemplazadaId));
                for (const p of previas){
                    if (p.justificada) justificadas.set(`${p.personaId}|${p.fecha}|${p.tipo}`, p);
                }
                await tx.delete(_schema.marcaciones).where((0, _drizzleorm.eq)(_schema.marcaciones.importacionId, params.reemplazadaId));
                await tx.update(_schema.importacionesAsistencia).set({
                    estado: "reemplazada"
                }).where((0, _drizzleorm.eq)(_schema.importacionesAsistencia.id, params.reemplazadaId));
            }
            const filas = params.nuevas.map((m)=>{
                const previa = justificadas.get(`${m.personaId}|${m.fecha}|${m.tipo}`);
                return {
                    personaId: m.personaId,
                    turnoId: m.turnoId,
                    tipo: m.tipo,
                    fechaHora: m.fechaHora,
                    origen: "biometrico",
                    resultado: m.resultado,
                    minutosTardanza: m.minutosTardanza,
                    importacionId: params.importacionId,
                    ...previa ?? {}
                };
            });
            for(let i = 0; i < filas.length; i += 500){
                await tx.insert(_schema.marcaciones).values(filas.slice(i, i + 500)).onConflictDoNothing();
            }
            await tx.update(_schema.importacionesAsistencia).set({
                estado: "confirmada",
                confirmadaPorId: params.usuarioId,
                confirmadaEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
            }).where((0, _drizzleorm.eq)(_schema.importacionesAsistencia.id, params.importacionId));
            return filas.length;
        });
    }
    async cerrar(id, usuarioId) {
        await this.db.update(_schema.importacionesAsistencia).set({
            estado: "cerrada",
            cerradaPorId: usuarioId,
            cerradaEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.importacionesAsistencia.id, id));
    }
    /** Marcaciones del reloj ya registradas en el mes que no vienen de una importación (flujo anterior). */ async marcacionesSinImportacion(periodoDesde, periodoHasta) {
        const [fila] = await this.db.select({
            total: (0, _drizzleorm.sql)`count(*)::int`
        }).from(_schema.marcaciones).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.marcaciones.origen, "biometrico"), (0, _drizzleorm.sql)`${_schema.marcaciones.importacionId} IS NULL`, (0, _drizzleorm.gte)(_schema.marcaciones.fechaHora, `${periodoDesde} 00:00:00`), (0, _drizzleorm.lte)(_schema.marcaciones.fechaHora, `${periodoHasta} 23:59:59`)));
        return fila?.total ?? 0;
    }
    constructor(db){
        this.db = db;
    }
};
ImportacionAsistenciaRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], ImportacionAsistenciaRepository);

//# sourceMappingURL=importacion-asistencia.repository.js.map