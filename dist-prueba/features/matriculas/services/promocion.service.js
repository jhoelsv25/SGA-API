"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PromocionService", {
    enumerable: true,
    get: function() {
        return PromocionService;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../../common/services/audit.service");
const _constants = require("../constants");
const _repositories = require("../repositories");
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
let PromocionService = class PromocionService {
    /**
   * Devuelve el progreso persistido por sección de un año de cierre (culminados, promovidos,
   * egresados y pendientes) para que el asistente mantenga el estado real entre sesiones.
   */ async obtenerResumenPromocion(query) {
        const anioOrigen = await this.matriculasRepository.findAnioById(query.anioOrigenId);
        if (!anioOrigen) {
            throw new _common.BadRequestException("Año académico de origen no encontrado.");
        }
        if (query.anioDestinoId) {
            const anioDestino = await this.matriculasRepository.findAnioById(query.anioDestinoId);
            if (!anioDestino) {
                throw new _common.BadRequestException("Año académico de destino no encontrado.");
            }
        }
        const secciones = await this.matriculasRepository.obtenerResumenPromocionPorAnio(query.anioOrigenId, query.anioDestinoId);
        const totalCulminados = secciones.reduce((acc, s)=>acc + s.totalCulminados, 0);
        const totalMatriculadosDestino = secciones.reduce((acc, s)=>acc + s.yaMatriculadosDestino, 0);
        const totalEgresados = secciones.reduce((acc, s)=>acc + s.yaEgresados, 0);
        const totalPendientes = secciones.reduce((acc, s)=>acc + s.pendientes, 0);
        return {
            anioOrigenId: query.anioOrigenId,
            anioDestinoId: query.anioDestinoId ?? null,
            totalCulminados,
            totalMatriculadosDestino,
            totalEgresados,
            totalPendientes,
            secciones
        };
    }
    /**
   * Vista previa (sin persistir) de los estudiantes elegibles para promover
   * de una sección del año cerrado a una sección del año destino.
   */ async previewPromocion(dto) {
        const seccionOrigen = await this.matriculasRepository.findSeccionById(dto.seccionOrigenId);
        if (!seccionOrigen) {
            throw new _common.BadRequestException("Sección de origen no encontrada.");
        }
        const seccionDestino = await this.matriculasRepository.findSeccionById(dto.seccionDestinoId);
        if (!seccionDestino || seccionDestino.estado !== "activa") {
            throw new _common.BadRequestException(_constants.MATRICULA_MESSAGES.SECCION_NO_ENCONTRADA);
        }
        const anioDestino = await this.matriculasRepository.findAnioById(seccionDestino.anioAcademicoId);
        if (!anioDestino || anioDestino.estado !== "planificado" && anioDestino.estado !== "en_curso") {
            throw new _common.BadRequestException(_constants.MATRICULA_MESSAGES.ANIO_NO_VALIDO);
        }
        const culminados = await this.matriculasRepository.obtenerEstudiantesCulminadosSeccion(dto.seccionOrigenId);
        const aPromover = [];
        const noPromovidos = [];
        for (const est of culminados){
            const nombreCompleto = `${est.apellidoPaterno} ${est.apellidoMaterno ?? ""} ${est.nombres}`.trim();
            if (est.estado !== "activo") {
                noPromovidos.push({
                    estudianteId: est.id,
                    nombreCompleto,
                    numeroDocumento: est.numeroDocumento,
                    tipoDocumento: est.tipoDocumento,
                    motivo: `Estado del estudiante: ${est.estado}`
                });
                continue;
            }
            const yaMatriculado = await this.matriculasRepository.findMatriculaByEstudianteYAnio(est.id, seccionDestino.anioAcademicoId);
            if (yaMatriculado) {
                noPromovidos.push({
                    estudianteId: est.id,
                    nombreCompleto,
                    numeroDocumento: est.numeroDocumento,
                    tipoDocumento: est.tipoDocumento,
                    motivo: `Ya matriculado en el año destino (${yaMatriculado.codigo})`
                });
                continue;
            }
            aPromover.push({
                estudianteId: est.id,
                nombreCompleto,
                numeroDocumento: est.numeroDocumento,
                tipoDocumento: est.tipoDocumento
            });
        }
        aPromover.sort((a, b)=>a.nombreCompleto.localeCompare(b.nombreCompleto, "es"));
        return {
            seccionOrigen: {
                id: seccionOrigen.id,
                nombre: seccionOrigen.nombre,
                grado: seccionOrigen.gradoNombre,
                anio: seccionOrigen.anioNumero,
                totalCulminados: culminados.length
            },
            seccionDestino: {
                id: seccionDestino.id,
                nombre: seccionDestino.nombre,
                grado: seccionDestino.gradoNombre,
                anio: seccionDestino.anioNumero,
                vacantesDisponibles: seccionDestino.vacantesDisponibles
            },
            aPromover,
            noPromovidos,
            totalAPromover: aPromover.length,
            totalNoPromovidos: noPromovidos.length,
            sinVacantes: Math.max(0, aPromover.length - seccionDestino.vacantesDisponibles)
        };
    }
    /**
   * Vista previa de los estudiantes de 5.° grado listos para egresar.
   */ async previewEgreso(dto) {
        const seccion = await this.matriculasRepository.findSeccionById(dto.seccionId);
        if (!seccion) {
            throw new _common.BadRequestException("Sección no encontrada.");
        }
        if (seccion.gradoNumero !== 5) {
            throw new _common.BadRequestException("El egreso solo aplica a estudiantes de 5.° grado de secundaria.");
        }
        const culminados = await this.matriculasRepository.obtenerEstudiantesCulminadosSeccion(dto.seccionId);
        const aEgresar = [];
        const noEgresables = [];
        for (const est of culminados){
            const nombreCompleto = `${est.apellidoPaterno} ${est.apellidoMaterno ?? ""} ${est.nombres}`.trim();
            if (est.estado === "egresado") {
                noEgresables.push({
                    estudianteId: est.id,
                    nombreCompleto,
                    numeroDocumento: est.numeroDocumento,
                    tipoDocumento: est.tipoDocumento,
                    motivo: "Ya egresado"
                });
                continue;
            }
            if (est.estado !== "activo") {
                noEgresables.push({
                    estudianteId: est.id,
                    nombreCompleto,
                    numeroDocumento: est.numeroDocumento,
                    tipoDocumento: est.tipoDocumento,
                    motivo: `Estado del estudiante: ${est.estado}`
                });
                continue;
            }
            aEgresar.push({
                estudianteId: est.id,
                nombreCompleto,
                numeroDocumento: est.numeroDocumento,
                tipoDocumento: est.tipoDocumento
            });
        }
        aEgresar.sort((a, b)=>a.nombreCompleto.localeCompare(b.nombreCompleto, "es"));
        return {
            seccion: {
                id: seccion.id,
                nombre: seccion.nombre,
                grado: seccion.gradoNombre,
                anio: seccion.anioNumero,
                totalCulminados: culminados.length
            },
            aEgresar,
            noEgresables,
            totalAEgresar: aEgresar.length,
            totalNoEgresables: noEgresables.length
        };
    }
    /**
   * Egresa a los estudiantes culminados seleccionados (o todos los activos) de una sección de 5.° grado.
   * Cambia el estado del estudiante a "egresado" y registra en bitácora.
   */ async egresarSeccion(dto, actorId, ip) {
        const seccion = await this.matriculasRepository.findSeccionById(dto.seccionId);
        if (!seccion) {
            throw new _common.BadRequestException("Sección no encontrada.");
        }
        if (seccion.gradoNumero !== 5) {
            throw new _common.BadRequestException("El egreso solo aplica a estudiantes de 5.° grado de secundaria.");
        }
        const culminados = await this.matriculasRepository.obtenerEstudiantesCulminadosSeccion(dto.seccionId);
        if (culminados.length === 0) {
            throw new _common.BadRequestException("No hay estudiantes en estado culminado en esta sección para egresar.");
        }
        const seleccionados = dto.estudianteIds?.length ? culminados.filter((e)=>dto.estudianteIds.includes(e.id)) : culminados;
        if (seleccionados.length === 0) {
            throw new _common.BadRequestException("Ninguno de los estudiantes seleccionados pertenece a los culminados de esta sección.");
        }
        const egresados = [];
        const noEgresados = [];
        for (const est of seleccionados){
            const nombreCompleto = `${est.apellidoPaterno} ${est.apellidoMaterno ?? ""} ${est.nombres}`.trim();
            if (est.estado === "egresado") {
                noEgresados.push({
                    estudianteId: est.id,
                    nombreCompleto,
                    motivo: "Ya egresado"
                });
                continue;
            }
            if (est.estado !== "activo") {
                noEgresados.push({
                    estudianteId: est.id,
                    nombreCompleto,
                    motivo: `Estado del estudiante: ${est.estado}`
                });
                continue;
            }
            await this.matriculasRepository.egresarEstudianteYDesactivarCredenciales(est.id);
            egresados.push({
                estudianteId: est.id,
                nombreCompleto
            });
        }
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "estudiantes",
            registroId: dto.seccionId,
            valorNuevo: {
                accion: "egreso_masivo",
                seccion: `${seccion.gradoNombre} ${seccion.nombre}`,
                anio: seccion.anioNumero,
                totalEgresados: egresados.length,
                totalNoEgresados: noEgresados.length
            },
            direccionIp: ip
        });
        const gradoSeccion = `${seccion.gradoNombre} ${seccion.nombre}`;
        return {
            message: `Se egresaron ${egresados.length} estudiantes de ${gradoSeccion}. ${noEgresados.length} no fueron procesados.`,
            totalEgresados: egresados.length,
            totalNoEgresados: noEgresados.length,
            egresados,
            noEgresados
        };
    }
    constructor(matriculasRepository, auditService){
        this.matriculasRepository = matriculasRepository;
        this.auditService = auditService;
    }
};
PromocionService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.MatriculasRepository === "undefined" ? Object : _repositories.MatriculasRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService
    ])
], PromocionService);

//# sourceMappingURL=promocion.service.js.map