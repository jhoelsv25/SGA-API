"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ObservacionesEvaluacionRepository", {
    enumerable: true,
    get: function() {
        return ObservacionesEvaluacionRepository;
    }
});
const _nodecrypto = require("node:crypto");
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
let ObservacionesEvaluacionRepository = class ObservacionesEvaluacionRepository {
    async agregarNota(datos) {
        const [fila] = await this.db.insert(_schema.observacionesAulaNotas).values({
            observacionId: datos.observacionId,
            desempeno: datos.desempeno,
            aspecto: datos.aspecto ?? null,
            texto: datos.texto,
            horaAproximada: datos.horaAproximada ?? null
        }).returning({
            id: _schema.observacionesAulaNotas.id
        });
        return await this.obtenerNota(fila.id);
    }
    async obtenerNota(id) {
        const [fila] = await this.db.select(this.camposNota).from(_schema.observacionesAulaNotas).where((0, _drizzleorm.eq)(_schema.observacionesAulaNotas.id, id)).limit(1);
        return fila ?? null;
    }
    async editarNota(id, textoNuevo) {
        await this.db.update(_schema.observacionesAulaNotas).set({
            texto: textoNuevo,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.observacionesAulaNotas.id, id));
    }
    async notas(observacionId) {
        return await this.db.select(this.camposNota).from(_schema.observacionesAulaNotas).where((0, _drizzleorm.eq)(_schema.observacionesAulaNotas.observacionId, observacionId)).orderBy((0, _drizzleorm.asc)(_schema.observacionesAulaNotas.desempeno), (0, _drizzleorm.asc)(_schema.observacionesAulaNotas.creadoEn));
    }
    async calificacionesVigentes(observacionId) {
        return await this.db.select(this.camposCalificacion).from(_schema.observacionesAulaCalificaciones).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.observacionesAulaCalificaciones.observacionId, observacionId), (0, _drizzleorm.eq)(_schema.observacionesAulaCalificaciones.vigente, true))).orderBy((0, _drizzleorm.asc)(_schema.observacionesAulaCalificaciones.desempeno));
    }
    async historialCalificaciones(observacionId) {
        return await this.db.select(this.camposCalificacion).from(_schema.observacionesAulaCalificaciones).where((0, _drizzleorm.eq)(_schema.observacionesAulaCalificaciones.observacionId, observacionId)).orderBy((0, _drizzleorm.asc)(_schema.observacionesAulaCalificaciones.desempeno), (0, _drizzleorm.desc)(_schema.observacionesAulaCalificaciones.version));
    }
    async guardarBorrador(observacionId, desempeno, nivel, fundamento, usuarioId) {
        const [existente] = await this.db.select({
            id: _schema.observacionesAulaCalificaciones.id
        }).from(_schema.observacionesAulaCalificaciones).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.observacionesAulaCalificaciones.observacionId, observacionId), (0, _drizzleorm.eq)(_schema.observacionesAulaCalificaciones.desempeno, desempeno), (0, _drizzleorm.eq)(_schema.observacionesAulaCalificaciones.vigente, true))).limit(1);
        if (existente) {
            await this.db.update(_schema.observacionesAulaCalificaciones).set({
                nivel,
                fundamento,
                creadoPorId: usuarioId
            }).where((0, _drizzleorm.eq)(_schema.observacionesAulaCalificaciones.id, existente.id));
            return;
        }
        await this.db.insert(_schema.observacionesAulaCalificaciones).values({
            observacionId,
            desempeno,
            nivel,
            fundamento,
            creadoPorId: usuarioId
        });
    }
    async nuevaVersionCalificacion(vigente, cambios, motivo, usuarioId) {
        return await this.db.transaction(async (tx)=>{
            await tx.update(_schema.observacionesAulaCalificaciones).set({
                vigente: false
            }).where((0, _drizzleorm.eq)(_schema.observacionesAulaCalificaciones.id, vigente.id));
            await tx.insert(_schema.observacionesAulaCalificaciones).values({
                observacionId: vigente.observacionId,
                desempeno: vigente.desempeno,
                nivel: cambios.nivel,
                fundamento: cambios.fundamento,
                version: vigente.version + 1,
                motivoCambio: motivo,
                creadoPorId: usuarioId
            });
            return vigente.version + 1;
        });
    }
    async crearCompromiso(datos) {
        const id = (0, _nodecrypto.randomUUID)();
        await this.db.insert(_schema.observacionesAulaCompromisos).values({
            id,
            compromisoId: id,
            observacionId: datos.observacionId,
            desempeno: datos.desempeno,
            descripcion: datos.descripcion,
            fechaRevision: datos.fechaRevision,
            creadoPorId: datos.creadoPorId
        });
        return await this.obtenerCompromisoFila(id);
    }
    async obtenerCompromisoFila(id) {
        const [fila] = await this.db.select(this.camposCompromiso).from(_schema.observacionesAulaCompromisos).where((0, _drizzleorm.eq)(_schema.observacionesAulaCompromisos.id, id)).limit(1);
        return fila ?? null;
    }
    async compromisoVigente(compromisoId) {
        const [fila] = await this.db.select(this.camposCompromiso).from(_schema.observacionesAulaCompromisos).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.observacionesAulaCompromisos.compromisoId, compromisoId), (0, _drizzleorm.eq)(_schema.observacionesAulaCompromisos.vigente, true))).limit(1);
        return fila ?? null;
    }
    async compromisosVigentes(observacionId) {
        return await this.db.select(this.camposCompromiso).from(_schema.observacionesAulaCompromisos).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.observacionesAulaCompromisos.observacionId, observacionId), (0, _drizzleorm.eq)(_schema.observacionesAulaCompromisos.vigente, true))).orderBy((0, _drizzleorm.asc)(_schema.observacionesAulaCompromisos.fechaRevision));
    }
    async historialCompromisos(observacionId) {
        return await this.db.select(this.camposCompromiso).from(_schema.observacionesAulaCompromisos).where((0, _drizzleorm.eq)(_schema.observacionesAulaCompromisos.observacionId, observacionId)).orderBy((0, _drizzleorm.asc)(_schema.observacionesAulaCompromisos.compromisoId), (0, _drizzleorm.desc)(_schema.observacionesAulaCompromisos.version));
    }
    async editarCompromisoEnSitio(id, descripcion, fechaRevision) {
        await this.db.update(_schema.observacionesAulaCompromisos).set({
            descripcion,
            fechaRevision
        }).where((0, _drizzleorm.eq)(_schema.observacionesAulaCompromisos.id, id));
    }
    async nuevaVersionCompromiso(vigente, cambios, motivo, usuarioId) {
        return await this.db.transaction(async (tx)=>{
            await tx.update(_schema.observacionesAulaCompromisos).set({
                vigente: false
            }).where((0, _drizzleorm.eq)(_schema.observacionesAulaCompromisos.id, vigente.id));
            await tx.insert(_schema.observacionesAulaCompromisos).values({
                compromisoId: vigente.compromisoId,
                observacionId: vigente.observacionId,
                desempeno: vigente.desempeno,
                descripcion: cambios.descripcion,
                fechaRevision: cambios.fechaRevision,
                estado: vigente.estado,
                observacionCierre: vigente.observacionCierre,
                version: vigente.version + 1,
                motivoCambio: motivo,
                creadoPorId: usuarioId
            });
            return vigente.version + 1;
        });
    }
    async cerrarCompromiso(id, resultado, observacion, usuarioId) {
        await this.db.update(_schema.observacionesAulaCompromisos).set({
            estado: resultado,
            observacionCierre: observacion,
            cerradoPorId: usuarioId,
            cerradoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.observacionesAulaCompromisos.id, id));
    }
    async compromisosPorRevisar(hasta, soloEstaFecha = false) {
        return await this.db.select({
            ...this.camposCompromiso,
            docenteApellido: _observacionessharedhelper.personaDocente.apellidoPaterno,
            docenteNombre: (0, _observacionessharedhelper.nombreSql)(_observacionessharedhelper.personaDocente),
            observadorUsuarioId: _schema.observacionesAula.observadorUsuarioId,
            docenteId: _schema.observacionesAula.docenteId
        }).from(_schema.observacionesAulaCompromisos).innerJoin(_schema.observacionesAula, (0, _drizzleorm.eq)(_schema.observacionesAula.id, _schema.observacionesAulaCompromisos.observacionId)).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.docentes.id, _schema.observacionesAula.docenteId)).innerJoin(_observacionessharedhelper.personaDocente, (0, _drizzleorm.eq)(_observacionessharedhelper.personaDocente.id, _schema.docentes.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.observacionesAulaCompromisos.vigente, true), (0, _drizzleorm.eq)(_schema.observacionesAulaCompromisos.estado, "pendiente"), (0, _drizzleorm.eq)(_schema.observacionesAula.estado, "retroalimentada"), soloEstaFecha ? (0, _drizzleorm.sql)`${_schema.observacionesAulaCompromisos.fechaRevision} = ${hasta}::date` : (0, _drizzleorm.sql)`${_schema.observacionesAulaCompromisos.fechaRevision} <= ${hasta}::date`)).orderBy((0, _drizzleorm.asc)(_schema.observacionesAulaCompromisos.fechaRevision));
    }
    async comentarioDe(observacionId) {
        const [fila] = await this.db.select({
            id: _schema.observacionesAulaComentarios.id,
            texto: _schema.observacionesAulaComentarios.texto,
            creadoEn: (0, _observacionessharedhelper.textoSql)(_schema.observacionesAulaComentarios.creadoEn)
        }).from(_schema.observacionesAulaComentarios).where((0, _drizzleorm.eq)(_schema.observacionesAulaComentarios.observacionId, observacionId)).limit(1);
        return fila ?? null;
    }
    async crearComentario(observacionId, textoComentario, usuarioId) {
        const filas = await this.db.insert(_schema.observacionesAulaComentarios).values({
            observacionId,
            texto: textoComentario,
            usuarioId
        }).onConflictDoNothing().returning({
            id: _schema.observacionesAulaComentarios.id
        });
        return filas.length === 1;
    }
    async crearArchivo(datos) {
        await this.db.insert(_schema.observacionesAulaArchivos).values(datos);
    }
    async archivos(observacionId) {
        return await this.db.select({
            id: _schema.observacionesAulaArchivos.id,
            url: _schema.observacionesAulaArchivos.url,
            nombreOriginal: _schema.observacionesAulaArchivos.nombreOriginal,
            retirado: _schema.observacionesAulaArchivos.retirado,
            creadoEn: (0, _observacionessharedhelper.textoSql)(_schema.observacionesAulaArchivos.creadoEn)
        }).from(_schema.observacionesAulaArchivos).where((0, _drizzleorm.eq)(_schema.observacionesAulaArchivos.observacionId, observacionId)).orderBy((0, _drizzleorm.desc)(_schema.observacionesAulaArchivos.creadoEn));
    }
    constructor(db){
        this.db = db;
        this.camposNota = {
            id: _schema.observacionesAulaNotas.id,
            observacionId: _schema.observacionesAulaNotas.observacionId,
            desempeno: _schema.observacionesAulaNotas.desempeno,
            aspecto: _schema.observacionesAulaNotas.aspecto,
            texto: _schema.observacionesAulaNotas.texto,
            horaAproximada: (0, _observacionessharedhelper.textoNuloSql)(_schema.observacionesAulaNotas.horaAproximada),
            creadoEn: (0, _observacionessharedhelper.textoSql)(_schema.observacionesAulaNotas.creadoEn)
        };
        this.camposCalificacion = {
            id: _schema.observacionesAulaCalificaciones.id,
            observacionId: _schema.observacionesAulaCalificaciones.observacionId,
            desempeno: _schema.observacionesAulaCalificaciones.desempeno,
            nivel: (0, _drizzleorm.sql)`${_schema.observacionesAulaCalificaciones.nivel}`,
            fundamento: _schema.observacionesAulaCalificaciones.fundamento,
            version: _schema.observacionesAulaCalificaciones.version,
            vigente: _schema.observacionesAulaCalificaciones.vigente,
            motivoCambio: _schema.observacionesAulaCalificaciones.motivoCambio,
            creadoPorId: _schema.observacionesAulaCalificaciones.creadoPorId,
            creadoEn: (0, _observacionessharedhelper.textoSql)(_schema.observacionesAulaCalificaciones.creadoEn)
        };
        this.camposCompromiso = {
            id: _schema.observacionesAulaCompromisos.id,
            compromisoId: _schema.observacionesAulaCompromisos.compromisoId,
            observacionId: _schema.observacionesAulaCompromisos.observacionId,
            desempeno: _schema.observacionesAulaCompromisos.desempeno,
            descripcion: _schema.observacionesAulaCompromisos.descripcion,
            fechaRevision: (0, _observacionessharedhelper.textoSql)(_schema.observacionesAulaCompromisos.fechaRevision),
            estado: (0, _drizzleorm.sql)`${_schema.observacionesAulaCompromisos.estado}`,
            observacionCierre: _schema.observacionesAulaCompromisos.observacionCierre,
            cerradoEn: (0, _observacionessharedhelper.textoNuloSql)(_schema.observacionesAulaCompromisos.cerradoEn),
            version: _schema.observacionesAulaCompromisos.version,
            vigente: _schema.observacionesAulaCompromisos.vigente,
            motivoCambio: _schema.observacionesAulaCompromisos.motivoCambio,
            creadoPorId: _schema.observacionesAulaCompromisos.creadoPorId,
            creadoEn: (0, _observacionessharedhelper.textoSql)(_schema.observacionesAulaCompromisos.creadoEn)
        };
    }
};
ObservacionesEvaluacionRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], ObservacionesEvaluacionRepository);

//# sourceMappingURL=observaciones-evaluacion.repository.js.map