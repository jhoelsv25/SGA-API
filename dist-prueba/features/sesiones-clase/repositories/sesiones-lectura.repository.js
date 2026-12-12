"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SesionesLecturaRepository", {
    enumerable: true,
    get: function() {
        return SesionesLecturaRepository;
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
let SesionesLecturaRepository = class SesionesLecturaRepository {
    async bloquesDelDia(anioAcademicoId, diaSemana) {
        return this.db.select({
            horarioId: _schema.horarios.id,
            seccionId: _schema.horarios.seccionId,
            cursoSeccionId: _schema.horarios.cursoSeccionId,
            docenteId: _schema.cursosSeccion.docenteId,
            tipoBloque: _schema.horarios.tipoBloque,
            horaInicio: _schema.horarios.horaInicio,
            horaFin: _schema.horarios.horaFin
        }).from(_schema.horarios).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.horarios.seccionId)).leftJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.cursosSeccion.id, _schema.horarios.cursoSeccionId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, anioAcademicoId), (0, _drizzleorm.eq)(_schema.secciones.estado, "activa"), (0, _drizzleorm.eq)(_schema.horarios.diaSemana, diaSemana)));
    }
    async findUsuariosDeDocentes(docenteIds) {
        if (docenteIds.length === 0) return [];
        const rows = await this.db.select({
            usuarioId: _schema.usuarios.id
        }).from(_schema.docentes).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.docentes.personaId)).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.personas.id)).where((0, _drizzleorm.and)((0, _drizzleorm.inArray)(_schema.docentes.id, docenteIds), (0, _drizzleorm.eq)(_schema.usuarios.estado, "activo")));
        return rows.map((r)=>r.usuarioId);
    }
    async mapaUsuariosDeDocentes(docenteIds) {
        if (docenteIds.length === 0) return new Map();
        const rows = await this.db.select({
            docenteId: _schema.docentes.id,
            usuarioId: _schema.usuarios.id
        }).from(_schema.docentes).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.docentes.personaId)).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.personas.id)).where((0, _drizzleorm.and)((0, _drizzleorm.inArray)(_schema.docentes.id, docenteIds), (0, _drizzleorm.eq)(_schema.usuarios.estado, "activo")));
        return new Map(rows.map((r)=>[
                r.docenteId,
                r.usuarioId
            ]));
    }
    async findById(id) {
        const [fila] = await (0, _sesionessharedhelper.consultaBaseSesiones)(this.db).where((0, _drizzleorm.eq)(_schema.sesionesClase.id, id)).limit(1);
        return fila ? (0, _sesionessharedhelper.mapearSesionDto)(fila) : null;
    }
    async sesionesDelDia(fecha) {
        const filas = await (0, _sesionessharedhelper.consultaBaseSesiones)(this.db).where((0, _drizzleorm.eq)(_schema.sesionesClase.fecha, fecha)).orderBy(...(0, _sesionessharedhelper.ordenDelDia)());
        return filas.map(_sesionessharedhelper.mapearSesionDto);
    }
    /** Todas las sesiones del colegio entre dos fechas (seguimiento semanal). */ async sesionesEnRango(desde, hasta) {
        const filas = await (0, _sesionessharedhelper.consultaBaseSesiones)(this.db).where((0, _drizzleorm.and)((0, _drizzleorm.sql)`${_schema.sesionesClase.fecha} >= ${desde}`, (0, _drizzleorm.sql)`${_schema.sesionesClase.fecha} <= ${hasta}`)).orderBy(...(0, _sesionessharedhelper.ordenDelDia)());
        return filas.map(_sesionessharedhelper.mapearSesionDto);
    }
    /** Las del año que quedaron sin firma de salida, de la más reciente a la más antigua. */ async sesionesSinSalida(anioAcademicoId) {
        const filas = await (0, _sesionessharedhelper.consultaBaseSesiones)(this.db).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, anioAcademicoId), _sesionessharedhelper.sinFirmaDeSalida)).orderBy((0, _drizzleorm.desc)(_schema.sesionesClase.fecha), ...(0, _sesionessharedhelper.ordenDelDia)().slice(1));
        return filas.map(_sesionessharedhelper.mapearSesionDto);
    }
    async sesionesDeDocente(docenteId, desde, hasta) {
        const filas = await (0, _sesionessharedhelper.consultaBaseSesiones)(this.db).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.sesionesClase.docenteId, docenteId), (0, _drizzleorm.sql)`${_schema.sesionesClase.fecha} >= ${desde}`, (0, _drizzleorm.sql)`${_schema.sesionesClase.fecha} <= ${hasta}`)).orderBy(...(0, _sesionessharedhelper.ordenDelDia)());
        return filas.map(_sesionessharedhelper.mapearSesionDto);
    }
    async ultimosTemasDocente(docenteId, antesDeFecha, limite = 30) {
        const filas = await this.db.select({
            cursoNombre: _schema.cursos.nombre,
            seccionNombre: (0, _drizzleorm.sql)`${_schema.grados.numero} || '.° ' || ${_schema.secciones.nombre}`,
            tema: _schema.sesionesClase.tema
        }).from(_schema.sesionesClase).innerJoin(_schema.horarios, (0, _drizzleorm.eq)(_schema.horarios.id, _schema.sesionesClase.horarioId)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.horarios.seccionId)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.grados.id, _schema.secciones.gradoId)).innerJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.cursosSeccion.id, _schema.horarios.cursoSeccionId)).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursos.id, _schema.cursosSeccion.cursoId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.sesionesClase.docenteId, docenteId), (0, _drizzleorm.sql)`${_schema.sesionesClase.fecha} < ${antesDeFecha}`, (0, _drizzleorm.isNotNull)(_schema.sesionesClase.tema), (0, _drizzleorm.sql)`BTRIM(${_schema.sesionesClase.tema}) <> ''`)).orderBy((0, _drizzleorm.desc)(_schema.sesionesClase.fecha), (0, _drizzleorm.desc)(_schema.sesionesClase.horaInicioPlan)).limit(limite);
        const agrupados = new Map();
        for (const fila of filas){
            const tema = fila.tema?.trim();
            if (!tema) continue;
            const clave = `${fila.cursoNombre}::${fila.seccionNombre}`;
            let grupo = agrupados.get(clave);
            if (!grupo) {
                grupo = {
                    cursoNombre: fila.cursoNombre,
                    seccionNombre: fila.seccionNombre,
                    temas: []
                };
                agrupados.set(clave, grupo);
            }
            if (grupo.temas.length < 5 && !grupo.temas.includes(tema)) grupo.temas.push(tema);
        }
        return [
            ...agrupados.values()
        ];
    }
    async cursoSeccionDeSesion(sesionId) {
        const [fila] = await this.db.select({
            cursoSeccionId: _schema.horarios.cursoSeccionId
        }).from(_schema.sesionesClase).innerJoin(_schema.horarios, (0, _drizzleorm.eq)(_schema.horarios.id, _schema.sesionesClase.horarioId)).where((0, _drizzleorm.eq)(_schema.sesionesClase.id, sesionId)).limit(1);
        return fila?.cursoSeccionId ?? null;
    }
    async usuariosConRol(nombresRol) {
        const filas = await this.db.selectDistinct({
            id: _schema.usuarios.id
        }).from(_schema.usuarios).innerJoin(_schema.usuarioRoles, (0, _drizzleorm.eq)(_schema.usuarioRoles.usuarioId, _schema.usuarios.id)).innerJoin(_schema.roles, (0, _drizzleorm.eq)(_schema.roles.id, _schema.usuarioRoles.rolId)).where((0, _drizzleorm.and)((0, _drizzleorm.inArray)(_schema.roles.nombre, [
            ...nombresRol
        ]), (0, _drizzleorm.eq)(_schema.usuarioRoles.vigente, true), (0, _drizzleorm.isNull)(_schema.usuarios.eliminadoEn), (0, _drizzleorm.eq)(_schema.usuarios.estado, "activo")));
        return filas.map((f)=>f.id);
    }
    async docenteDePersona(personaId) {
        const [fila] = await this.db.select({
            id: _schema.docentes.id,
            activo: (0, _drizzleorm.sql)`${_schema.docentes.estado} = 'activo' AND ${_schema.docentes.eliminadoEn} IS NULL`
        }).from(_schema.docentes).where((0, _drizzleorm.eq)(_schema.docentes.personaId, personaId)).limit(1);
        return fila ?? null;
    }
    async docenteActivo(docenteId) {
        const [fila] = await this.db.select({
            id: _schema.docentes.id
        }).from(_schema.docentes).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.docentes.id, docenteId), (0, _drizzleorm.eq)(_schema.docentes.estado, "activo"), (0, _drizzleorm.sql)`${_schema.docentes.eliminadoEn} IS NULL`)).limit(1);
        return Boolean(fila);
    }
    async valoresVariables(codigos) {
        const filas = await this.db.select({
            codigo: _schema.variablesSistema.codigo,
            valor: _schema.variablesSistema.valor
        }).from(_schema.variablesSistema).where((0, _drizzleorm.and)((0, _drizzleorm.inArray)(_schema.variablesSistema.codigo, [
            ...codigos
        ]), (0, _drizzleorm.eq)(_schema.variablesSistema.vigente, true)));
        return new Map(filas.map((f)=>[
                f.codigo,
                f.valor
            ]));
    }
    constructor(db){
        this.db = db;
    }
};
SesionesLecturaRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], SesionesLecturaRepository);

//# sourceMappingURL=sesiones-lectura.repository.js.map