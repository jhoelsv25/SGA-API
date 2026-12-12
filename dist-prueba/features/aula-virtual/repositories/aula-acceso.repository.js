"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AulaAccesoRepository", {
    enumerable: true,
    get: function() {
        return AulaAccesoRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _pgcore = require("drizzle-orm/pg-core");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
const _aulasharedhelper = require("./aula-shared.helper");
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
/**
 * Repositorio especializado en contexto de cursos, períodos, variables de sistema
 * y verificación de permisos de acceso (docente, estudiante, apoderado y directivos).
 */ const hijo = (0, _pgcore.alias)(_schema.personas, "hijo");
let AulaAccesoRepository = class AulaAccesoRepository {
    async findDocenteIdPorPersona(personaId) {
        const [fila] = await this.db.select({
            id: _schema.docentes.id
        }).from(_schema.docentes).where((0, _drizzleorm.eq)(_schema.docentes.personaId, personaId)).limit(1);
        return fila?.id ?? null;
    }
    async findCurso(cursoSeccionId) {
        const [fila] = await this.db.select({
            id: _schema.cursosSeccion.id,
            docenteId: _schema.cursosSeccion.docenteId,
            seccionId: _schema.cursosSeccion.seccionId,
            anioAcademicoId: _schema.secciones.anioAcademicoId,
            cursoNombre: _schema.cursos.nombre,
            seccionNombre: _aulasharedhelper.seccionNombreSql
        }).from(_schema.cursosSeccion).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursos.id, _schema.cursosSeccion.cursoId)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.cursosSeccion.seccionId)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.grados.id, _schema.secciones.gradoId)).where((0, _drizzleorm.eq)(_schema.cursosSeccion.id, cursoSeccionId)).limit(1);
        return fila ?? null;
    }
    async findPeriodo(periodoId) {
        const [fila] = await this.db.select({
            id: _schema.periodosAcademicos.id,
            anioAcademicoId: _schema.periodosAcademicos.anioAcademicoId,
            nombre: _schema.periodosAcademicos.nombre,
            fechaInicio: _schema.periodosAcademicos.fechaInicio,
            fechaFin: _schema.periodosAcademicos.fechaFin,
            estado: _cierrebimestresql.estadoParaModificarSql
        }).from(_schema.periodosAcademicos).where((0, _drizzleorm.eq)(_schema.periodosAcademicos.id, periodoId)).limit(1);
        return fila ?? null;
    }
    async findPeriodoEnCurso(anioAcademicoId) {
        const [fila] = await this.db.select({
            id: _schema.periodosAcademicos.id,
            anioAcademicoId: _schema.periodosAcademicos.anioAcademicoId,
            nombre: _schema.periodosAcademicos.nombre,
            fechaInicio: _schema.periodosAcademicos.fechaInicio,
            fechaFin: _schema.periodosAcademicos.fechaFin,
            estado: _schema.periodosAcademicos.estado
        }).from(_schema.periodosAcademicos).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.periodosAcademicos.anioAcademicoId, anioAcademicoId), (0, _drizzleorm.eq)(_schema.periodosAcademicos.estado, "en_curso"))).limit(1);
        return fila ?? null;
    }
    async leerVariableEntera(codigo, porDefecto) {
        const [fila] = await this.db.select({
            valor: _schema.variablesSistema.valor
        }).from(_schema.variablesSistema).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.variablesSistema.codigo, codigo), (0, _drizzleorm.eq)(_schema.variablesSistema.vigente, true))).limit(1);
        const numero = fila ? Number(fila.valor) : Number.NaN;
        return Number.isFinite(numero) ? numero : porDefecto;
    }
    async cursosDelDocente(docenteId, anioAcademicoId) {
        return this.db.select({
            cursoSeccionId: _schema.cursosSeccion.id,
            cursoNombre: _schema.cursos.nombre,
            seccionNombre: _aulasharedhelper.seccionNombreSql,
            docenteNombre: (0, _aulasharedhelper.nombreSql)(_schema.personas),
            colorHex: _schema.cursos.colorHex,
            areaCurricular: _schema.cursos.areaCurricular,
            gradoNombre: _schema.grados.nombre,
            totalEstudiantes: _aulasharedhelper.totalEstudiantesSeccionSql
        }).from(_schema.cursosSeccion).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursos.id, _schema.cursosSeccion.cursoId)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.cursosSeccion.seccionId)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.grados.id, _schema.secciones.gradoId)).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.docentes.id, _schema.cursosSeccion.docenteId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.docentes.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.cursosSeccion.docenteId, docenteId), (0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, anioAcademicoId))).orderBy((0, _drizzleorm.asc)(_schema.grados.numero), (0, _drizzleorm.asc)(_schema.secciones.nombre), (0, _drizzleorm.asc)(_schema.cursos.nombre));
    }
    /** Secciones donde el docente tiene cursos asignados en el año lectivo, agrupando sus cursos. */ async seccionesDelDocente(docenteId, anioAcademicoId) {
        const filas = await this.db.select({
            seccionId: _schema.secciones.id,
            seccionNombre: _aulasharedhelper.seccionNombreSql,
            gradoNombre: _schema.grados.nombre,
            cursoSeccionId: _schema.cursosSeccion.id,
            cursoNombre: _schema.cursos.nombre
        }).from(_schema.cursosSeccion).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursos.id, _schema.cursosSeccion.cursoId)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.cursosSeccion.seccionId)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.grados.id, _schema.secciones.gradoId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.cursosSeccion.docenteId, docenteId), (0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, anioAcademicoId))).orderBy((0, _drizzleorm.asc)(_schema.grados.numero), (0, _drizzleorm.asc)(_schema.secciones.nombre), (0, _drizzleorm.asc)(_schema.cursos.nombre));
        const mapa = new Map();
        for (const fila of filas){
            const actual = mapa.get(fila.seccionId) ?? {
                seccionId: fila.seccionId,
                seccionNombre: fila.seccionNombre,
                gradoNombre: fila.gradoNombre,
                cursos: []
            };
            actual.cursos.push({
                cursoSeccionId: fila.cursoSeccionId,
                cursoNombre: fila.cursoNombre
            });
            mapa.set(fila.seccionId, actual);
        }
        return [
            ...mapa.values()
        ];
    }
    async cursosDelEstudiante(personaId, anioAcademicoId) {
        return this.db.select({
            cursoSeccionId: _schema.cursosSeccion.id,
            cursoNombre: _schema.cursos.nombre,
            seccionNombre: _aulasharedhelper.seccionNombreSql,
            docenteNombre: _aulasharedhelper.docentePersonaSql,
            colorHex: _schema.cursos.colorHex,
            areaCurricular: _schema.cursos.areaCurricular,
            gradoNombre: _schema.grados.nombre,
            totalEstudiantes: _aulasharedhelper.totalEstudiantesSeccionSql
        }).from(_schema.matriculas).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.estudiantes.id, _schema.matriculas.estudianteId)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.matriculas.seccionId)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.grados.id, _schema.secciones.gradoId)).innerJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.cursosSeccion.seccionId, _schema.secciones.id)).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursos.id, _schema.cursosSeccion.cursoId)).where((0, _drizzleorm.and)((0, _drizzleorm.or)((0, _drizzleorm.eq)(_schema.estudiantes.personaId, personaId), (0, _drizzleorm.eq)(_schema.estudiantes.id, personaId)), (0, _drizzleorm.eq)(_schema.matriculas.anioAcademicoId, anioAcademicoId), (0, _drizzleorm.inArray)(_schema.matriculas.estado, [
            "matriculado",
            "vigente"
        ]))).orderBy((0, _drizzleorm.asc)(_schema.cursos.nombre));
    }
    async estudianteTieneMatriculaEnSeccion(personaId, seccionId) {
        const [fila] = await this.db.select({
            id: _schema.matriculas.id
        }).from(_schema.matriculas).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.estudiantes.id, _schema.matriculas.estudianteId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.estudiantes.personaId, personaId), (0, _drizzleorm.eq)(_schema.matriculas.seccionId, seccionId), (0, _drizzleorm.inArray)(_schema.matriculas.estado, [
            "matriculado",
            "vigente"
        ]))).limit(1);
        return Boolean(fila);
    }
    async cursosDelAnio(anioAcademicoId) {
        return this.db.select({
            cursoSeccionId: _schema.cursosSeccion.id,
            cursoNombre: _schema.cursos.nombre,
            seccionNombre: _aulasharedhelper.seccionNombreSql,
            docenteNombre: _aulasharedhelper.docentePersonaSql,
            colorHex: _schema.cursos.colorHex,
            areaCurricular: _schema.cursos.areaCurricular,
            gradoNombre: _schema.grados.nombre,
            totalEstudiantes: _aulasharedhelper.totalEstudiantesSeccionSql
        }).from(_schema.cursosSeccion).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursos.id, _schema.cursosSeccion.cursoId)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.cursosSeccion.seccionId)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.grados.id, _schema.secciones.gradoId)).where((0, _drizzleorm.eq)(_schema.secciones.anioAcademicoId, anioAcademicoId)).orderBy((0, _drizzleorm.asc)(_schema.grados.numero), (0, _drizzleorm.asc)(_schema.secciones.nombre), (0, _drizzleorm.asc)(_schema.cursos.nombre));
    }
    async cursosDelApoderado(apoderadoPersonaId, anioAcademicoId) {
        const filas = await this.db.select({
            cursoSeccionId: _schema.cursosSeccion.id,
            cursoNombre: _schema.cursos.nombre,
            seccionNombre: _aulasharedhelper.seccionNombreSql,
            docenteNombre: _aulasharedhelper.docentePersonaSql,
            colorHex: _schema.cursos.colorHex,
            areaCurricular: _schema.cursos.areaCurricular,
            gradoNombre: _schema.grados.nombre,
            totalEstudiantes: _aulasharedhelper.totalEstudiantesSeccionSql,
            estudianteId: _schema.estudiantes.id,
            estudianteNombre: (0, _drizzleorm.sql)`concat(${hijo.apellidoPaterno}, ' ', ${hijo.apellidoMaterno}, ', ', ${hijo.nombres})`
        }).from(_schema.estudianteApoderados).innerJoin(_schema.apoderados, (0, _drizzleorm.eq)(_schema.apoderados.id, _schema.estudianteApoderados.apoderadoId)).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.estudiantes.id, _schema.estudianteApoderados.estudianteId)).innerJoin(hijo, (0, _drizzleorm.eq)(hijo.id, _schema.estudiantes.personaId)).innerJoin(_schema.matriculas, (0, _drizzleorm.eq)(_schema.matriculas.estudianteId, _schema.estudiantes.id)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.matriculas.seccionId)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.grados.id, _schema.secciones.gradoId)).innerJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.cursosSeccion.seccionId, _schema.secciones.id)).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursos.id, _schema.cursosSeccion.cursoId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.apoderados.personaId, apoderadoPersonaId), (0, _drizzleorm.isNull)(_schema.apoderados.eliminadoEn), (0, _drizzleorm.eq)(_schema.matriculas.anioAcademicoId, anioAcademicoId), (0, _drizzleorm.inArray)(_schema.matriculas.estado, [
            "matriculado",
            "vigente"
        ]))).orderBy((0, _drizzleorm.asc)(_schema.grados.numero), (0, _drizzleorm.asc)(_schema.secciones.nombre), (0, _drizzleorm.asc)(_schema.cursos.nombre));
        // Hermanos en la misma sección comparten el curso: sale una vez, con ambos
        const porCurso = new Map();
        for (const { estudianteId, estudianteNombre, ...fila } of filas){
            const curso = porCurso.get(fila.cursoSeccionId) ?? {
                ...fila,
                hijos: []
            };
            curso.hijos?.push({
                estudianteId,
                nombreCompleto: estudianteNombre
            });
            porCurso.set(fila.cursoSeccionId, curso);
        }
        return [
            ...porCurso.values()
        ];
    }
    /** Bloques horarios de clase de un día ISO (1..7) agrupados por curso-sección, fusionando bloques contiguos. */ async horariosHoyPorCursos(cursoSeccionIds, diaSemana) {
        const resultado = new Map();
        if (cursoSeccionIds.length === 0) return resultado;
        const filas = await this.db.select({
            cursoSeccionId: _schema.horarios.cursoSeccionId,
            horaInicio: (0, _drizzleorm.sql)`to_char(${_schema.horarios.horaInicio}, 'HH24:MI')`,
            horaFin: (0, _drizzleorm.sql)`to_char(${_schema.horarios.horaFin}, 'HH24:MI')`
        }).from(_schema.horarios).where((0, _drizzleorm.and)((0, _drizzleorm.inArray)(_schema.horarios.cursoSeccionId, cursoSeccionIds), (0, _drizzleorm.eq)(_schema.horarios.diaSemana, diaSemana), (0, _drizzleorm.eq)(_schema.horarios.tipoBloque, "clase"))).orderBy((0, _drizzleorm.asc)(_schema.horarios.horaInicio));
        for (const f of filas){
            if (!f.cursoSeccionId) continue;
            const lista = resultado.get(f.cursoSeccionId) ?? [];
            const ultimo = lista.at(-1);
            if (ultimo && ultimo.horaFin === f.horaInicio) {
                ultimo.horaFin = f.horaFin;
            } else {
                lista.push({
                    horaInicio: f.horaInicio,
                    horaFin: f.horaFin
                });
            }
            resultado.set(f.cursoSeccionId, lista);
        }
        return resultado;
    }
    async apoderadoTieneHijoEnSeccion(apoderadoPersonaId, seccionId) {
        const [fila] = await this.db.select({
            id: _schema.matriculas.id
        }).from(_schema.estudianteApoderados).innerJoin(_schema.apoderados, (0, _drizzleorm.eq)(_schema.apoderados.id, _schema.estudianteApoderados.apoderadoId)).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.estudiantes.id, _schema.estudianteApoderados.estudianteId)).innerJoin(_schema.matriculas, (0, _drizzleorm.eq)(_schema.matriculas.estudianteId, _schema.estudiantes.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.apoderados.personaId, apoderadoPersonaId), (0, _drizzleorm.isNull)(_schema.apoderados.eliminadoEn), (0, _drizzleorm.eq)(_schema.matriculas.seccionId, seccionId), (0, _drizzleorm.inArray)(_schema.matriculas.estado, [
            "matriculado",
            "vigente"
        ]))).limit(1);
        return Boolean(fila);
    }
    async esApoderadoDeEstudiante(apoderadoPersonaId, estudiantePersonaIdOId) {
        const [fila] = await this.db.select({
            estudianteId: _schema.estudiantes.id
        }).from(_schema.estudianteApoderados).innerJoin(_schema.apoderados, (0, _drizzleorm.eq)(_schema.apoderados.id, _schema.estudianteApoderados.apoderadoId)).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.estudiantes.id, _schema.estudianteApoderados.estudianteId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.apoderados.personaId, apoderadoPersonaId), (0, _drizzleorm.isNull)(_schema.apoderados.eliminadoEn), (0, _drizzleorm.or)((0, _drizzleorm.eq)(_schema.estudiantes.personaId, estudiantePersonaIdOId), (0, _drizzleorm.eq)(_schema.estudiantes.id, estudiantePersonaIdOId)))).limit(1);
        return Boolean(fila);
    }
    async estudiantesDeApoderadoEnSeccion(apoderadoPersonaId, seccionId) {
        return this.db.select({
            estudianteId: _schema.estudiantes.id,
            personaId: _schema.personas.id,
            matriculaId: _schema.matriculas.id,
            nombreCompleto: (0, _aulasharedhelper.nombreSql)(_schema.personas)
        }).from(_schema.estudianteApoderados).innerJoin(_schema.apoderados, (0, _drizzleorm.eq)(_schema.apoderados.id, _schema.estudianteApoderados.apoderadoId)).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.estudiantes.id, _schema.estudianteApoderados.estudianteId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.estudiantes.personaId)).innerJoin(_schema.matriculas, (0, _drizzleorm.eq)(_schema.matriculas.estudianteId, _schema.estudiantes.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.apoderados.personaId, apoderadoPersonaId), (0, _drizzleorm.isNull)(_schema.apoderados.eliminadoEn), (0, _drizzleorm.eq)(_schema.matriculas.seccionId, seccionId), (0, _drizzleorm.inArray)(_schema.matriculas.estado, [
            "matriculado",
            "vigente"
        ]))).orderBy((0, _drizzleorm.asc)(_schema.personas.apellidoPaterno), (0, _drizzleorm.asc)(_schema.personas.nombres));
    }
    /** Estudiantes con matrícula activa en el año lectivo vinculados al apoderado. */ async hijosDelApoderado(apoderadoPersonaId, anioAcademicoId) {
        const filas = await this.db.select({
            estudianteId: _schema.estudiantes.id,
            personaId: _schema.personas.id,
            codigo: _schema.estudiantes.codigo,
            nombreCompleto: (0, _aulasharedhelper.nombreSql)(_schema.personas),
            seccionNombre: _aulasharedhelper.seccionNombreSql,
            gradoNombre: _schema.grados.nombre
        }).from(_schema.estudianteApoderados).innerJoin(_schema.apoderados, (0, _drizzleorm.eq)(_schema.apoderados.id, _schema.estudianteApoderados.apoderadoId)).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.estudiantes.id, _schema.estudianteApoderados.estudianteId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.estudiantes.personaId)).innerJoin(_schema.matriculas, (0, _drizzleorm.eq)(_schema.matriculas.estudianteId, _schema.estudiantes.id)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.matriculas.seccionId)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.grados.id, _schema.secciones.gradoId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.apoderados.personaId, apoderadoPersonaId), (0, _drizzleorm.isNull)(_schema.apoderados.eliminadoEn), (0, _drizzleorm.eq)(_schema.matriculas.anioAcademicoId, anioAcademicoId), (0, _drizzleorm.inArray)(_schema.matriculas.estado, [
            "matriculado",
            "vigente"
        ]))).orderBy((0, _drizzleorm.asc)(_schema.grados.numero), (0, _drizzleorm.asc)(_schema.personas.apellidoPaterno), (0, _drizzleorm.asc)(_schema.personas.nombres));
        const vistos = new Set();
        return filas.filter((fila)=>{
            if (vistos.has(fila.estudianteId)) return false;
            vistos.add(fila.estudianteId);
            return true;
        });
    }
    /** Estudiantes con matrícula activa en la sección, alertas pedagógicas/médicas y apoderados. */ async estudiantesDeSeccion(seccionId) {
        const filas = await this.db.select({
            estudianteId: _schema.estudiantes.id,
            matriculaId: _schema.matriculas.id,
            codigo: _schema.estudiantes.codigo,
            numeroDocumento: _schema.personas.numeroDocumento,
            nombreCompleto: (0, _aulasharedhelper.nombreSql)(_schema.personas),
            fechaNacimiento: _schema.personas.fechaNacimiento,
            fotoUrl: _schema.personas.fotoUrl,
            correo: _schema.personas.correo,
            celular: _schema.personas.celular,
            estadoMatricula: _schema.matriculas.estado,
            tieneDiscapacidad: _schema.estudiantes.tieneDiscapacidad,
            detalleDiscapacidad: _schema.estudiantes.detalleDiscapacidad,
            alergias: _schema.estudiantes.alergias,
            condicionesMedicas: _schema.estudiantes.condicionesMedicas,
            grupoSanguineo: _schema.estudiantes.grupoSanguineo
        }).from(_schema.matriculas).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.estudiantes.id, _schema.matriculas.estudianteId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.estudiantes.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.seccionId, seccionId), (0, _drizzleorm.inArray)(_schema.matriculas.estado, [
            "matriculado",
            "vigente"
        ]), (0, _drizzleorm.isNull)(_schema.estudiantes.eliminadoEn), (0, _drizzleorm.isNull)(_schema.personas.eliminadoEn))).orderBy((0, _drizzleorm.asc)(_schema.personas.apellidoPaterno), (0, _drizzleorm.asc)(_schema.personas.apellidoMaterno), (0, _drizzleorm.asc)(_schema.personas.nombres));
        if (filas.length === 0) return [];
        const estudianteIds = filas.map((f)=>f.estudianteId);
        const apoderadosFilas = await this.db.select({
            estudianteId: _schema.estudianteApoderados.estudianteId,
            esPrincipal: _schema.estudianteApoderados.esPrincipal,
            contactoEmergencia: _schema.estudianteApoderados.contactoEmergencia,
            parentesco: _schema.estudianteApoderados.parentesco,
            nombreCompleto: (0, _aulasharedhelper.nombreSql)(_schema.personas),
            telefono: _schema.personas.telefono,
            celular: _schema.personas.celular
        }).from(_schema.estudianteApoderados).innerJoin(_schema.apoderados, (0, _drizzleorm.eq)(_schema.apoderados.id, _schema.estudianteApoderados.apoderadoId)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.personas.id, _schema.apoderados.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.inArray)(_schema.estudianteApoderados.estudianteId, estudianteIds), (0, _drizzleorm.isNull)(_schema.apoderados.eliminadoEn), (0, _drizzleorm.isNull)(_schema.personas.eliminadoEn))).orderBy((0, _drizzleorm.desc)(_schema.estudianteApoderados.esPrincipal), (0, _drizzleorm.asc)(_schema.estudianteApoderados.creadoEn));
        const mapaApoderados = new Map();
        for (const ap of apoderadosFilas){
            const lista = mapaApoderados.get(ap.estudianteId) ?? [];
            lista.push({
                nombreCompleto: ap.nombreCompleto,
                parentesco: ap.parentesco,
                telefono: ap.telefono,
                celular: ap.celular,
                esPrincipal: ap.esPrincipal,
                contactoEmergencia: ap.contactoEmergencia
            });
            mapaApoderados.set(ap.estudianteId, lista);
        }
        return filas.map((fila)=>{
            const listaApoderados = mapaApoderados.get(fila.estudianteId) ?? [];
            return {
                ...fila,
                apoderadoPrincipal: listaApoderados[0] ?? null,
                apoderados: listaApoderados
            };
        });
    }
    async usuariosConRol(nombresRol) {
        const filas = await this.db.selectDistinct({
            id: _schema.usuarios.id
        }).from(_schema.usuarios).innerJoin(_schema.usuarioRoles, (0, _drizzleorm.eq)(_schema.usuarioRoles.usuarioId, _schema.usuarios.id)).innerJoin(_schema.roles, (0, _drizzleorm.eq)(_schema.roles.id, _schema.usuarioRoles.rolId)).where((0, _drizzleorm.and)((0, _drizzleorm.inArray)(_schema.roles.nombre, [
            ...nombresRol
        ]), (0, _drizzleorm.eq)(_schema.usuarioRoles.vigente, true), (0, _drizzleorm.isNull)(_schema.usuarios.eliminadoEn), (0, _drizzleorm.eq)(_schema.usuarios.estado, "activo")));
        return filas.map((fila)=>fila.id);
    }
    async usuariosEstudiantesDeSeccion(seccionId, anioAcademicoId) {
        const filas = await this.db.selectDistinct({
            id: _schema.usuarios.id
        }).from(_schema.matriculas).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.estudiantes.id, _schema.matriculas.estudianteId)).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.estudiantes.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.seccionId, seccionId), (0, _drizzleorm.eq)(_schema.matriculas.anioAcademicoId, anioAcademicoId), (0, _drizzleorm.eq)(_schema.matriculas.estado, "matriculado"), (0, _drizzleorm.isNull)(_schema.usuarios.eliminadoEn)));
        return filas.map((fila)=>fila.id);
    }
    /** Usuarios de la sección que hoy pueden entrar al aula (los retirados quedan fuera). */ async usuariosConMatriculaActiva(seccionId) {
        const filas = await this.db.selectDistinct({
            id: _schema.usuarios.id
        }).from(_schema.matriculas).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.estudiantes.id, _schema.matriculas.estudianteId)).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.estudiantes.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.seccionId, seccionId), (0, _drizzleorm.inArray)(_schema.matriculas.estado, [
            "matriculado",
            "vigente"
        ]), (0, _drizzleorm.isNull)(_schema.usuarios.eliminadoEn)));
        return filas.map((fila)=>fila.id);
    }
    async obtenerAnioPorCursoSeccion(cursoSeccionId) {
        const [fila] = await this.db.select({
            id: _schema.aniosAcademicos.id,
            anio: _schema.aniosAcademicos.anio,
            estado: _schema.aniosAcademicos.estado
        }).from(_schema.cursosSeccion).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.cursosSeccion.seccionId)).innerJoin(_schema.aniosAcademicos, (0, _drizzleorm.eq)(_schema.aniosAcademicos.id, _schema.secciones.anioAcademicoId)).where((0, _drizzleorm.eq)(_schema.cursosSeccion.id, cursoSeccionId)).limit(1);
        return fila ?? null;
    }
    async obtenerDocenteUsuarioId(cursoSeccionId) {
        const [fila] = await this.db.select({
            usuarioId: _schema.usuarios.id
        }).from(_schema.cursosSeccion).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.docentes.id, _schema.cursosSeccion.docenteId)).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.docentes.personaId)).where((0, _drizzleorm.eq)(_schema.cursosSeccion.id, cursoSeccionId)).limit(1);
        return fila?.usuarioId ?? null;
    }
    async obtenerMatriculaActivaEstudiante(personaId, seccionId) {
        const [fila] = await this.db.select({
            id: _schema.matriculas.id,
            estudianteId: _schema.estudiantes.id
        }).from(_schema.matriculas).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.estudiantes.id, _schema.matriculas.estudianteId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.estudiantes.personaId, personaId), (0, _drizzleorm.eq)(_schema.matriculas.seccionId, seccionId), (0, _drizzleorm.inArray)(_schema.matriculas.estado, [
            "matriculado",
            "vigente"
        ]))).limit(1);
        return fila ?? null;
    }
    constructor(db){
        this.db = db;
    }
};
AulaAccesoRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], AulaAccesoRepository);

//# sourceMappingURL=aula-acceso.repository.js.map