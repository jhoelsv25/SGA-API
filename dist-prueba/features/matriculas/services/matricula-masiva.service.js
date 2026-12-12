"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MatriculaMasivaService", {
    enumerable: true,
    get: function() {
        return MatriculaMasivaService;
    }
});
const _marcacionreglasutil = require("../../marcaciones/utils/marcacion-reglas.util");
const _common = require("@nestjs/common");
const _auditservice = require("../../../common/services/audit.service");
const _libretasservice = require("../../libretas/libretas.service");
const _constants = require("../constants");
const _repositories = require("../repositories");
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
let MatriculaMasivaService = class MatriculaMasivaService {
    /**
   * RF-009 HU2: Matrícula masiva de continuadores.
   * Selecciona estudiantes que culminaron una sección del año anterior y los matricula
   * en la sección destino en orden alfabético respetando las vacantes disponibles.
   */ async matricularMasivamente(dto, actorId, ip) {
        // 1. Validar sección destino
        const seccionDestino = await this.matriculasRepository.findSeccionById(dto.seccionDestinoId);
        if (!seccionDestino || seccionDestino.estado !== "activa") {
            throw new _common.BadRequestException(_constants.MATRICULA_MESSAGES.SECCION_NO_ENCONTRADA);
        }
        // 2. Validar que el año académico de destino sea válido (planificado o en_curso)
        const anioDestino = await this.matriculasRepository.findAnioById(seccionDestino.anioAcademicoId);
        if (!anioDestino || anioDestino.estado !== "planificado" && anioDestino.estado !== "en_curso") {
            throw new _common.BadRequestException(_constants.MATRICULA_MESSAGES.ANIO_NO_VALIDO);
        }
        // 3. Obtener estudiantes que culminaron el año en la sección origen
        const estudiantesCulminados = await this.matriculasRepository.obtenerEstudiantesCulminadosSeccion(dto.seccionOrigenId);
        if (estudiantesCulminados.length === 0) {
            throw new _common.BadRequestException("No se encontraron estudiantes en estado culminado en la sección de origen.");
        }
        // Si se enviaron IDs específicos, filtrar
        const seleccionados = dto.estudianteIds?.length ? estudiantesCulminados.filter((e)=>dto.estudianteIds.includes(e.id)) : estudiantesCulminados;
        const matriculados = [];
        const noMatriculados = [];
        // 4. Filtrar estudiantes ya matriculados en el año o no activos
        const elegibles = [];
        for (const est of seleccionados){
            const nombreCompleto = `${est.apellidoPaterno} ${est.apellidoMaterno ?? ""} ${est.nombres}`.trim();
            if (est.estado !== "activo") {
                noMatriculados.push({
                    estudianteId: est.id,
                    estudianteNombre: nombreCompleto,
                    motivo: _constants.MATRICULA_MESSAGES.ESTUDIANTE_NO_ACTIVO
                });
                continue;
            }
            const yaMatriculado = await this.matriculasRepository.findMatriculaByEstudianteYAnio(est.id, seccionDestino.anioAcademicoId);
            if (yaMatriculado) {
                noMatriculados.push({
                    estudianteId: est.id,
                    estudianteNombre: nombreCompleto,
                    motivo: `El estudiante ya está matriculado en el año escolar (${yaMatriculado.codigo}).`
                });
                continue;
            }
            elegibles.push({
                est,
                nombreCompleto
            });
        }
        // 5. Ordenar alfabéticamente por apellidos y nombres (regla HU2)
        elegibles.sort((a, b)=>a.nombreCompleto.localeCompare(b.nombreCompleto, "es"));
        // 6. Verificar vacantes disponibles
        const vacantesDisponibles = seccionDestino.vacantesDisponibles;
        const fecha = dto.fechaMatricula || (0, _marcacionreglasutil.fechaEnColegio)();
        // Correlativo inicial
        let siguienteNumero = await this.matriculasRepository.getNextCorrelativo(anioDestino.anio);
        for(let i = 0; i < elegibles.length; i++){
            const { est, nombreCompleto } = elegibles[i];
            // Si supera las vacantes, marcar como no matriculado por falta de vacantes
            if (i >= vacantesDisponibles) {
                noMatriculados.push({
                    estudianteId: est.id,
                    estudianteNombre: nombreCompleto,
                    motivo: "No se matriculó por falta de vacantes disponibles en la sección."
                });
                continue;
            }
            // Matricular
            const codigo = (0, _utils.generarCodigoMatricula)(anioDestino.anio, siguienteNumero++);
            const id = await this.matriculasRepository.create({
                estudianteId: est.id,
                seccionId: seccionDestino.id,
                anioAcademicoId: seccionDestino.anioAcademicoId,
                codigo,
                fechaMatricula: fecha,
                tipo: "continuador",
                esRepitente: dto.esRepitente ?? false,
                registradoPorId: actorId
            });
            const nuevaMatricula = await this.matriculasRepository.findMatriculaById(id);
            if (this.libretasService) {
                await this.libretasService.crearPendientesDeMatricula(id);
            }
            matriculados.push(nuevaMatricula);
        }
        // 7. Auditoría
        await this.auditService.log({
            usuarioId: actorId,
            accion: "crear",
            tabla: "matriculas",
            registroId: seccionDestino.id,
            valorNuevo: {
                tipo: "matricula_masiva",
                seccionDestino: seccionDestino.nombre,
                totalMatriculados: matriculados.length,
                totalNoMatriculados: noMatriculados.length
            },
            direccionIp: ip
        });
        const destinoTexto = `${seccionDestino.gradoNombre} ${seccionDestino.nombre}`;
        const message = `Se matricularon ${matriculados.length} estudiantes en ${destinoTexto}. ${noMatriculados.length} no se matricularon; revise el detalle.`;
        return {
            message,
            totalMatriculados: matriculados.length,
            totalNoMatriculados: noMatriculados.length,
            matriculados,
            noMatriculados
        };
    }
    /**
   * Matrícula en lote de estudiantes del padrón (por ejemplo ingresantes o seleccionados).
   */ async matricularLoteEstudiantes(dto, actorId, ip) {
        // 1. Validar sección destino
        const seccionDestino = await this.matriculasRepository.findSeccionById(dto.seccionId);
        if (!seccionDestino || seccionDestino.estado !== "activa") {
            throw new _common.BadRequestException(_constants.MATRICULA_MESSAGES.SECCION_NO_ENCONTRADA);
        }
        // 2. Validar que el año académico de destino sea válido
        const anioDestino = await this.matriculasRepository.findAnioById(seccionDestino.anioAcademicoId);
        if (!anioDestino || anioDestino.estado !== "planificado" && anioDestino.estado !== "en_curso") {
            throw new _common.BadRequestException(_constants.MATRICULA_MESSAGES.ANIO_NO_VALIDO);
        }
        const matriculados = [];
        const noMatriculados = [];
        const elegibles = [];
        // 3. Filtrar estudiantes activos y no matriculados
        for (const estId of dto.estudianteIds){
            const est = await this.matriculasRepository.findEstudianteById(estId);
            if (!est) {
                noMatriculados.push({
                    estudianteId: estId,
                    estudianteNombre: "Estudiante no encontrado",
                    motivo: "El registro del estudiante no existe en el padrón."
                });
                continue;
            }
            const nombreCompleto = `${est.apellidoPaterno} ${est.apellidoMaterno ?? ""} ${est.nombres}`.trim();
            if (est.estado !== "activo") {
                noMatriculados.push({
                    estudianteId: est.id,
                    estudianteNombre: nombreCompleto,
                    motivo: _constants.MATRICULA_MESSAGES.ESTUDIANTE_NO_ACTIVO
                });
                continue;
            }
            const yaMatriculado = await this.matriculasRepository.findMatriculaByEstudianteYAnio(est.id, seccionDestino.anioAcademicoId);
            if (yaMatriculado) {
                noMatriculados.push({
                    estudianteId: est.id,
                    estudianteNombre: nombreCompleto,
                    motivo: `El estudiante ya está matriculado en el año escolar (${yaMatriculado.codigo}).`
                });
                continue;
            }
            elegibles.push({
                est,
                nombreCompleto
            });
        }
        // 4. Ordenar alfabéticamente
        elegibles.sort((a, b)=>a.nombreCompleto.localeCompare(b.nombreCompleto, "es"));
        // 5. Verificar vacantes disponibles
        const vacantesDisponibles = seccionDestino.vacantesDisponibles;
        const fecha = dto.fechaMatricula || (0, _marcacionreglasutil.fechaEnColegio)();
        let siguienteNumero = await this.matriculasRepository.getNextCorrelativo(anioDestino.anio);
        for(let i = 0; i < elegibles.length; i++){
            const { est, nombreCompleto } = elegibles[i];
            if (i >= vacantesDisponibles) {
                noMatriculados.push({
                    estudianteId: est.id,
                    estudianteNombre: nombreCompleto,
                    motivo: "No se matriculó por falta de vacantes disponibles en la sección."
                });
                continue;
            }
            const codigo = (0, _utils.generarCodigoMatricula)(anioDestino.anio, siguienteNumero++);
            const id = await this.matriculasRepository.create({
                estudianteId: est.id,
                seccionId: seccionDestino.id,
                anioAcademicoId: seccionDestino.anioAcademicoId,
                codigo,
                fechaMatricula: fecha,
                tipo: dto.tipo,
                registradoPorId: actorId
            });
            const nuevaMatricula = await this.matriculasRepository.findMatriculaById(id);
            if (this.libretasService) {
                await this.libretasService.crearPendientesDeMatricula(id);
            }
            matriculados.push(nuevaMatricula);
        }
        // 6. Auditoría
        await this.auditService.log({
            usuarioId: actorId,
            accion: "crear",
            tabla: "matriculas",
            registroId: seccionDestino.id,
            valorNuevo: {
                tipo: "matricula_lote",
                tipoMatricula: dto.tipo,
                seccionDestino: seccionDestino.nombre,
                totalMatriculados: matriculados.length,
                totalNoMatriculados: noMatriculados.length
            },
            direccionIp: ip
        });
        const destinoTexto = `${seccionDestino.gradoNombre} ${seccionDestino.nombre}`;
        const message = `Se matricularon ${matriculados.length} estudiantes en ${destinoTexto}. ${noMatriculados.length} no se matricularon; revise el detalle.`;
        return {
            message,
            totalMatriculados: matriculados.length,
            totalNoMatriculados: noMatriculados.length,
            matriculados,
            noMatriculados
        };
    }
    constructor(matriculasRepository, auditService, libretasService){
        this.matriculasRepository = matriculasRepository;
        this.auditService = auditService;
        this.libretasService = libretasService;
    }
};
MatriculaMasivaService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(2, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.MatriculasRepository === "undefined" ? Object : _repositories.MatriculasRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _libretasservice.LibretasService === "undefined" ? Object : _libretasservice.LibretasService
    ])
], MatriculaMasivaService);

//# sourceMappingURL=matricula-masiva.service.js.map