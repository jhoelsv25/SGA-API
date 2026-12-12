"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AulaUnidadesService", {
    enumerable: true,
    get: function() {
        return AulaUnidadesService;
    }
});
const _common = require("@nestjs/common");
const _aniolectivo = require("../../../common/anio-lectivo");
const _auditservice = require("../../../common/services/audit.service");
const _aniosservice = require("../../anio-escolar/anios.service");
const _utils = require("../../marcaciones/utils");
const _constants = require("../constants");
const _repositories = require("../repositories");
const _aulacontextohelper = require("./aula-contexto.helper");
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
let AulaUnidadesService = class AulaUnidadesService {
    /** Cursos con aula virtual del usuario: dicta (docente), supervisa (directivo), cursa (estudiante) o acompaña (apoderado). */ async misCursos(usuario) {
        const anioId = await this.ctx.anioDeTrabajo();
        let cursos;
        if (this.ctx.esRolDeSeguimiento(usuario)) {
            cursos = await this.repository.cursosDelAnio(anioId);
        } else if (usuario.role === "Apoderado") {
            cursos = await this.repository.cursosDelApoderado(usuario.personaId, anioId);
        } else {
            const docenteId = await this.repository.findDocenteIdPorPersona(usuario.personaId);
            if (docenteId) {
                const dictados = await this.repository.cursosDelDocente(docenteId, anioId);
                cursos = dictados.length > 0 ? dictados : await this.repository.cursosDelEstudiante(usuario.personaId, anioId);
            } else {
                cursos = await this.repository.cursosDelEstudiante(usuario.personaId, anioId);
            }
        }
        if (cursos.length === 0 || !this.repository.horariosHoyPorCursos) return cursos;
        const diaHoy = (0, _utils.diaIsoDeFecha)((0, _utils.ahoraEnColegio)().fecha);
        const mapa = await this.repository.horariosHoyPorCursos(cursos.map((c)=>c.cursoSeccionId), diaHoy);
        return cursos.map((c)=>{
            const bloquesHoy = mapa.get(c.cursoSeccionId);
            return bloquesHoy?.length ? {
                ...c,
                bloquesHoy
            } : c;
        });
    }
    /** Lista los estudiantes matriculados en la sección del curso (solo docente asignado o directivos). */ async listarEstudiantesCurso(cursoSeccionId, usuario) {
        const curso = await this.ctx.requerirCurso(cursoSeccionId);
        const esDocente = await this.ctx.esDocenteDelCurso(curso, usuario);
        const esDirectivo = this.ctx.esRolDeSeguimiento(usuario);
        if (!esDocente && !esDirectivo) {
            throw new _common.ForbiddenException(_constants.MENSAJES_AULA_VIRTUAL.AULA_AJENA);
        }
        const estudiantes = await this.repository.estudiantesDeSeccion?.(curso.seccionId) ?? [];
        return {
            cursoSeccionId: curso.id,
            cursoNombre: curso.cursoNombre,
            seccionNombre: curso.seccionNombre,
            total: estudiantes.length,
            estudiantes
        };
    }
    /** Todas las secciones del docente en el año lectivo con sus estudiantes matriculados. */ async misEstudiantes(usuario) {
        const anioId = await this.ctx.anioDeTrabajo();
        const docenteId = await this.repository.findDocenteIdPorPersona(usuario.personaId);
        if (!docenteId) {
            return {
                totalUnicos: 0,
                totalSecciones: 0,
                secciones: []
            };
        }
        const seccionesBase = await this.repository.seccionesDelDocente?.(docenteId, anioId) ?? [];
        const secciones = await Promise.all(seccionesBase.map(async (sec)=>{
            const estudiantes = await this.repository.estudiantesDeSeccion?.(sec.seccionId) ?? [];
            return {
                ...sec,
                total: estudiantes.length,
                estudiantes
            };
        }));
        const idsUnicos = new Set(secciones.flatMap((s)=>s.estudiantes.map((e)=>e.estudianteId)));
        return {
            totalUnicos: idsUnicos.size,
            totalSecciones: secciones.length,
            secciones
        };
    }
    async obtenerAula(cursoSeccionId, usuario) {
        const curso = await this.ctx.requerirCurso(cursoSeccionId);
        const esDocente = await this.ctx.esDocenteDelCurso(curso, usuario);
        const esDirectivo = this.ctx.esRolDeSeguimiento(usuario);
        const esApoderado = usuario.role === "Apoderado";
        let hijosEnCurso = undefined;
        if (!esDocente && !esDirectivo) {
            if (esApoderado) {
                const hijos = await this.repository.estudiantesDeApoderadoEnSeccion?.(usuario.personaId, curso.seccionId) ?? [];
                if (hijos.length === 0) {
                    throw new _common.ForbiddenException(_constants.MENSAJES_AULA_VIRTUAL.SIN_ACCESO_AULA);
                }
                hijosEnCurso = hijos;
            } else {
                const matriculado = await this.repository.estudianteTieneMatriculaEnSeccion(usuario.personaId, curso.seccionId);
                if (!matriculado) throw new _common.ForbiddenException(_constants.MENSAJES_AULA_VIRTUAL.SIN_ACCESO_AULA);
            }
        }
        const verTodo = esDocente || esDirectivo;
        const rolEnAula = esDocente ? "docente" : esDirectivo ? "directivo" : esApoderado ? "apoderado" : "estudiante";
        const [unidades, materiales, dias, tamano, bloques] = await Promise.all([
            this.repository.listarUnidades(cursoSeccionId, !verTodo),
            this.repository.listarMateriales(cursoSeccionId, {
                soloPublicados: !verTodo
            }),
            this.ctx.diasPlanificacion(),
            this.ctx.tamanoMaximoMb(),
            esDocente ? this.repository.bloquesDelCurso(cursoSeccionId) : Promise.resolve([])
        ]);
        const hoy = (0, _utils.ahoraEnColegio)().fecha;
        const respuestas = await Promise.all(materiales.map((m)=>this.ctx.armarMaterial(m, hoy, verTodo)));
        return {
            cursoSeccionId: curso.id,
            cursoNombre: curso.cursoNombre,
            seccionNombre: curso.seccionNombre,
            puedeAdministrar: esDocente,
            rolEnAula,
            puedeVerModeracion: verTodo,
            hijosEnCurso,
            diasPlanificacion: dias,
            tamanoMaximoMb: tamano,
            bloques: bloques.map((b)=>({
                    id: b.id,
                    diaSemana: b.diaSemana,
                    horaInicio: b.horaInicio,
                    horaFin: b.horaFin
                })),
            unidades: unidades.map((u)=>({
                    id: u.id,
                    periodoId: u.periodoId,
                    titulo: u.titulo,
                    descripcion: u.descripcion,
                    orden: u.orden,
                    fechaInicio: u.fechaInicio,
                    fechaFin: u.fechaFin,
                    publicada: u.publicada,
                    materiales: respuestas.filter((m)=>m.unidadId === u.id)
                }))
        };
    }
    async crearUnidad(cursoSeccionId, dto, usuario, ip) {
        const curso = await this.ctx.requerirCurso(cursoSeccionId);
        await this.ctx.exigirDocenteDelCurso(curso, usuario);
        if (dto.fechaFin < dto.fechaInicio) {
            throw new _common.BadRequestException(_constants.MENSAJES_AULA_VIRTUAL.FECHAS_UNIDAD_INVERTIDAS);
        }
        const periodo = await this.ctx.requerirPeriodo(dto.periodoId);
        if (periodo.anioAcademicoId !== curso.anioAcademicoId) {
            throw new _common.BadRequestException(_constants.MENSAJES_AULA_VIRTUAL.BIMESTRE_AJENO);
        }
        const unidad = await this.repository.crearUnidad({
            cursoSeccionId,
            periodoId: dto.periodoId,
            titulo: dto.titulo.trim(),
            descripcion: dto.descripcion?.trim() || null,
            orden: dto.orden ?? await this.repository.siguienteOrdenUnidad(cursoSeccionId),
            fechaInicio: dto.fechaInicio,
            fechaFin: dto.fechaFin,
            publicada: dto.publicada ?? true
        });
        await this.ctx.auditar("crear", "unidades_aprendizaje", unidad.id, usuario.id, null, {
            titulo: unidad.titulo,
            cursoSeccionId,
            periodoId: dto.periodoId
        }, ip);
        return unidad;
    }
    async actualizarUnidad(unidadId, dto, usuario, ip) {
        const unidad = await this.ctx.requerirUnidad(unidadId);
        const curso = await this.ctx.requerirCurso(unidad.cursoSeccionId);
        await this.ctx.exigirDocenteDelCurso(curso, usuario);
        const inicio = dto.fechaInicio ?? unidad.fechaInicio;
        const fin = dto.fechaFin ?? unidad.fechaFin;
        if (inicio && fin && fin < inicio) {
            throw new _common.BadRequestException(_constants.MENSAJES_AULA_VIRTUAL.FECHAS_UNIDAD_INVERTIDAS);
        }
        const actualizada = await this.repository.actualizarUnidad(unidadId, {
            titulo: dto.titulo?.trim(),
            descripcion: dto.descripcion === undefined ? undefined : dto.descripcion.trim() || null,
            periodoId: dto.periodoId,
            fechaInicio: dto.fechaInicio,
            fechaFin: dto.fechaFin,
            orden: dto.orden,
            publicada: dto.publicada
        });
        await this.ctx.auditar("actualizar", "unidades_aprendizaje", unidadId, usuario.id, {
            titulo: unidad.titulo,
            publicada: unidad.publicada
        }, {
            titulo: actualizada.titulo,
            publicada: actualizada.publicada
        }, ip);
        return actualizada;
    }
    constructor(repository, aniosService, anioLectivoCls, auditService, contexto){
        this.repository = repository;
        this.ctx = contexto ?? new _aulacontextohelper.AulaContextoHelper(repository, aniosService, anioLectivoCls, auditService);
    }
};
AulaUnidadesService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(4, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.AulaVirtualRepository === "undefined" ? Object : _repositories.AulaVirtualRepository,
        typeof _aniosservice.AniosAcademicosService === "undefined" ? Object : _aniosservice.AniosAcademicosService,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _aulacontextohelper.AulaContextoHelper === "undefined" ? Object : _aulacontextohelper.AulaContextoHelper
    ])
], AulaUnidadesService);

//# sourceMappingURL=aula-unidades.service.js.map