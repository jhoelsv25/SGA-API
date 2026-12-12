"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AsistenciaClaseService", {
    enumerable: true,
    get: function() {
        return AsistenciaClaseService;
    }
});
const _common = require("@nestjs/common");
const _aniolectivo = require("../../common/anio-lectivo");
const _auditservice = require("../../common/services/audit.service");
const _aniosservice = require("../anio-escolar/anios.service");
const _notificacionesservice = require("../notificaciones/notificaciones.service");
const _variablessistemaservice = require("../variables-sistema/variables-sistema.service");
const _utils = require("../marcaciones/utils");
const _turnosrepository = require("../turnos/repositories/turnos.repository");
const _constants = require("./constants");
const _repositories = require("./repositories");
const _utils1 = require("./utils");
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
let AsistenciaClaseService = class AsistenciaClaseService {
    /** Lista de la sesión: todos presentes por defecto, con la señal "No marcó ingreso". */ async listaDeSesion(sesionId, usuario) {
        const sesion = await this.requireSesion(sesionId);
        const docenteId = await this.repository.findDocenteIdPorPersona(usuario.personaId);
        // Sin ficha de docente no se compara: una sección sin tutor también tiene `tutorId` nulo.
        const esSuya = docenteId !== null && (docenteId === sesion.docenteId || docenteId === sesion.tutorId);
        if (!this.esRolDeConsulta(usuario) && !esSuya) {
            throw new _common.ForbiddenException(_constants.MENSAJES_ASISTENCIA.SESION_AJENA);
        }
        const estudiantes = await this.repository.listarEstudiantesDeSesion(sesion);
        return {
            sesionId: sesion.id,
            fecha: sesion.fecha,
            cursoSeccionId: sesion.cursoSeccionId,
            cursoNombre: sesion.cursoNombre,
            seccionNombre: sesion.seccionNombre,
            editable: await this.esEditable(sesion) && Boolean(sesion.firmadaInicioEn),
            estudiantes
        };
    }
    async guardar(sesionId, dto, usuario, ip) {
        const sesion = await this.requireSesion(sesionId);
        const docenteId = await this.repository.findDocenteIdPorPersona(usuario.personaId);
        if (!docenteId || docenteId !== sesion.docenteId) {
            throw new _common.ForbiddenException(_constants.MENSAJES_ASISTENCIA.SESION_AJENA);
        }
        if (!await this.esEditable(sesion)) {
            throw new _common.ForbiddenException(_constants.MENSAJES_ASISTENCIA.FUERA_DE_PLAZO);
        }
        if (!sesion.firmadaInicioEn) {
            throw new _common.BadRequestException(_constants.MENSAJES_ASISTENCIA.SESION_SIN_FIRMA);
        }
        const lista = await this.repository.listarEstudiantesDeSesion(sesion);
        const vigentes = new Set(lista.map((e)=>e.matriculaId));
        if (dto.excepciones.some((e)=>!vigentes.has(e.matriculaId))) {
            throw new _common.BadRequestException(_constants.MENSAJES_ASISTENCIA.ESTUDIANTE_FUERA_DE_LISTA);
        }
        const excepciones = new Map(dto.excepciones.map((e)=>[
                e.matriculaId,
                e.estado
            ]));
        const finales = lista.map((e)=>{
            const excepcion = excepciones.get(e.matriculaId) ?? "presente";
            const estado = e.estado === "falta_justificada" ? e.estado : excepcion;
            return {
                estudiante: e,
                estado
            };
        });
        await this.repository.guardarAsistencia(sesion, finales.filter((f)=>f.estudiante.estado !== "falta_justificada").map((f)=>({
                matriculaId: f.estudiante.matriculaId,
                estado: f.estado
            })), usuario.id);
        const resumen = (0, _utils1.resumirEstados)(finales.map((f)=>f.estado));
        await this.auditarGuardado(sesion, finales, lista, usuario.id, ip);
        // Enviar alerta a apoderados si el switch está encendido en configuración
        await this.despacharAlertasInasistencia(sesion, finales);
        return {
            mensaje: (0, _constants.mensajeAsistenciaGuardada)(resumen.presentes, resumen.tardanzas, resumen.faltas),
            resumen
        };
    }
    /** La Secretaria o el tutor de la sección cambian una falta a falta_justificada. */ async justificarFalta(id, dto, usuario, ip) {
        const motivo = dto.motivo?.trim();
        if (!motivo) {
            throw new _common.BadRequestException(_constants.MENSAJES_ASISTENCIA.MOTIVO_REQUERIDO);
        }
        const registro = await this.repository.findRegistro(id);
        if (!registro) {
            throw new _common.NotFoundException(_constants.MENSAJES_ASISTENCIA.ASISTENCIA_NO_ENCONTRADA);
        }
        const docenteId = await this.repository.findDocenteIdPorPersona(usuario.personaId);
        const esSecretaria = _constants.ROLES_JUSTIFICAN_FALTA.includes(usuario.role);
        const esTutor = docenteId !== null && docenteId === registro.tutorId;
        if (!esSecretaria && !esTutor) {
            throw new _common.ForbiddenException(_constants.MENSAJES_ASISTENCIA.SIN_PERMISO_JUSTIFICAR);
        }
        if (registro.estado !== "falta") {
            throw new _common.BadRequestException(_constants.MENSAJES_ASISTENCIA.SOLO_FALTA_SE_JUSTIFICA);
        }
        await this.repository.justificarFalta(id, motivo, dto.documentoUrl?.trim() || null, usuario.id);
        await this.auditService.log({
            usuarioId: usuario.id,
            accion: "actualizar",
            tabla: "asistencias_estudiante",
            registroId: id,
            valorAnterior: {
                estado: "falta"
            },
            valorNuevo: {
                estado: "falta_justificada",
                motivo,
                documentoUrl: dto.documentoUrl ?? null,
                fecha: registro.fecha
            },
            direccionIp: ip
        });
        return {
            id,
            estado: "falta_justificada"
        };
    }
    /** Estudiantes que el usuario puede consultar: el propio o los hijos del apoderado. */ async misEstudiantes(usuario) {
        return this.repository.estudiantesVinculados(usuario.personaId);
    }
    /** Secciones que el usuario puede consultar: todas para directivos, las que tutoriza para un docente. */ async misSecciones(usuario) {
        const anioId = this.anioLectivoCls.id();
        const anio = anioId ? await this.aniosService.findById(anioId) : await this.aniosService.findEnCurso();
        if (this.esRolDeConsulta(usuario)) {
            return this.repository.seccionesConsultables(anio.id, null);
        }
        const docenteId = await this.repository.findDocenteIdPorPersona(usuario.personaId);
        return docenteId ? this.repository.seccionesConsultables(anio.id, docenteId) : [];
    }
    async consultarEstudiante(estudianteId, query, usuario) {
        this.validarRango(query);
        const estudiante = await this.repository.findEstudiante(estudianteId);
        if (!estudiante) {
            throw new _common.NotFoundException(_constants.MENSAJES_ASISTENCIA.ESTUDIANTE_NO_ENCONTRADO);
        }
        const matricula = await this.repository.matriculaParaConsulta(estudianteId, query.desde, query.hasta);
        const docenteId = await this.repository.findDocenteIdPorPersona(usuario.personaId);
        const permitido = this.esRolDeConsulta(usuario) || usuario.personaId === estudiante.personaId || docenteId !== null && docenteId === matricula?.tutorId || await this.repository.esApoderadoDe(usuario.personaId, estudianteId);
        if (!permitido) {
            throw new _common.ForbiddenException(_constants.MENSAJES_ASISTENCIA.SIN_PERMISO_CONSULTA);
        }
        const entradas = await this.repository.entradasDePersonas([
            estudiante.personaId
        ], query.desde, query.hasta);
        const faltas = matricula ? await this.calcularFaltasColegio([
            {
                ...matricula,
                personaId: estudiante.personaId
            }
        ], new Map([
            [
                estudiante.personaId,
                new Set(entradas.map((e)=>e.fecha))
            ]
        ]), query).then((m)=>m.get(matricula.id) ?? []) : [];
        const filasCurso = matricula ? await this.repository.asistenciaPorCurso([
            matricula.id
        ], query.desde, query.hasta) : [];
        const porCurso = new Map();
        for (const fila of filasCurso){
            const actual = porCurso.get(fila.cursoSeccionId) ?? {
                cursoSeccionId: fila.cursoSeccionId,
                cursoNombre: fila.cursoNombre,
                totales: (0, _utils1.resumirEstados)([]),
                incidencias: []
            };
            const totales = (0, _utils1.resumirEstados)([
                fila.estado
            ]);
            actual.totales = {
                presentes: actual.totales.presentes + totales.presentes,
                tardanzas: actual.totales.tardanzas + totales.tardanzas,
                faltas: actual.totales.faltas + totales.faltas,
                faltasJustificadas: actual.totales.faltasJustificadas + totales.faltasJustificadas
            };
            if (fila.estado !== "presente") {
                actual.incidencias.push({
                    id: fila.id,
                    fecha: fila.fecha,
                    estado: fila.estado,
                    justificacion: fila.justificacion
                });
            }
            porCurso.set(fila.cursoSeccionId, actual);
        }
        return {
            estudianteId,
            nombreCompleto: estudiante.nombreCompleto,
            desde: query.desde,
            hasta: query.hasta,
            colegio: {
                entradas: entradas.map(({ fecha, hora, resultado, minutosTardanza, justificada })=>({
                        fecha,
                        hora,
                        resultado,
                        minutosTardanza,
                        justificada
                    })),
                faltasAlColegio: faltas,
                puntuales: entradas.filter((e)=>e.resultado === "puntual").length,
                tardanzas: entradas.filter((e)=>e.resultado === "tardanza").length,
                fueraDeTurno: entradas.filter((e)=>e.resultado === "fuera_de_turno").length
            },
            cursos: [
                ...porCurso.values()
            ]
        };
    }
    /** Asistencia de la sección completa: el tutor o los roles de consulta. */ async consultarSeccion(seccionId, query, usuario) {
        this.validarRango(query);
        const seccion = await this.repository.findSeccion(seccionId);
        if (!seccion) {
            throw new _common.NotFoundException(_constants.MENSAJES_ASISTENCIA.SECCION_NO_ENCONTRADA);
        }
        const docenteId = await this.repository.findDocenteIdPorPersona(usuario.personaId);
        const esTutor = docenteId !== null && docenteId === seccion.tutorId;
        if (!this.esRolDeConsulta(usuario) && !esTutor) {
            throw new _common.ForbiddenException(_constants.MENSAJES_ASISTENCIA.SIN_PERMISO_SECCION);
        }
        const matriculas = await this.repository.matriculasDeSeccion(seccionId);
        const entradas = await this.repository.entradasDePersonas(matriculas.map((m)=>m.personaId), query.desde, query.hasta);
        const fechasPorPersona = new Map();
        for (const e of entradas){
            const fechas = fechasPorPersona.get(e.personaId) ?? new Set();
            fechas.add(e.fecha);
            fechasPorPersona.set(e.personaId, fechas);
        }
        const faltasPorMatricula = await this.calcularFaltasColegio(matriculas.map((m)=>({
                id: m.matriculaId,
                personaId: m.personaId,
                anioAcademicoId: seccion.anioAcademicoId,
                fechaMatricula: m.fechaMatricula,
                fechaRetiro: m.fechaRetiro
            })), fechasPorPersona, query);
        const filasCurso = await this.repository.asistenciaPorCurso(matriculas.map((m)=>m.matriculaId), query.desde, query.hasta);
        const estudiantes = matriculas.map((m)=>({
                estudianteId: m.estudianteId,
                nombreCompleto: m.nombreCompleto,
                faltasColegio: faltasPorMatricula.get(m.matriculaId)?.length ?? 0,
                tardanzasColegio: entradas.filter((e)=>e.personaId === m.personaId && e.resultado === "tardanza").length,
                clases: (0, _utils1.resumirEstados)(filasCurso.filter((f)=>f.matriculaId === m.matriculaId).map((f)=>f.estado))
            }));
        const dias = await this.diasConClasesDe(seccion.anioAcademicoId, query);
        return {
            seccionId,
            seccionNombre: seccion.nombre,
            desde: query.desde,
            hasta: query.hasta,
            diasConClases: dias.length,
            estudiantes
        };
    }
    // --- privados -------------------------------------------------------------
    async requireSesion(sesionId) {
        const sesion = await this.repository.findSesion(sesionId);
        if (!sesion) {
            throw new _common.NotFoundException(_constants.MENSAJES_ASISTENCIA.SESION_NO_ENCONTRADA);
        }
        return sesion;
    }
    /** Se modifica el mismo día de la sesión y mientras su bimestre siga abierto. */ async esEditable(sesion) {
        if (sesion.fecha !== (0, _utils.ahoraEnColegio)().fecha) return false;
        return !await this.aniosService.sesionesBloqueadasEn(sesion.fecha);
    }
    esRolDeConsulta(usuario) {
        return _constants.ROLES_CONSULTA_ASISTENCIA.includes(usuario.role);
    }
    validarRango(query) {
        if (query.hasta < query.desde) {
            throw new _common.BadRequestException(_constants.MENSAJES_ASISTENCIA.RANGO_INVALIDO);
        }
    }
    async diasConClasesDe(anioAcademicoId, query) {
        const turno = await this.turnosRepository.findByAplicaA("estudiantes");
        if (!turno) return [];
        const suspensiones = await this.repository.suspensiones(anioAcademicoId, query.desde, query.hasta);
        return (0, _utils1.diasConClases)(query.desde, query.hasta, (0, _utils.ahoraEnColegio)().fecha, turno.diasLaborables, suspensiones);
    }
    /** Falta al colegio = día con clases sin entrada; se calcula, no se guarda. */ async calcularFaltasColegio(matriculas, fechasPorPersona, query) {
        const resultado = new Map();
        const anioId = matriculas[0]?.anioAcademicoId;
        if (!anioId) return resultado;
        const dias = await this.diasConClasesDe(anioId, query);
        for (const m of matriculas){
            resultado.set(m.id, (0, _utils1.faltasAlColegio)(dias, fechasPorPersona.get(m.personaId) ?? new Set(), m.fechaMatricula, m.fechaRetiro));
        }
        return resultado;
    }
    async auditarGuardado(sesion, finales, previa, actorId, ip) {
        const primeraVez = previa.every((e)=>e.asistenciaId === null);
        const cambios = finales.filter((f)=>f.estudiante.estado !== f.estado).map((f)=>({
                matriculaId: f.estudiante.matriculaId,
                de: f.estudiante.estado,
                a: f.estado
            }));
        if (!primeraVez && cambios.length === 0) return;
        const resumen = (0, _utils1.resumirEstados)(finales.map((f)=>f.estado));
        await this.auditService.log({
            usuarioId: actorId,
            accion: primeraVez ? "crear" : "actualizar",
            tabla: "asistencias_estudiante",
            registroId: sesion.id,
            valorNuevo: {
                cursoSeccionId: sesion.cursoSeccionId,
                fecha: sesion.fecha,
                resumen,
                ...primeraVez ? {} : {
                    cambios
                }
            },
            direccionIp: ip
        });
    }
    /**
   * Despacha alertas a los apoderados si el switch 'notificacion.aviso_inasistencia_apoderado'
   * está habilitado en la base de datos (RF-004 / RF-010).
   */ async despacharAlertasInasistencia(sesion, finales) {
        if (!this.notificacionesService || !this.variablesService) return;
        try {
            const activo = await this.variablesService.isActiva("notificacion.aviso_inasistencia_apoderado", true);
            if (!activo) return;
            const faltas = finales.filter((f)=>f.estado === "falta");
            if (faltas.length === 0) return;
            const matriculaIds = faltas.map((f)=>f.estudiante.matriculaId);
            const destinatarios = await this.repository.findApoderadosUsuariosDeMatriculas(matriculaIds);
            for (const dest of destinatarios){
                await this.notificacionesService.enviar({
                    usuarioId: dest.usuarioId,
                    titulo: "Aviso de inasistencia",
                    mensaje: `El estudiante ${dest.estudianteNombre} ha registrado falta el día ${sesion.fecha} en la clase de ${sesion.cursoNombre}.`,
                    tipo: "alerta",
                    enlaceUrl: "/admin/mi-asistencia",
                    canales: [
                        "in_app",
                        "push",
                        "email",
                        "webhook"
                    ]
                });
            }
        } catch  {
        // Silenciar errores de despacho para no bloquear la transacción principal
        }
    }
    constructor(repository, turnosRepository, aniosService, anioLectivoCls, auditService, notificacionesService, variablesService){
        this.repository = repository;
        this.turnosRepository = turnosRepository;
        this.aniosService = aniosService;
        this.anioLectivoCls = anioLectivoCls;
        this.auditService = auditService;
        this.notificacionesService = notificacionesService;
        this.variablesService = variablesService;
    }
};
AsistenciaClaseService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(5, (0, _common.Optional)()),
    _ts_param(6, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.AsistenciaClaseRepository === "undefined" ? Object : _repositories.AsistenciaClaseRepository,
        typeof _turnosrepository.TurnosRepository === "undefined" ? Object : _turnosrepository.TurnosRepository,
        typeof _aniosservice.AniosAcademicosService === "undefined" ? Object : _aniosservice.AniosAcademicosService,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _notificacionesservice.NotificacionesService === "undefined" ? Object : _notificacionesservice.NotificacionesService,
        typeof _variablessistemaservice.VariablesSistemaService === "undefined" ? Object : _variablessistemaservice.VariablesSistemaService
    ])
], AsistenciaClaseService);

//# sourceMappingURL=asistencia-clase.service.js.map