"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AulaCalificacionesService", {
    enumerable: true,
    get: function() {
        return AulaCalificacionesService;
    }
});
const _common = require("@nestjs/common");
const _aniolectivo = require("../../../common/anio-lectivo");
const _auditservice = require("../../../common/services/audit.service");
const _aniosservice = require("../../anio-escolar/anios.service");
const _constants = require("../constants");
const _repositories = require("../repositories");
const _utils = require("../utils");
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
let AulaCalificacionesService = class AulaCalificacionesService {
    async obtenerLibroNotas(usuario, cursoSeccionId, periodoId) {
        const curso = await this.ctx.requerirCurso(cursoSeccionId);
        const esDocente = await this.ctx.esDocenteDelCurso(curso, usuario);
        const esDirectivo = this.ctx.esRolDeSeguimiento(usuario);
        if (!esDocente && !esDirectivo) {
            throw new _common.ForbiddenException(_constants.MENSAJES_AULA_VIRTUAL.SIN_ACCESO_AULA);
        }
        const periodo = periodoId ? await this.ctx.requerirPeriodo(periodoId) : await this.ctx.periodoEnCursoDelAnio();
        const [tareas, estudiantes, pesosConfig] = await Promise.all([
            this.repository.listarTareas(cursoSeccionId, {
                periodoId: periodo.id,
                soloPublicadas: true
            }),
            this.repository.listarEstudiantesDeSeccion(curso.seccionId),
            this.repository.obtenerPesosVariables()
        ]);
        const filasEstudiantes = [];
        for (const est of estudiantes){
            const notasPorTarea = {};
            const notasAgrupadasPorTipo = {
                examen: [],
                cuestionario: [],
                trabajo: [],
                proyecto: []
            };
            for (const t of tareas){
                const entregas = await this.repository.findEntregasDeEstudiante(t.id, est.matriculaId);
                const calificadas = entregas.filter((e)=>e.nota !== null && e.nota !== undefined);
                if (calificadas.length > 0) {
                    const notaTarea = (0, _utils.calcularNotaDeIntentos)(calificadas.map((e)=>e.nota), t.calculoNotaIntentos);
                    const ultima = entregas[entregas.length - 1];
                    notasPorTarea[t.id] = {
                        nota: notaTarea,
                        estado: ultima.estado,
                        esTardia: ultima.esTardia
                    };
                    if (!notasAgrupadasPorTipo[t.tipo]) notasAgrupadasPorTipo[t.tipo] = [];
                    notasAgrupadasPorTipo[t.tipo].push(notaTarea);
                } else if (entregas.length > 0) {
                    const ultima = entregas[entregas.length - 1];
                    notasPorTarea[t.id] = {
                        nota: null,
                        estado: ultima.estado,
                        esTardia: ultima.esTardia
                    };
                } else {
                    notasPorTarea[t.id] = {
                        nota: null,
                        estado: "sin_entregar",
                        esTardia: false
                    };
                }
            }
            const ponderacion = (0, _utils.calcularNotaFinalPonderada)(notasAgrupadasPorTipo, pesosConfig);
            filasEstudiantes.push({
                matriculaId: est.matriculaId,
                estudianteId: est.estudianteId,
                codigo: est.codigo,
                estudianteNombre: est.nombreCompleto,
                notasPorTarea,
                promediosPorTipo: ponderacion.promediosPorTipo,
                notaFinal: ponderacion.notaFinal,
                notaLiteral: (0, _utils.convertirNotaALiteral)(ponderacion.notaFinal)
            });
        }
        const tiposPresentes = {};
        for (const t of tareas)tiposPresentes[t.tipo] = [
            1
        ];
        const { pesosEfectivos } = (0, _utils.calcularNotaFinalPonderada)(tiposPresentes, pesosConfig);
        return {
            cursoSeccionId,
            cursoNombre: curso.cursoNombre,
            seccionNombre: curso.seccionNombre,
            periodoId: periodo.id,
            periodoNombre: periodo.nombre,
            pesosConfig,
            pesosEfectivos,
            tareas: tareas.map((t)=>({
                    id: t.id,
                    titulo: t.titulo,
                    tipo: t.tipo,
                    fechaLimite: t.fechaLimite
                })),
            estudiantes: filasEstudiantes
        };
    }
    async exportarExcelLibroNotas(usuario, cursoSeccionId, periodoId, contexto) {
        const libro = await this.obtenerLibroNotas(usuario, cursoSeccionId, periodoId);
        return (0, _utils.generarExcelLibroNotas)({
            cursoNombre: libro.cursoNombre,
            seccionNombre: libro.seccionNombre,
            periodoNombre: libro.periodoNombre,
            tareas: libro.tareas,
            estudiantes: libro.estudiantes.map((e)=>({
                    codigo: e.codigo,
                    nombreCompleto: e.estudianteNombre,
                    notasPorTarea: Object.fromEntries(Object.entries(e.notasPorTarea).map(([tId, info])=>[
                            tId,
                            info.nota
                        ])),
                    promediosPorTipo: e.promediosPorTipo,
                    notaFinal: e.notaFinal,
                    notaLiteral: e.notaLiteral
                }))
        }, contexto);
    }
    async obtenerNotasEstudiante(usuario, estudianteId, periodoId) {
        if (usuario.role === "Estudiante" && estudianteId !== usuario.personaId) {
            throw new _common.ForbiddenException(_constants.MENSAJES_AULA_VIRTUAL.SIN_ACCESO_AULA);
        }
        if (usuario.role === "Apoderado") {
            const esSuHijo = await this.repository.esApoderadoDeEstudiante?.(usuario.personaId, estudianteId) ?? false;
            if (!esSuHijo) {
                throw new _common.ForbiddenException(_constants.MENSAJES_AULA_VIRTUAL.SIN_ACCESO_AULA);
            }
        }
        // El docente que no es estudiante, apoderado ni de seguimiento ve solo los cursos que dicta.
        const soloSusCursos = ![
            "Estudiante",
            "Apoderado"
        ].includes(usuario.role) && !this.ctx.esRolDeSeguimiento(usuario);
        const anioId = await this.ctx.anioDeTrabajo();
        const periodoTarget = periodoId ? await this.ctx.requerirPeriodo(periodoId) : await this.ctx.periodoEnCursoDelAnio();
        const cursosEstudiante = await this.repository.cursosDelEstudiante(estudianteId, anioId);
        const pesosConfig = await this.repository.obtenerPesosVariables();
        const resultado = [];
        let dictaAlguno = false;
        for (const c of cursosEstudiante){
            const curso = await this.ctx.requerirCurso(c.cursoSeccionId);
            if (soloSusCursos) {
                if (!await this.ctx.esDocenteDelCurso(curso, usuario)) continue;
                dictaAlguno = true;
            }
            const tareas = await this.repository.listarTareas(c.cursoSeccionId, {
                periodoId: periodoTarget.id,
                soloPublicadas: true
            });
            const matricula = await this.repository.findMatriculaDeEstudiante(curso.seccionId, estudianteId);
            if (!matricula) continue;
            const tareasConNota = [];
            const notasAgrupadas = {};
            for (const t of tareas){
                const entregas = await this.repository.findEntregasDeEstudiante(t.id, matricula.id);
                const calificadas = entregas.filter((e)=>e.nota !== null && e.nota !== undefined);
                const ultimaEntrega = entregas[entregas.length - 1];
                const ultimaCalificada = calificadas[calificadas.length - 1];
                const entregaConRetro = [
                    ...entregas
                ].reverse().find((e)=>Boolean(e.retroalimentacion?.trim())) ?? null;
                let nota = null;
                if (calificadas.length > 0) {
                    nota = (0, _utils.calcularNotaDeIntentos)(calificadas.map((e)=>e.nota), t.calculoNotaIntentos);
                    if (!notasAgrupadas[t.tipo]) notasAgrupadas[t.tipo] = [];
                    notasAgrupadas[t.tipo].push(nota);
                }
                tareasConNota.push({
                    tareaId: t.id,
                    titulo: t.titulo,
                    tipo: t.tipo,
                    fechaLimite: t.fechaLimite,
                    nota,
                    estadoEntrega: ultimaEntrega?.estado || "sin_entregar",
                    esTardia: ultimaEntrega?.esTardia ?? false,
                    retroalimentacion: entregaConRetro?.retroalimentacion?.trim() || null,
                    calificadaEn: ultimaCalificada?.calificadaEn ?? null
                });
            }
            const ponderacion = (0, _utils.calcularNotaFinalPonderada)(notasAgrupadas, pesosConfig);
            resultado.push({
                cursoSeccionId: c.cursoSeccionId,
                cursoNombre: c.cursoNombre,
                seccionNombre: c.seccionNombre,
                docenteNombre: c.docenteNombre,
                periodoId: periodoTarget.id,
                periodoNombre: periodoTarget.nombre,
                tareas: tareasConNota,
                promediosPorTipo: ponderacion.promediosPorTipo,
                notaFinal: ponderacion.notaFinal,
                notaLiteral: (0, _utils.convertirNotaALiteral)(ponderacion.notaFinal)
            });
        }
        if (soloSusCursos && !dictaAlguno) {
            throw new _common.ForbiddenException(_constants.MENSAJES_AULA_VIRTUAL.SIN_ACCESO_AULA);
        }
        return resultado;
    }
    async listarHijosDelApoderado(usuario) {
        if (usuario.role !== "Apoderado") {
            return [];
        }
        const anioId = await this.ctx.anioDeTrabajo();
        return await this.repository.hijosDelApoderado?.(usuario.personaId, anioId) ?? [];
    }
    constructor(repository, aniosService, anioLectivoCls, auditService, contexto){
        this.repository = repository;
        this.ctx = contexto ?? new _aulacontextohelper.AulaContextoHelper(repository, aniosService, anioLectivoCls, auditService);
    }
};
AulaCalificacionesService = _ts_decorate([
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
], AulaCalificacionesService);

//# sourceMappingURL=aula-calificaciones.service.js.map