"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MatriculasService", {
    enumerable: true,
    get: function() {
        return MatriculasService;
    }
});
const _marcacionreglasutil = require("../marcaciones/utils/marcacion-reglas.util");
const _common = require("@nestjs/common");
const _aniolectivo = require("../../common/anio-lectivo");
const _auditservice = require("../../common/services/audit.service");
const _notificacionesservice = require("../notificaciones/notificaciones.service");
const _libretasservice = require("../libretas/libretas.service");
const _constants = require("./constants");
const _repositories = require("./repositories");
const _services = require("./services");
const _utils = require("./utils");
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
let MatriculasService = class MatriculasService {
    /**
   * RF-009 HU1: Matrícula individual.
   * Valida estudiante activo, año planificado/en curso, sección activa con vacantes,
   * unicidad de matrícula en el año, colegio de procedencia si es traslado,
   * y avisa si no tiene apoderado principal registrado sin bloquear el guardado.
   */ async matricular(dto, actorId, ip, opciones) {
        // 1. Validar que el estudiante exista y esté activo
        const estudiante = await this.matriculasRepository.findEstudianteById(dto.estudianteId);
        if (!estudiante) {
            throw new _common.NotFoundException("Estudiante no encontrado.");
        }
        if (estudiante.estado !== "activo") {
            throw new _common.BadRequestException(_constants.MATRICULA_MESSAGES.ESTUDIANTE_NO_ACTIVO);
        }
        // 2. Validar año académico (planificado o en_curso)
        const anio = await this.matriculasRepository.findAnioById(dto.anioAcademicoId);
        if (!anio || anio.estado !== "planificado" && anio.estado !== "en_curso") {
            throw new _common.BadRequestException(_constants.MATRICULA_MESSAGES.ANIO_NO_VALIDO);
        }
        // 3. Validar que el estudiante no esté ya matriculado en el mismo año escolar
        const matriculaExistente = await this.matriculasRepository.findMatriculaByEstudianteYAnio(dto.estudianteId, dto.anioAcademicoId);
        if (matriculaExistente) {
            throw new _common.ConflictException(`El estudiante ya está matriculado en el año ${anio.anio}.`);
        }
        // 4. Validar sección y vacantes
        const seccion = await this.matriculasRepository.findSeccionById(dto.seccionId);
        if (!seccion || seccion.estado !== "activa") {
            throw new _common.BadRequestException(_constants.MATRICULA_MESSAGES.SECCION_NO_ENCONTRADA);
        }
        if (seccion.anioAcademicoId !== dto.anioAcademicoId) {
            throw new _common.BadRequestException("La sección no corresponde al año académico indicado.");
        }
        if (seccion.vacantesDisponibles <= 0) {
            throw new _common.ConflictException(`La sección ${seccion.gradoNombre} ${seccion.nombre} no tiene vacantes disponibles.`);
        }
        // 5. Validar colegio de procedencia si el tipo es traslado
        if (dto.tipo === "traslado" && !dto.colegioProcedencia?.trim()) {
            throw new _common.BadRequestException(_constants.MATRICULA_MESSAGES.FALTA_COLEGIO_PROCEDENCIA);
        }
        // 6. Generar código correlativo YYYY-000001
        const correlativo = await this.matriculasRepository.getNextCorrelativo(anio.anio);
        const codigo = (0, _utils.generarCodigoMatricula)(anio.anio, correlativo);
        const fecha = dto.fechaMatricula || (0, _marcacionreglasutil.fechaEnColegio)();
        // 7. Crear la matrícula
        const matriculaId = await this.matriculasRepository.create({
            estudianteId: dto.estudianteId,
            seccionId: dto.seccionId,
            anioAcademicoId: dto.anioAcademicoId,
            codigo,
            fechaMatricula: fecha,
            tipo: dto.tipo,
            esRepitente: dto.esRepitente ?? false,
            colegioProcedencia: dto.colegioProcedencia?.trim() || null,
            observaciones: dto.observaciones?.trim() || null,
            registradoPorId: actorId
        });
        const creada = await this.matriculasRepository.findMatriculaById(matriculaId);
        // 8. Verificar apoderado principal (avisa pero no impide según RF-009)
        const tieneApoderado = await this.matriculasRepository.hasApoderadoPrincipal(dto.estudianteId);
        const advertencia = tieneApoderado ? null : _constants.MATRICULA_MESSAGES.SIN_APODERADO_PRINCIPAL;
        // 9. Auditoría
        await this.auditService.log({
            usuarioId: actorId,
            accion: "crear",
            tabla: "matriculas",
            registroId: matriculaId,
            valorNuevo: {
                codigo: creada.codigo,
                estudiante: creada.estudiante.apellidos,
                grado: creada.gradoNombre,
                seccion: creada.seccionNombre,
                tipo: creada.tipo
            },
            direccionIp: ip
        });
        // 10. Notificación (asíncrona vía BullMQ) — se silencia en importación masiva para evitar spam
        if (this.notificacionesService && !opciones?.silenciarNotificacion) {
            await this.notificacionesService.enviar({
                usuarioId: actorId,
                titulo: "Matrícula registrada",
                mensaje: `Se matriculó exitosamente al estudiante ${creada.estudiante.nombres} ${creada.estudiante.apellidos} en ${creada.gradoNombre} - ${creada.seccionNombre}.`,
                tipo: "informacion",
                enlaceUrl: `/admin/enrollment/${creada.id}`,
                canales: [
                    "in_app"
                ]
            }).catch(()=>undefined);
        }
        if (this.libretasService) {
            await this.libretasService.crearPendientesDeMatricula(matriculaId);
        }
        return {
            matricula: creada,
            advertencia
        };
    }
    // ── Delegación a MatriculaMasivaService (HU2) ──
    async matricularMasivamente(dto, actorId, ip) {
        return this.matriculaMasivaService.matricularMasivamente(dto, actorId, ip);
    }
    async matricularLote(dto, actorId, ip) {
        return this.matriculaMasivaService.matricularLoteEstudiantes(dto, actorId, ip);
    }
    // ── Delegación a MatriculaOperacionesService (HU3) ──
    async retirar(id, dto, actorId, ip) {
        return this.matriculaOperacionesService.retirar(id, dto, actorId, ip);
    }
    async trasladar(id, dto, actorId, ip) {
        return this.matriculaOperacionesService.trasladar(id, dto, actorId, ip);
    }
    async cambiarSeccion(id, dto, actorId, ip) {
        return this.matriculaOperacionesService.cambiarSeccion(id, dto, actorId, ip);
    }
    async anular(id, actorId, ip) {
        return this.matriculaOperacionesService.anular(id, actorId, ip);
    }
    // ── Consultas y Constancias ──
    async findAll(query) {
        return this.matriculasRepository.findMatriculas(query);
    }
    async obtenerResumen(query) {
        return this.matriculasRepository.obtenerResumen(query, this.anioLectivoCls?.id());
    }
    async findById(id) {
        const matricula = await this.matriculasRepository.findMatriculaById(id);
        if (!matricula) {
            throw new _common.NotFoundException(_constants.MATRICULA_MESSAGES.MATRICULA_NO_ENCONTRADA);
        }
        return matricula;
    }
    async generarConstanciaPdf(id) {
        const datos = await this.matriculasRepository.getDatosConstancia(id);
        if (!datos) {
            throw new _common.NotFoundException(_constants.MATRICULA_MESSAGES.MATRICULA_NO_ENCONTRADA);
        }
        return (0, _utils.generarConstanciaMatriculaPdf)(datos);
    }
    constructor(matriculasRepository, matriculaOperacionesService, matriculaMasivaService, auditService, notificacionesService, libretasService, anioLectivoCls){
        this.matriculasRepository = matriculasRepository;
        this.matriculaOperacionesService = matriculaOperacionesService;
        this.matriculaMasivaService = matriculaMasivaService;
        this.auditService = auditService;
        this.notificacionesService = notificacionesService;
        this.libretasService = libretasService;
        this.anioLectivoCls = anioLectivoCls;
    }
};
MatriculasService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(4, (0, _common.Optional)()),
    _ts_param(5, (0, _common.Optional)()),
    _ts_param(6, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.MatriculasRepository === "undefined" ? Object : _repositories.MatriculasRepository,
        typeof _services.MatriculaOperacionesService === "undefined" ? Object : _services.MatriculaOperacionesService,
        typeof _services.MatriculaMasivaService === "undefined" ? Object : _services.MatriculaMasivaService,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _notificacionesservice.NotificacionesService === "undefined" ? Object : _notificacionesservice.NotificacionesService,
        typeof _libretasservice.LibretasService === "undefined" ? Object : _libretasservice.LibretasService,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls
    ])
], MatriculasService);

//# sourceMappingURL=matriculas.service.js.map