"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ObservacionesCatalogoRepository", {
    enumerable: true,
    get: function() {
        return ObservacionesCatalogoRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
const _observacionessharedhelper = require("./observaciones-shared.helper");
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
let ObservacionesCatalogoRepository = class ObservacionesCatalogoRepository {
    async instrumentoVigente() {
        const [fila] = await this.db.select(this.camposInstrumento).from(_schema.instrumentosObservacion).where((0, _drizzleorm.eq)(_schema.instrumentosObservacion.vigente, true)).limit(1);
        return fila ?? null;
    }
    async instrumento(id) {
        const [fila] = await this.db.select(this.camposInstrumento).from(_schema.instrumentosObservacion).where((0, _drizzleorm.eq)(_schema.instrumentosObservacion.id, id)).limit(1);
        return fila ?? null;
    }
    async instrumentos() {
        return await this.db.select(this.camposInstrumento).from(_schema.instrumentosObservacion).orderBy((0, _drizzleorm.desc)(_schema.instrumentosObservacion.creadoEn));
    }
    async existeCodigoInstrumento(codigo) {
        const [fila] = await this.db.select({
            id: _schema.instrumentosObservacion.id
        }).from(_schema.instrumentosObservacion).where((0, _drizzleorm.eq)(_schema.instrumentosObservacion.codigo, codigo)).limit(1);
        return Boolean(fila);
    }
    async crearInstrumento(datos, vigente) {
        return await this.db.transaction(async (tx)=>{
            if (vigente) {
                await tx.update(_schema.instrumentosObservacion).set({
                    vigente: false
                }).where((0, _drizzleorm.eq)(_schema.instrumentosObservacion.vigente, true));
            }
            const [fila] = await tx.insert(_schema.instrumentosObservacion).values({
                codigo: datos.codigo,
                nombre: datos.nombre,
                fuente: datos.fuente ?? null,
                contenido: datos.contenido,
                vigente,
                creadoPorId: datos.creadoPorId
            }).returning({
                id: _schema.instrumentosObservacion.id
            });
            return fila.id;
        });
    }
    async marcarInstrumentoVigente(id) {
        await this.db.transaction(async (tx)=>{
            await tx.update(_schema.instrumentosObservacion).set({
                vigente: false
            }).where((0, _drizzleorm.eq)(_schema.instrumentosObservacion.vigente, true));
            await tx.update(_schema.instrumentosObservacion).set({
                vigente: true
            }).where((0, _drizzleorm.eq)(_schema.instrumentosObservacion.id, id));
        });
    }
    async docentesActivos() {
        return await this.db.select({
            id: _schema.docentes.id,
            nombre: (0, _observacionessharedhelper.nombreSql)(_schema.personas)
        }).from(_schema.docentes).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.docentes.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.isNull)(_schema.docentes.eliminadoEn), (0, _drizzleorm.eq)(_schema.docentes.estado, "activo"))).orderBy((0, _drizzleorm.asc)(_schema.personas.apellidoPaterno), (0, _drizzleorm.asc)(_schema.personas.nombres));
    }
    async conteosPorDocente(anioAcademicoId) {
        return await this.db.select({
            docenteId: _schema.observacionesAula.docenteId,
            estado: (0, _drizzleorm.sql)`${_schema.observacionesAula.estado}`
        }).from(_schema.observacionesAula).innerJoin(_schema.periodosAcademicos, (0, _drizzleorm.eq)(_schema.periodosAcademicos.id, _schema.observacionesAula.periodoId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.periodosAcademicos.anioAcademicoId, anioAcademicoId), (0, _drizzleorm.ne)(_schema.observacionesAula.estado, "cancelada")));
    }
    async calificacionesDelAnio(anioAcademicoId) {
        return await this.db.select({
            observacionId: _schema.observacionesAula.id,
            docenteId: _schema.observacionesAula.docenteId,
            fecha: (0, _observacionessharedhelper.textoSql)(_schema.observacionesAula.fecha),
            observadorNombre: (0, _observacionessharedhelper.nombreSql)(_observacionessharedhelper.personaObservador),
            desempeno: _schema.observacionesAulaCalificaciones.desempeno,
            nivel: (0, _drizzleorm.sql)`${_schema.observacionesAulaCalificaciones.nivel}`
        }).from(_schema.observacionesAulaCalificaciones).innerJoin(_schema.observacionesAula, (0, _drizzleorm.eq)(_schema.observacionesAula.id, _schema.observacionesAulaCalificaciones.observacionId)).innerJoin(_schema.periodosAcademicos, (0, _drizzleorm.eq)(_schema.periodosAcademicos.id, _schema.observacionesAula.periodoId)).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.id, _schema.observacionesAula.observadorUsuarioId)).innerJoin(_observacionessharedhelper.personaObservador, (0, _drizzleorm.eq)(_observacionessharedhelper.personaObservador.id, _schema.usuarios.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.periodosAcademicos.anioAcademicoId, anioAcademicoId), (0, _drizzleorm.eq)(_schema.observacionesAulaCalificaciones.vigente, true), (0, _drizzleorm.inArray)(_schema.observacionesAula.estado, [
            "calificada",
            "retroalimentada"
        ]))).orderBy((0, _drizzleorm.asc)(_schema.observacionesAula.fecha));
    }
    async ultimaRetroalimentadaDelPeriodo(docenteId, periodoId) {
        const [fila] = await this.db.select({
            id: _schema.observacionesAula.id,
            fecha: (0, _observacionessharedhelper.textoSql)(_schema.observacionesAula.fecha)
        }).from(_schema.observacionesAula).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.observacionesAula.docenteId, docenteId), (0, _drizzleorm.eq)(_schema.observacionesAula.periodoId, periodoId), (0, _drizzleorm.eq)(_schema.observacionesAula.estado, "retroalimentada"))).orderBy((0, _drizzleorm.desc)(_schema.observacionesAula.fecha)).limit(1);
        return fila ?? null;
    }
    constructor(db){
        this.db = db;
        this.camposInstrumento = {
            id: _schema.instrumentosObservacion.id,
            codigo: _schema.instrumentosObservacion.codigo,
            nombre: _schema.instrumentosObservacion.nombre,
            fuente: _schema.instrumentosObservacion.fuente,
            contenido: (0, _drizzleorm.sql)`${_schema.instrumentosObservacion.contenido}`,
            vigente: _schema.instrumentosObservacion.vigente,
            creadoEn: (0, _observacionessharedhelper.textoSql)(_schema.instrumentosObservacion.creadoEn)
        };
    }
};
ObservacionesCatalogoRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], ObservacionesCatalogoRepository);

//# sourceMappingURL=observaciones-catalogo.repository.js.map