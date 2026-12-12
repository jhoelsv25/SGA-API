"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AulaEntregasRepository", {
    enumerable: true,
    get: function() {
        return AulaEntregasRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
const _constants = require("../constants");
const _aulasharedhelper = require("./aula-shared.helper");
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
let AulaEntregasRepository = class AulaEntregasRepository {
    async findEntrega(entregaId) {
        const [fila] = await this.db.select({
            ..._aulasharedhelper.columnasEntrega,
            estudianteId: _schema.estudiantes.id,
            estudianteNombre: (0, _aulasharedhelper.nombreSql)(_schema.personas)
        }).from(_schema.entregasTarea).innerJoin(_schema.matriculas, (0, _drizzleorm.eq)(_schema.matriculas.id, _schema.entregasTarea.matriculaId)).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.estudiantes.id, _schema.matriculas.estudianteId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.estudiantes.personaId)).where((0, _drizzleorm.eq)(_schema.entregasTarea.id, entregaId)).limit(1);
        return fila ? (0, _aulasharedhelper.aEntrega)(fila) : null;
    }
    async findEntregasDeTarea(tareaId) {
        const filas = await this.db.select({
            ..._aulasharedhelper.columnasEntrega,
            estudianteId: _schema.estudiantes.id,
            estudianteNombre: (0, _aulasharedhelper.nombreSql)(_schema.personas)
        }).from(_schema.entregasTarea).innerJoin(_schema.matriculas, (0, _drizzleorm.eq)(_schema.matriculas.id, _schema.entregasTarea.matriculaId)).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.estudiantes.id, _schema.matriculas.estudianteId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.estudiantes.personaId)).where((0, _drizzleorm.eq)(_schema.entregasTarea.tareaId, tareaId)).orderBy((0, _drizzleorm.asc)(_schema.personas.apellidoPaterno), (0, _drizzleorm.asc)(_schema.entregasTarea.intento));
        return filas.map(_aulasharedhelper.aEntrega);
    }
    async findEntregasDeEstudiante(tareaId, matriculaId) {
        const filas = await this.db.select(_aulasharedhelper.columnasEntrega).from(_schema.entregasTarea).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.entregasTarea.tareaId, tareaId), (0, _drizzleorm.eq)(_schema.entregasTarea.matriculaId, matriculaId))).orderBy((0, _drizzleorm.asc)(_schema.entregasTarea.intento));
        return filas.map(_aulasharedhelper.aEntrega);
    }
    async findEntregaActiva(tareaId, matriculaId) {
        const [fila] = await this.db.select(_aulasharedhelper.columnasEntrega).from(_schema.entregasTarea).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.entregasTarea.tareaId, tareaId), (0, _drizzleorm.eq)(_schema.entregasTarea.matriculaId, matriculaId))).orderBy((0, _drizzleorm.desc)(_schema.entregasTarea.intento)).limit(1);
        return fila ? (0, _aulasharedhelper.aEntrega)(fila) : null;
    }
    async guardarEntrega(datos) {
        const existente = await this.db.select({
            id: _schema.entregasTarea.id
        }).from(_schema.entregasTarea).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.entregasTarea.tareaId, datos.tareaId), (0, _drizzleorm.eq)(_schema.entregasTarea.matriculaId, datos.matriculaId), (0, _drizzleorm.eq)(_schema.entregasTarea.intento, datos.intento))).limit(1);
        if (existente.length > 0) {
            const [actualizada] = await this.db.update(_schema.entregasTarea).set({
                entregadaEn: datos.entregadaEn !== undefined ? datos.entregadaEn : (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`,
                texto: datos.texto !== undefined ? datos.texto : undefined,
                archivoUrl: datos.archivoUrl !== undefined ? datos.archivoUrl : undefined,
                archivoNombre: datos.archivoNombre !== undefined ? datos.archivoNombre : undefined,
                archivoTamanoBytes: datos.archivoTamanoBytes !== undefined ? datos.archivoTamanoBytes : undefined,
                enlaceUrl: datos.enlaceUrl !== undefined ? datos.enlaceUrl : undefined,
                respuestas: datos.respuestas !== undefined ? datos.respuestas : undefined,
                esTardia: datos.esTardia !== undefined ? datos.esTardia : undefined,
                estado: datos.estado !== undefined ? datos.estado : undefined,
                nota: datos.nota !== undefined ? datos.nota !== null ? String(datos.nota) : null : undefined,
                retroalimentacion: datos.retroalimentacion !== undefined ? datos.retroalimentacion : undefined,
                calificadaPorId: datos.calificadaPorId !== undefined ? datos.calificadaPorId : undefined,
                calificadaEn: datos.calificadaEn !== undefined ? datos.calificadaEn : undefined
            }).where((0, _drizzleorm.eq)(_schema.entregasTarea.id, existente[0].id)).returning(_aulasharedhelper.columnasEntrega);
            return (0, _aulasharedhelper.aEntrega)(actualizada);
        }
        const [insertada] = await this.db.insert(_schema.entregasTarea).values({
            tareaId: datos.tareaId,
            matriculaId: datos.matriculaId,
            intento: datos.intento,
            iniciadoEn: datos.iniciadoEn,
            entregadaEn: datos.entregadaEn ?? null,
            texto: datos.texto ?? null,
            archivoUrl: datos.archivoUrl ?? null,
            archivoNombre: datos.archivoNombre ?? null,
            archivoTamanoBytes: datos.archivoTamanoBytes ?? null,
            enlaceUrl: datos.enlaceUrl ?? null,
            respuestas: datos.respuestas ?? null,
            esTardia: datos.esTardia ?? false,
            estado: datos.estado ?? "entregada",
            nota: datos.nota !== undefined && datos.nota !== null ? String(datos.nota) : null,
            retroalimentacion: datos.retroalimentacion ?? null,
            calificadaPorId: datos.calificadaPorId ?? null,
            calificadaEn: datos.calificadaEn ?? null
        }).returning(_aulasharedhelper.columnasEntrega);
        return (0, _aulasharedhelper.aEntrega)(insertada);
    }
    async calificarEntrega(entregaId, datos) {
        const [calificada] = await this.db.update(_schema.entregasTarea).set({
            nota: String(datos.nota),
            retroalimentacion: datos.retroalimentacion ?? null,
            calificadaPorId: datos.calificadaPorId,
            calificadaEn: datos.calificadaEn,
            respuestas: datos.respuestas !== undefined ? datos.respuestas : undefined,
            estado: datos.estado ?? "calificada"
        }).where((0, _drizzleorm.eq)(_schema.entregasTarea.id, entregaId)).returning(_aulasharedhelper.columnasEntrega);
        return (0, _aulasharedhelper.aEntrega)(calificada);
    }
    async devolverEntrega(entregaId, retroalimentacion, calificadaPorId) {
        const [devuelta] = await this.db.update(_schema.entregasTarea).set({
            estado: "devuelta",
            retroalimentacion,
            calificadaPorId,
            calificadaEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.entregasTarea.id, entregaId)).returning(_aulasharedhelper.columnasEntrega);
        return (0, _aulasharedhelper.aEntrega)(devuelta);
    }
    async findMatriculaDeEstudiante(seccionId, estudiantePersonaIdOId) {
        const [fila] = await this.db.select({
            id: _schema.matriculas.id,
            estudianteId: _schema.estudiantes.id,
            codigo: _schema.matriculas.codigo,
            nombreCompleto: (0, _aulasharedhelper.nombreSql)(_schema.personas)
        }).from(_schema.matriculas).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.estudiantes.id, _schema.matriculas.estudianteId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.estudiantes.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.seccionId, seccionId), (0, _drizzleorm.inArray)(_schema.matriculas.estado, [
            "matriculado",
            "vigente"
        ]), (0, _drizzleorm.or)((0, _drizzleorm.eq)(_schema.estudiantes.personaId, estudiantePersonaIdOId), (0, _drizzleorm.eq)(_schema.estudiantes.id, estudiantePersonaIdOId)))).limit(1);
        return fila ?? null;
    }
    async listarEstudiantesDeSeccion(seccionId) {
        return this.db.select({
            matriculaId: _schema.matriculas.id,
            estudianteId: _schema.estudiantes.id,
            codigo: _schema.matriculas.codigo,
            nombreCompleto: (0, _aulasharedhelper.nombreSql)(_schema.personas)
        }).from(_schema.matriculas).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.estudiantes.id, _schema.matriculas.estudianteId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.estudiantes.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.seccionId, seccionId), (0, _drizzleorm.inArray)(_schema.matriculas.estado, [
            "matriculado",
            "vigente"
        ]))).orderBy((0, _drizzleorm.asc)(_schema.personas.apellidoPaterno), (0, _drizzleorm.asc)(_schema.personas.nombres));
    }
    async usuarioDeMatricula(matriculaId) {
        const [fila] = await this.db.select({
            usuarioId: _schema.usuarios.id
        }).from(_schema.matriculas).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.estudiantes.id, _schema.matriculas.estudianteId)).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.estudiantes.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.id, matriculaId), (0, _drizzleorm.isNull)(_schema.usuarios.eliminadoEn))).limit(1);
        return fila?.usuarioId ?? null;
    }
    async valorDeVariable(codigo) {
        const [fila] = await this.db.select({
            valor: _schema.variablesSistema.valor
        }).from(_schema.variablesSistema).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.variablesSistema.codigo, codigo), (0, _drizzleorm.eq)(_schema.variablesSistema.vigente, true))).limit(1);
        return fila?.valor ?? null;
    }
    async obtenerPesosVariables() {
        const vars = await this.db.select({
            codigo: _schema.variablesSistema.codigo,
            valor: _schema.variablesSistema.valor
        }).from(_schema.variablesSistema).where((0, _drizzleorm.and)((0, _drizzleorm.inArray)(_schema.variablesSistema.codigo, [
            _constants.VARIABLES_NOTA_PESO.EXAMEN,
            _constants.VARIABLES_NOTA_PESO.CUESTIONARIO,
            _constants.VARIABLES_NOTA_PESO.TRABAJO,
            _constants.VARIABLES_NOTA_PESO.PROYECTO
        ]), (0, _drizzleorm.eq)(_schema.variablesSistema.vigente, true)));
        const mapa = {};
        for (const v of vars){
            mapa[v.codigo] = parseFloat(v.valor) || 25;
        }
        return {
            examen: mapa[_constants.VARIABLES_NOTA_PESO.EXAMEN] ?? 25,
            cuestionario: mapa[_constants.VARIABLES_NOTA_PESO.CUESTIONARIO] ?? 25,
            trabajo: mapa[_constants.VARIABLES_NOTA_PESO.TRABAJO] ?? 25,
            proyecto: mapa[_constants.VARIABLES_NOTA_PESO.PROYECTO] ?? 25
        };
    }
    async findEstudiantesSinEntrega(tareaId, seccionId, anioAcademicoId) {
        return this.db.selectDistinct({
            usuarioId: _schema.usuarios.id,
            matriculaId: _schema.matriculas.id
        }).from(_schema.matriculas).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.estudiantes.id, _schema.matriculas.estudianteId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.estudiantes.personaId)).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.personas.id)).leftJoin(_schema.entregasTarea, (0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.entregasTarea.tareaId, tareaId), (0, _drizzleorm.eq)(_schema.entregasTarea.matriculaId, _schema.matriculas.id), (0, _drizzleorm.sql)`${_schema.entregasTarea.estado} IN ('entregada', 'calificada')`)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.seccionId, seccionId), (0, _drizzleorm.eq)(_schema.matriculas.anioAcademicoId, anioAcademicoId), (0, _drizzleorm.eq)(_schema.matriculas.estado, "matriculado"), (0, _drizzleorm.isNull)(_schema.usuarios.eliminadoEn), (0, _drizzleorm.isNull)(_schema.entregasTarea.id)));
    }
    constructor(db){
        this.db = db;
    }
};
AulaEntregasRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], AulaEntregasRepository);

//# sourceMappingURL=aula-entregas.repository.js.map