"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "HorariosBloquesRepository", {
    enumerable: true,
    get: function() {
        return HorariosBloquesRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
const _utils = require("../utils");
const _bloquequeryhelper = require("./bloque-query.helper");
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
let HorariosBloquesRepository = class HorariosBloquesRepository {
    consultaBaseBloques() {
        return this.db.select(_bloquequeryhelper.SELECT_BLOQUE_HORARIO).from(_schema.horarios).leftJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.horarios.cursoSeccionId, _schema.cursosSeccion.id)).leftJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursosSeccion.cursoId, _schema.cursos.id)).leftJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.cursosSeccion.docenteId, _schema.docentes.id)).leftJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.docentes.personaId, _schema.personas.id));
    }
    async findBySeccion(seccionId) {
        const filas = await this.consultaBaseBloques().where((0, _drizzleorm.eq)(_schema.horarios.seccionId, seccionId)).orderBy((0, _drizzleorm.asc)(_schema.horarios.diaSemana), (0, _drizzleorm.asc)(_schema.horarios.horaInicio));
        return filas.map((fila)=>(0, _bloquequeryhelper.mapearFilaABloqueResponse)(fila));
    }
    async findById(id) {
        const filas = await this.consultaBaseBloques().where((0, _drizzleorm.eq)(_schema.horarios.id, id)).limit(1);
        if (filas.length === 0) {
            return null;
        }
        return (0, _bloquequeryhelper.mapearFilaABloqueResponse)(filas[0]);
    }
    async findSolapados(seccionId, dia, inicio, fin, exceptoId) {
        const condiciones = [
            (0, _drizzleorm.eq)(_schema.horarios.seccionId, seccionId),
            (0, _drizzleorm.eq)(_schema.horarios.diaSemana, dia),
            (0, _drizzleorm.sql)`${_schema.horarios.horaInicio} < ${fin}::time`,
            (0, _drizzleorm.sql)`${_schema.horarios.horaFin} > ${inicio}::time`
        ];
        if (exceptoId) {
            condiciones.push((0, _drizzleorm.ne)(_schema.horarios.id, exceptoId));
        }
        const filas = await this.consultaBaseBloques().where((0, _drizzleorm.and)(...condiciones));
        return filas.map((fila)=>(0, _bloquequeryhelper.mapearFilaABloqueResponse)(fila));
    }
    async findCruceDocente(anioId, docenteIdOCursoSeccionId, dia, inicio, fin, exceptoSeccionId) {
        let docenteId = docenteIdOCursoSeccionId;
        const cs = await this.db.select({
            docenteId: _schema.cursosSeccion.docenteId
        }).from(_schema.cursosSeccion).where((0, _drizzleorm.eq)(_schema.cursosSeccion.id, docenteIdOCursoSeccionId)).limit(1);
        if (cs.length > 0 && cs[0].docenteId) {
            docenteId = cs[0].docenteId;
        }
        if (!docenteId) {
            return null;
        }
        const condiciones = [
            (0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, anioId),
            (0, _drizzleorm.eq)(_schema.cursosSeccion.docenteId, docenteId),
            (0, _drizzleorm.eq)(_schema.horarios.diaSemana, dia),
            (0, _drizzleorm.sql)`${_schema.horarios.horaInicio} < ${fin}::time`,
            (0, _drizzleorm.sql)`${_schema.horarios.horaFin} > ${inicio}::time`
        ];
        if (exceptoSeccionId) {
            condiciones.push((0, _drizzleorm.ne)(_schema.secciones.id, exceptoSeccionId));
        }
        const filas = await this.db.select({
            docenteNombres: _schema.personas.nombres,
            docenteApellidoPaterno: _schema.personas.apellidoPaterno,
            docenteApellidoMaterno: _schema.personas.apellidoMaterno,
            gradoNumero: _schema.grados.numero,
            seccionNombre: _schema.secciones.nombre,
            diaSemana: _schema.horarios.diaSemana,
            horaInicio: _schema.horarios.horaInicio,
            horaFin: _schema.horarios.horaFin
        }).from(_schema.horarios).innerJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.horarios.cursoSeccionId, _schema.cursosSeccion.id)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.horarios.seccionId, _schema.secciones.id)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.secciones.gradoId, _schema.grados.id)).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.cursosSeccion.docenteId, _schema.docentes.id)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.docentes.personaId, _schema.personas.id)).where((0, _drizzleorm.and)(...condiciones)).limit(1);
        if (filas.length === 0) {
            return null;
        }
        const f = filas[0];
        const docenteNombre = [
            f.docenteNombres,
            f.docenteApellidoPaterno,
            f.docenteApellidoMaterno
        ].filter(Boolean).join(" ");
        return {
            docenteNombre,
            gradoNumero: f.gradoNumero,
            seccionNombre: f.seccionNombre,
            diaSemana: f.diaSemana,
            horaInicio: (0, _utils.normalizarHora)(f.horaInicio),
            horaFin: (0, _utils.normalizarHora)(f.horaFin)
        };
    }
    async create(data) {
        const [nuevo] = await this.db.insert(_schema.horarios).values({
            seccionId: data.seccionId,
            cursoSeccionId: data.tipoBloque === "receso" ? null : data.cursoSeccionId ?? null,
            diaSemana: data.diaSemana,
            horaInicio: data.horaInicio,
            horaFin: data.horaFin,
            tipoBloque: data.tipoBloque,
            aula: data.aula ?? null
        }).returning({
            id: _schema.horarios.id
        });
        const bloque = await this.findById(nuevo.id);
        if (!bloque) {
            throw new _common.InternalServerErrorException("No se pudo recuperar el bloque de horario recién registrado.");
        }
        return bloque;
    }
    async crearLote(seccionId, bloques, reemplazarExistentes) {
        await this.db.transaction(async (tx)=>{
            if (reemplazarExistentes) {
                const existentes = await tx.select({
                    id: _schema.horarios.id
                }).from(_schema.horarios).where((0, _drizzleorm.eq)(_schema.horarios.seccionId, seccionId));
                if (existentes.length > 0) {
                    const ids = existentes.map((e)=>e.id);
                    const [conSesion] = await tx.select({
                        id: _schema.sesionesClase.id
                    }).from(_schema.sesionesClase).where((0, _drizzleorm.inArray)(_schema.sesionesClase.horarioId, ids)).limit(1);
                    if (conSesion) {
                        throw new _common.ConflictException("No se puede reemplazar el horario porque ya existen sesiones de clase registradas.");
                    }
                    await tx.delete(_schema.horarios).where((0, _drizzleorm.eq)(_schema.horarios.seccionId, seccionId));
                }
            }
            await tx.insert(_schema.horarios).values(bloques.map((data)=>({
                    seccionId: data.seccionId,
                    cursoSeccionId: data.tipoBloque === "receso" ? null : data.cursoSeccionId ?? null,
                    diaSemana: data.diaSemana,
                    horaInicio: data.horaInicio,
                    horaFin: data.horaFin,
                    tipoBloque: data.tipoBloque,
                    aula: data.aula ?? null
                })));
        });
        return this.findBySeccion(seccionId);
    }
    async update(id, data) {
        const valoresActualizar = {
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        };
        if (data.diaSemana !== undefined) valoresActualizar.diaSemana = data.diaSemana;
        if (data.horaInicio !== undefined) valoresActualizar.horaInicio = data.horaInicio;
        if (data.horaFin !== undefined) valoresActualizar.horaFin = data.horaFin;
        if (data.tipoBloque !== undefined) valoresActualizar.tipoBloque = data.tipoBloque;
        if (data.cursoSeccionId !== undefined) {
            valoresActualizar.cursoSeccionId = data.tipoBloque === "receso" ? null : data.cursoSeccionId;
        }
        if (data.aula !== undefined) valoresActualizar.aula = data.aula;
        await this.db.update(_schema.horarios).set(valoresActualizar).where((0, _drizzleorm.eq)(_schema.horarios.id, id));
        const bloque = await this.findById(id);
        if (!bloque) {
            throw new _common.InternalServerErrorException("No se pudo recuperar el bloque de horario actualizado.");
        }
        return bloque;
    }
    async delete(id) {
        await this.db.delete(_schema.horarios).where((0, _drizzleorm.eq)(_schema.horarios.id, id));
        return true;
    }
    async tieneSesiones(id) {
        const resultado = await this.db.select({
            id: _schema.sesionesClase.id
        }).from(_schema.sesionesClase).where((0, _drizzleorm.eq)(_schema.sesionesClase.horarioId, id)).limit(1);
        return resultado.length > 0;
    }
    constructor(db){
        this.db = db;
    }
};
HorariosBloquesRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], HorariosBloquesRepository);

//# sourceMappingURL=horarios-bloques.repository.js.map