"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SeccionesRepository", {
    enumerable: true,
    get: function() {
        return SeccionesRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
const _utils = require("../utils");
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
let SeccionesRepository = class SeccionesRepository {
    getSeccionesSelect() {
        return {
            id: _schema.secciones.id,
            anioAcademicoId: _schema.secciones.anioAcademicoId,
            gradoId: _schema.secciones.gradoId,
            gradoNumero: _schema.grados.numero,
            gradoNombre: _schema.grados.nombre,
            nombre: _schema.secciones.nombre,
            aula: _schema.secciones.aula,
            vacantes: _schema.secciones.vacantes,
            estado: _schema.secciones.estado,
            tutorId: _schema.docentes.id,
            tutorCodigo: _schema.docentes.codigo,
            tutorPersonaNombres: _schema.personas.nombres,
            tutorPersonaApellidoPaterno: _schema.personas.apellidoPaterno,
            tutorPersonaApellidoMaterno: _schema.personas.apellidoMaterno,
            matriculados: (0, _drizzleorm.sql)`COALESCE((
        SELECT COUNT(*)::int
        FROM ${_schema.matriculas}
        WHERE ${_schema.matriculas.seccionId} = ${_schema.secciones.id}
          AND ${_schema.matriculas.estado} = 'matriculado'
      ), 0)`.mapWith(Number),
            totalCursos: (0, _drizzleorm.sql)`COALESCE((
        SELECT COUNT(*)::int
        FROM ${_schema.cursosSeccion}
        WHERE ${_schema.cursosSeccion.seccionId} = ${_schema.secciones.id}
      ), 0)`.mapWith(Number),
            cursosSinDocente: (0, _drizzleorm.sql)`COALESCE((
        SELECT COUNT(*)::int
        FROM ${_schema.cursosSeccion}
        WHERE ${_schema.cursosSeccion.seccionId} = ${_schema.secciones.id}
          AND ${_schema.cursosSeccion.docenteId} IS NULL
      ), 0)`.mapWith(Number)
        };
    }
    mapearFilaAResponseDto(row) {
        const tutor = row.tutorId && row.tutorCodigo ? {
            id: row.tutorId,
            codigo: row.tutorCodigo,
            nombreCompleto: (0, _utils.formatearNombreCompleto)(row.tutorPersonaNombres, row.tutorPersonaApellidoPaterno, row.tutorPersonaApellidoMaterno)
        } : null;
        return {
            id: row.id,
            anioAcademicoId: row.anioAcademicoId,
            gradoId: row.gradoId,
            gradoNumero: row.gradoNumero,
            gradoNombre: row.gradoNombre,
            nombre: row.nombre,
            aula: row.aula,
            vacantes: row.vacantes,
            estado: row.estado,
            tutor,
            matriculados: row.matriculados,
            totalCursos: row.totalCursos,
            cursosSinDocente: row.cursosSinDocente
        };
    }
    async findById(id) {
        const rows = await this.db.select(this.getSeccionesSelect()).from(_schema.secciones).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.secciones.gradoId, _schema.grados.id)).leftJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.secciones.tutorId, _schema.docentes.id)).leftJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.docentes.personaId, _schema.personas.id)).where((0, _drizzleorm.eq)(_schema.secciones.id, id)).limit(1);
        if (rows.length === 0) return null;
        return this.mapearFilaAResponseDto(rows[0]);
    }
    async findAll(anioId, filtros) {
        const payload = {
            anioAcademicoId: anioId,
            gradoId: filtros?.gradoId ?? null,
            estado: filtros?.estado ?? null
        };
        const result = await this.db.execute((0, _drizzleorm.sql)`
      SELECT fn_consultar_secciones(${JSON.stringify(payload)}::jsonb) AS resultado
    `);
        return result.rows?.[0]?.resultado?.data ?? [];
    }
    async findPorNombre(anioId, gradoId, nombre, exceptoId) {
        const condiciones = [
            (0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, anioId),
            (0, _drizzleorm.eq)(_schema.secciones.gradoId, gradoId),
            (0, _drizzleorm.eq)(_schema.secciones.nombre, nombre)
        ];
        if (exceptoId) {
            condiciones.push((0, _drizzleorm.ne)(_schema.secciones.id, exceptoId));
        }
        const rows = await this.db.select(this.getSeccionesSelect()).from(_schema.secciones).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.secciones.gradoId, _schema.grados.id)).leftJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.secciones.tutorId, _schema.docentes.id)).leftJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.docentes.personaId, _schema.personas.id)).where((0, _drizzleorm.and)(...condiciones)).limit(1);
        if (rows.length === 0) return null;
        return this.mapearFilaAResponseDto(rows[0]);
    }
    async tutorOcupado(anioId, docenteId, exceptoSeccionId) {
        const condiciones = [
            (0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, anioId),
            (0, _drizzleorm.eq)(_schema.secciones.tutorId, docenteId),
            (0, _drizzleorm.eq)(_schema.secciones.estado, "activa")
        ];
        if (exceptoSeccionId) {
            condiciones.push((0, _drizzleorm.ne)(_schema.secciones.id, exceptoSeccionId));
        }
        const rows = await this.db.select({
            id: _schema.secciones.id
        }).from(_schema.secciones).where((0, _drizzleorm.and)(...condiciones)).limit(1);
        return rows.length > 0;
    }
    async contarMatriculadosVigentes(seccionId) {
        const rows = await this.db.select({
            total: (0, _drizzleorm.sql)`COUNT(*)::int`
        }).from(_schema.matriculas).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.seccionId, seccionId), (0, _drizzleorm.eq)(_schema.matriculas.estado, "matriculado")));
        return rows[0]?.total ?? 0;
    }
    async createConCarga(data) {
        return this.db.transaction(async (tx)=>{
            const [nuevaSeccion] = await tx.insert(_schema.secciones).values({
                anioAcademicoId: data.anioAcademicoId,
                gradoId: data.gradoId,
                nombre: data.nombre,
                aula: data.aula ?? null,
                vacantes: data.vacantes,
                tutorId: data.tutorId ?? null,
                estado: "activa"
            }).returning();
            const cursosPlan = await tx.select({
                cursoId: _schema.planEstudios.cursoId
            }).from(_schema.planEstudios).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.planEstudios.cursoId, _schema.cursos.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.planEstudios.gradoId, data.gradoId), (0, _drizzleorm.eq)(_schema.planEstudios.activo, true), (0, _drizzleorm.isNull)(_schema.cursos.eliminadoEn)));
            if (cursosPlan.length > 0) {
                const cargaAcademica = cursosPlan.map((item)=>({
                        seccionId: nuevaSeccion.id,
                        cursoId: item.cursoId,
                        docenteId: null
                    }));
                await tx.insert(_schema.cursosSeccion).values(cargaAcademica);
            }
            const rows = await tx.select(this.getSeccionesSelect()).from(_schema.secciones).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.secciones.gradoId, _schema.grados.id)).leftJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.secciones.tutorId, _schema.docentes.id)).leftJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.docentes.personaId, _schema.personas.id)).where((0, _drizzleorm.eq)(_schema.secciones.id, nuevaSeccion.id)).limit(1);
            if (rows.length === 0) {
                throw new Error("No se pudo recuperar la sección creada en la transacción.");
            }
            return this.mapearFilaAResponseDto(rows[0]);
        });
    }
    async update(id, data) {
        const valoresActualizacion = {
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        };
        if (data.nombre !== undefined) {
            valoresActualizacion.nombre = data.nombre.trim();
        }
        if (data.aula !== undefined) {
            valoresActualizacion.aula = data.aula ? data.aula.trim() : null;
        }
        if (data.vacantes !== undefined) {
            valoresActualizacion.vacantes = data.vacantes;
        }
        if (data.tutorId !== undefined) {
            valoresActualizacion.tutorId = data.tutorId;
        }
        await this.db.update(_schema.secciones).set(valoresActualizacion).where((0, _drizzleorm.eq)(_schema.secciones.id, id));
        const actualizada = await this.findById(id);
        if (!actualizada) {
            throw new Error("No se pudo recuperar la sección actualizada.");
        }
        return actualizada;
    }
    async cerrar(id) {
        await this.db.update(_schema.secciones).set({
            estado: "cerrada",
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.secciones.id, id));
        const cerrada = await this.findById(id);
        if (!cerrada) {
            throw new Error("No se pudo recuperar la sección cerrada.");
        }
        return cerrada;
    }
    constructor(db){
        this.db = db;
    }
};
SeccionesRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], SeccionesRepository);

//# sourceMappingURL=secciones.repository.js.map