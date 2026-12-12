"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ConductaService", {
    enumerable: true,
    get: function() {
        return ConductaService;
    }
});
const _catalogosservice = require("../../catalogos/catalogos.service");
const _marcacionreglasutil = require("../../marcaciones/utils/marcacion-reglas.util");
const _common = require("@nestjs/common");
const _auditservice = require("../../../common/services/audit.service");
const _notificacionesservice = require("../../notificaciones/notificaciones.service");
const _conductarepository = require("../repositories/conducta.repository");
const _constants = require("../constants");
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
/** Roles (en minúsculas) con alcance de todo el colegio (RF-018). */ const ROLES_ALCANCE_COLEGIO = [
    "admin",
    "administrador",
    "director",
    "subdirector"
];
let ConductaService = class ConductaService {
    /**
   * Registra una incidencia de conducta (mérito o falta) y notifica al apoderado.
   */ async registrarIncidencia(dto, user, ip) {
        // 1. Validar fecha no futura
        const hoy = (0, _marcacionreglasutil.fechaEnColegio)();
        if (dto.fecha > hoy) {
            throw new _common.BadRequestException(_constants.MENSAJES_CONDUCTA.FECHA_FUTURA);
        }
        // 2. Validar coherencia tipo y gravedad
        if (dto.tipo === "falta" && !dto.gravedad) {
            throw new _common.BadRequestException(_constants.MENSAJES_CONDUCTA.FALTA_SIN_GRAVEDAD);
        }
        if (dto.tipo === "merito" && dto.gravedad) {
            throw new _common.BadRequestException(_constants.MENSAJES_CONDUCTA.MERITO_CON_GRAVEDAD);
        }
        if (dto.gravedad) {
            await this.catalogos.exigirDisponible("gravedad_falta", dto.gravedad);
        }
        // 3. Validar existencia de matrícula
        const matInfo = await this.repository.obtenerInfoMatricula(dto.matriculaId);
        if (!matInfo) {
            throw new _common.NotFoundException(_constants.MENSAJES_CONDUCTA.ESTUDIANTE_NO_ENCONTRADO);
        }
        // 4. Validar alcance por rol (docente acotado a sus secciones)
        const rol = (user.rol || "").toLowerCase();
        const esAdminODirectivo = [
            "admin",
            "administrador",
            "director",
            "subdirector"
        ].includes(rol);
        if (rol === "estudiante" || rol === "apoderado") {
            throw new _common.ForbiddenException(_constants.MENSAJES_CONDUCTA.FUERA_DE_ALCANCE);
        }
        if (!esAdminODirectivo) {
            const autorizado = await this.repository.esDocenteDeSeccion(user.id, matInfo.seccionId);
            if (!autorizado) {
                throw new _common.ForbiddenException(_constants.MENSAJES_CONDUCTA.FUERA_DE_ALCANCE);
            }
        }
        // 5. Deducir automáticamente el periodo / bimestre
        const periodoId = await this.repository.deducirPeriodoId(dto.matriculaId, dto.fecha);
        // 6. Determinar si hay apoderado principal a notificar
        const tieneApoderado = Boolean(matInfo.apoderadoPrincipalUsuarioId);
        // 7. Persistir la incidencia
        const id = await this.repository.crearIncidencia(dto, periodoId, user.id, tieneApoderado);
        // 8. Despachar notificación automática al apoderado principal (RF-019)
        if (tieneApoderado && matInfo.apoderadoPrincipalUsuarioId) {
            const tituloNotif = dto.tipo === "merito" ? "Reconocimiento de mérito registrado" : `Registro de falta (${dto.gravedad || "leve"})`;
            const mensajeNotif = `${matInfo.nombreCompleto}: ${dto.categoria} - ${dto.descripcion}`;
            await this.notificacionesService.enviar({
                usuarioId: matInfo.apoderadoPrincipalUsuarioId,
                titulo: tituloNotif,
                mensaje: mensajeNotif,
                tipo: dto.tipo === "merito" ? "informacion" : "alerta",
                enlaceUrl: `/admin/conducta?matriculaId=${dto.matriculaId}`,
                canales: [
                    "in_app"
                ]
            }).catch(()=>undefined);
        }
        // 9. Registrar auditoría inmutable
        await this.auditService.log({
            usuarioId: user.id,
            accion: "crear",
            tabla: "incidencias_conducta",
            registroId: id,
            valorNuevo: {
                matriculaId: dto.matriculaId,
                tipo: dto.tipo,
                categoria: dto.categoria,
                gravedad: dto.gravedad ?? null,
                apoderadoNotificado: tieneApoderado
            },
            direccionIp: ip
        });
        return {
            id,
            message: tieneApoderado ? _constants.MENSAJES_CONDUCTA.INCIDENCIA_REGISTRADA : _constants.MENSAJES_CONDUCTA.INCIDENCIA_REGISTRADA_SIN_NOTIFICAR
        };
    }
    /**
   * Corrige una incidencia dentro del plazo de 24 horas.
   */ async corregirIncidencia(id, dto, user, ip) {
        const incidencia = await this.repository.obtenerIncidenciaPorId(id);
        if (!incidencia) {
            throw new _common.NotFoundException(_constants.MENSAJES_CONDUCTA.INCIDENCIA_NO_ENCONTRADA);
        }
        // Validar plazo de 24 horas
        const creadoEn = new Date(incidencia.creadoEn).getTime();
        const ahora = Date.now();
        const diffHoras = (ahora - creadoEn) / (1000 * 60 * 60);
        if (diffHoras > _constants.LIMITE_HORAS_CORRECCION) {
            throw new _common.BadRequestException(_constants.MENSAJES_CONDUCTA.CORRECCION_FUERA_DE_PLAZO);
        }
        // Validar que sea el autor original o administrador
        const rol = (user.rol || "").toLowerCase();
        if (incidencia.registradoPorId !== user.id && ![
            "admin",
            "administrador"
        ].includes(rol)) {
            throw new _common.ForbiddenException("Solo quien registró la incidencia puede corregirla.");
        }
        if (dto.gravedad) {
            await this.catalogos.exigirDisponible("gravedad_falta", dto.gravedad, incidencia.gravedad);
        }
        await this.repository.actualizarIncidencia(id, dto);
        await this.auditService.log({
            usuarioId: user.id,
            accion: "actualizar",
            tabla: "incidencias_conducta",
            registroId: id,
            valorNuevo: {
                ...dto
            },
            valorAnterior: {
                ...incidencia
            },
            direccionIp: ip
        });
        return {
            id,
            message: "Incidencia corregida exitosamente."
        };
    }
    /**
   * Anula una incidencia con motivo obligatorio.
   */ async anularIncidencia(id, dto, user, ip) {
        if (!dto.motivo || !dto.motivo.trim()) {
            throw new _common.BadRequestException(_constants.MENSAJES_CONDUCTA.ANULACION_SIN_MOTIVO);
        }
        const incidencia = await this.repository.obtenerIncidenciaPorId(id);
        if (!incidencia) {
            throw new _common.NotFoundException(_constants.MENSAJES_CONDUCTA.INCIDENCIA_NO_ENCONTRADA);
        }
        const rol = (user.rol || "").toLowerCase();
        if (incidencia.registradoPorId !== user.id && ![
            "admin",
            "administrador",
            "director",
            "subdirector"
        ].includes(rol)) {
            throw new _common.ForbiddenException("Solo quien registró la incidencia o un directivo puede anularla.");
        }
        // Registro inmutable en bitácora antes de anular
        await this.auditService.log({
            usuarioId: user.id,
            accion: "eliminar",
            tabla: "incidencias_conducta",
            registroId: id,
            valorAnterior: {
                ...incidencia,
                motivoAnulacion: dto.motivo
            },
            direccionIp: ip
        });
        await this.repository.eliminarIncidencia(id);
        return {
            id,
            message: "Incidencia anulada exitosamente."
        };
    }
    /**
   * Registra una observación tutorial o psicopedagógica.
   */ async registrarObservacion(dto, user, ip) {
        const hoy = (0, _marcacionreglasutil.fechaEnColegio)();
        if (dto.fecha > hoy) {
            throw new _common.BadRequestException(_constants.MENSAJES_CONDUCTA.FECHA_FUTURA);
        }
        const matInfo = await this.repository.obtenerInfoMatricula(dto.matriculaId);
        if (!matInfo) {
            throw new _common.NotFoundException(_constants.MENSAJES_CONDUCTA.ESTUDIANTE_NO_ENCONTRADO);
        }
        const rol = (user.rol || "").toLowerCase();
        const esAdminODirectivo = [
            "admin",
            "administrador",
            "director",
            "subdirector"
        ].includes(rol);
        if (rol === "estudiante" || rol === "apoderado") {
            throw new _common.ForbiddenException(_constants.MENSAJES_CONDUCTA.FUERA_DE_ALCANCE);
        }
        if (!esAdminODirectivo) {
            const autorizado = await this.repository.esDocenteDeSeccion(user.id, matInfo.seccionId);
            if (!autorizado) {
                throw new _common.ForbiddenException(_constants.MENSAJES_CONDUCTA.FUERA_DE_ALCANCE);
            }
        }
        await this.catalogos.exigirDisponible("tipo_observacion", dto.tipo);
        const id = await this.repository.crearObservacion(dto, user.id);
        await this.auditService.log({
            usuarioId: user.id,
            accion: "crear",
            tabla: "observaciones_estudiante",
            registroId: id,
            valorNuevo: {
                matriculaId: dto.matriculaId,
                tipo: dto.tipo,
                esConfidencial: dto.esConfidencial
            },
            direccionIp: ip
        });
        return {
            id,
            message: "Observación registrada exitosamente."
        };
    }
    /**
   * Obtiene una observación verificando los permisos de confidencialidad.
   */ async obtenerObservacionPorId(id, user) {
        const obs = await this.repository.obtenerObservacionPorId(id);
        if (!obs) {
            throw new _common.NotFoundException(_constants.MENSAJES_CONDUCTA.OBSERVACION_NO_ENCONTRADA);
        }
        const tieneAcceso = await this.validarAccesoObservacion(obs, user);
        if (!tieneAcceso) {
            throw new _common.ForbiddenException(_constants.MENSAJES_CONDUCTA.SIN_ACCESO_OBSERVACION);
        }
        return obs;
    }
    /**
   * Valida si un usuario tiene acceso a consultar una observación según su nivel de confidencialidad.
   */ async validarAccesoObservacion(obs, user) {
        const rol = (user.rol || "").toLowerCase();
        // Directores, subdirectores y administradores siempre ven todas las observaciones
        if (ROLES_ALCANCE_COLEGIO.includes(rol)) {
            return true;
        }
        // Quien registró la observación siempre la ve
        if (obs.registradoPorId === user.id) {
            return true;
        }
        // Usuarios con permiso explícito de ver confidenciales (ej. Psicología)
        if (user.permisos?.includes("observaciones.ver_confidenciales")) {
            return true;
        }
        const matInfo = await this.repository.obtenerInfoMatricula(obs.matriculaId);
        if (!matInfo) return false;
        // El propio estudiante ve sus observaciones (v2.0, P-17)
        if (matInfo.estudianteUsuarioId && matInfo.estudianteUsuarioId === user.id) {
            return true;
        }
        if (rol === "estudiante") {
            const esEstudiante = await this.repository.esEstudianteDeMatricula(user.id, obs.matriculaId);
            if (esEstudiante) return true;
        }
        // Los apoderados del estudiante ven las observaciones
        if (rol === "apoderado") {
            const esApoderado = await this.repository.esApoderadoDeEstudiante(user.id, obs.matriculaId);
            if (esApoderado) return true;
        }
        // El tutor de la sección ve las observaciones
        if (matInfo.tutorUsuarioId && matInfo.tutorUsuarioId === user.id) {
            return true;
        }
        // Si la observación NO es confidencial, la ven los docentes de la sección
        if (!obs.esConfidencial) {
            const esDocente = await this.repository.esDocenteDeSeccion(user.id, matInfo.seccionId);
            if (esDocente) return true;
        }
        return false;
    }
    /**
   * Lista incidencias con filtros y validación de acceso por rol.
   */ async listarIncidencias(dto, user) {
        const rol = (user.rol || "").toLowerCase();
        // Control de acceso para apoderado
        if (rol === "apoderado") {
            if (!dto.matriculaId) {
                const matriculasHijos = await this.repository.obtenerMatriculasDeUsuario?.(user.id, "apoderado");
                if (!matriculasHijos?.length) {
                    return {
                        data: [],
                        nextCursor: null,
                        hasMore: false
                    };
                }
                dto = {
                    ...dto,
                    matriculaId: matriculasHijos[0]
                };
            } else {
                const esHijo = await this.repository.esApoderadoDeEstudiante(user.id, dto.matriculaId);
                if (!esHijo) {
                    throw new _common.ForbiddenException(_constants.MENSAJES_CONDUCTA.SIN_ACCESO_ESTUDIANTE);
                }
            }
        }
        // Control de acceso para estudiante
        if (rol === "estudiante") {
            if (!dto.matriculaId) {
                const matriculasPropias = await this.repository.obtenerMatriculasDeUsuario?.(user.id, "estudiante");
                if (!matriculasPropias?.length) {
                    return {
                        data: [],
                        nextCursor: null,
                        hasMore: false
                    };
                }
                dto = {
                    ...dto,
                    matriculaId: matriculasPropias[0]
                };
            } else {
                const esSuyo = await this.repository.esEstudianteDeMatricula(user.id, dto.matriculaId);
                if (!esSuyo) {
                    throw new _common.ForbiddenException(_constants.MENSAJES_CONDUCTA.SIN_ACCESO_ESTUDIANTE);
                }
            }
        }
        // Otros docentes y perfiles solo ven lo que registraron o lo de la sección que tutoran.
        return this.repository.listarIncidencias(dto, this.veTodaLaConducta(rol) ? undefined : user.id);
    }
    /**
   * Lista observaciones filtrando confidenciales según permisos del usuario.
   */ async listarObservaciones(dto, user) {
        const rol = (user.rol || "").toLowerCase();
        if (rol === "apoderado") {
            if (!dto.matriculaId) {
                const matriculasHijos = await this.repository.obtenerMatriculasDeUsuario?.(user.id, "apoderado");
                if (!matriculasHijos?.length) {
                    return {
                        data: [],
                        nextCursor: null,
                        hasMore: false
                    };
                }
                dto = {
                    ...dto,
                    matriculaId: matriculasHijos[0]
                };
            } else {
                const esHijo = await this.repository.esApoderadoDeEstudiante(user.id, dto.matriculaId);
                if (!esHijo) {
                    throw new _common.ForbiddenException(_constants.MENSAJES_CONDUCTA.SIN_ACCESO_ESTUDIANTE);
                }
            }
        }
        if (rol === "estudiante") {
            if (!dto.matriculaId) {
                const matriculasPropias = await this.repository.obtenerMatriculasDeUsuario?.(user.id, "estudiante");
                if (!matriculasPropias?.length) {
                    return {
                        data: [],
                        nextCursor: null,
                        hasMore: false
                    };
                }
                dto = {
                    ...dto,
                    matriculaId: matriculasPropias[0]
                };
            } else {
                const esSuyo = await this.repository.esEstudianteDeMatricula(user.id, dto.matriculaId);
                if (!esSuyo) {
                    throw new _common.ForbiddenException(_constants.MENSAJES_CONDUCTA.SIN_ACCESO_ESTUDIANTE);
                }
            }
        }
        const result = await this.repository.listarObservaciones(dto);
        // Filtrar aquellas confidenciales a las que no tenga acceso
        const filtradas = [];
        for (const obs of result.data){
            const puedeVer = await this.validarAccesoObservacion(obs, user);
            if (puedeVer) {
                filtradas.push(obs);
            }
        }
        return {
            data: filtradas,
            nextCursor: result.nextCursor,
            hasMore: result.hasMore
        };
    }
    /**
   * Obtiene el resumen de conducta y métricas por bimestre para la ficha del estudiante.
   */ async obtenerResumenConducta(matriculaId, user) {
        const rol = (user.rol || "").toLowerCase();
        if (rol === "apoderado") {
            const esHijo = await this.repository.esApoderadoDeEstudiante(user.id, matriculaId);
            if (!esHijo) {
                throw new _common.ForbiddenException(_constants.MENSAJES_CONDUCTA.SIN_ACCESO_ESTUDIANTE);
            }
        }
        if (rol === "estudiante") {
            const esSuyo = await this.repository.esEstudianteDeMatricula(user.id, matriculaId);
            if (!esSuyo) {
                throw new _common.ForbiddenException(_constants.MENSAJES_CONDUCTA.SIN_ACCESO_ESTUDIANTE);
            }
        }
        if (!this.veTodaLaConducta(rol)) {
            const matricula = await this.repository.obtenerInfoMatricula(matriculaId);
            if (matricula?.tutorUsuarioId !== user.id) {
                throw new _common.ForbiddenException(_constants.MENSAJES_CONDUCTA.SIN_ACCESO_ESTUDIANTE);
            }
        }
        return this.repository.obtenerResumenConducta(matriculaId);
    }
    /** Dirección ve todo el colegio; estudiante y apoderado ya quedaron limitados a lo suyo. */ veTodaLaConducta(rol) {
        return [
            "estudiante",
            "apoderado",
            ...ROLES_ALCANCE_COLEGIO
        ].includes(rol);
    }
    constructor(repository, auditService, notificacionesService, catalogos){
        this.repository = repository;
        this.auditService = auditService;
        this.notificacionesService = notificacionesService;
        this.catalogos = catalogos;
    }
};
ConductaService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _conductarepository.ConductaRepository === "undefined" ? Object : _conductarepository.ConductaRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _notificacionesservice.NotificacionesService === "undefined" ? Object : _notificacionesservice.NotificacionesService,
        typeof _catalogosservice.CatalogosService === "undefined" ? Object : _catalogosservice.CatalogosService
    ])
], ConductaService);

//# sourceMappingURL=conducta.service.js.map