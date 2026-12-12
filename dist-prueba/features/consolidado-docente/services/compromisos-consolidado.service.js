"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CompromisosConsolidadoService", {
    enumerable: true,
    get: function() {
        return CompromisosConsolidadoService;
    }
});
const _bullmq = require("@nestjs/bullmq");
const _common = require("@nestjs/common");
const _auditservice = require("../../../common/services/audit.service");
const _queuesconstants = require("../../../core/queues/queues.constants");
const _utils = require("../../marcaciones/utils");
const _notificacionesservice = require("../../notificaciones/notificaciones.service");
const _constants = require("../constants");
const _repositories = require("../repositories");
const _utils1 = require("../utils");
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
const FECHA_ISO = /^\d{4}-\d{2}-\d{2}$/;
let CompromisosConsolidadoService = class CompromisosConsolidadoService {
    async onModuleInit() {
        if (!this.cola) return;
        try {
            await this.cola.upsertJobScheduler(_constants.JOB_RECORDAR_COMPROMISOS, {
                pattern: _constants.CRON_RECORDAR_COMPROMISOS,
                tz: "America/Lima"
            }, {
                name: _constants.JOB_RECORDAR_COMPROMISOS,
                data: {}
            });
        } catch (error) {
            this.logger.warn(`No se pudo programar el recordatorio: ${error.message}`);
        }
    }
    exigirDirectorOAdmin(actor) {
        if (actor.role !== "Director" && actor.role !== "Administrador") {
            throw new _common.ForbiddenException(_constants.MENSAJES_CONSOLIDADO.NO_TIENE_PERMISO);
        }
    }
    conVencimiento(fila, hoy = (0, _utils.ahoraEnColegio)().fecha) {
        const { docenteApellido: _apellido, periodoId: _periodo, ...resto } = fila;
        return {
            ...resto,
            vencido: fila.estado === "pendiente" && !fila.anulado && fila.fechaRevision < hoy
        };
    }
    async exigirPropioSiEsDocente(actor, docenteId) {
        if (actor.role !== "Docente") return;
        const docente = await this.consolidados.obtenerDocenteDePersona(actor.personaId);
        if (!docente || docente.id !== docenteId) {
            throw new _common.ForbiddenException(_constants.MENSAJES_CONSOLIDADO.NO_TIENE_PERMISO);
        }
    }
    exigirFechaDeRevision(fecha) {
        if (!FECHA_ISO.test(fecha) || fecha < (0, _utils.ahoraEnColegio)().fecha) {
            throw new _common.BadRequestException(_constants.MENSAJES_CONSOLIDADO.COMPROMISO_FECHA_PASADA);
        }
    }
    async obtenerVigente(compromisoId) {
        const fila = await this.repository.obtenerVigente(compromisoId);
        if (!fila) throw new _common.NotFoundException(_constants.MENSAJES_CONSOLIDADO.COMPROMISO_NO_ENCONTRADO);
        return fila;
    }
    async registrar(dto, actor) {
        this.exigirDirectorOAdmin(actor);
        const consolidado = await this.consolidados.obtenerConsolidadoPorId(dto.consolidadoId);
        if (!consolidado) throw new _common.NotFoundException(_constants.MENSAJES_CONSOLIDADO.NO_ENCONTRADO);
        if (!_constants.DECISIONES_CON_COMPROMISO.includes(consolidado.decision)) {
            throw new _common.BadRequestException(_constants.MENSAJES_CONSOLIDADO.COMPROMISO_DECISION_NO_ADMITE);
        }
        const descripcion = dto.descripcion?.trim();
        if (!descripcion) {
            throw new _common.BadRequestException(_constants.MENSAJES_CONSOLIDADO.COMPROMISO_SIN_DESCRIPCION);
        }
        this.exigirFechaDeRevision(dto.fechaRevision);
        const creado = await this.repository.crear({
            consolidadoId: consolidado.id,
            docenteId: consolidado.docenteId,
            descripcion,
            fechaRevision: dto.fechaRevision,
            creadoPorId: actor.id
        });
        await this.auditService.log({
            usuarioId: actor.id,
            accion: "crear",
            tabla: "compromisos_consolidado",
            registroId: creado.id,
            valorNuevo: {
                compromisoId: creado.compromisoId,
                descripcion,
                fechaRevision: dto.fechaRevision
            }
        });
        await this.notificarDocente(creado.docenteId, "Nuevo compromiso de mejora", `Se registró un compromiso: ${descripcion}. Fecha de revisión: ${(0, _utils1.fechaDdMmYyyy)(dto.fechaRevision)}.`, consolidado.periodoId, creado.compromisoId);
        return {
            compromiso: this.conVencimiento(creado),
            mensaje: (0, _constants.mensajeCompromisoRegistrado)((0, _utils1.fechaDdMmYyyy)(dto.fechaRevision))
        };
    }
    /** Compromisos vigentes del docente en el bimestre del consolidado. */ async listar(consolidadoId, actor) {
        const consolidado = await this.consolidados.obtenerConsolidadoPorId(consolidadoId);
        if (!consolidado) throw new _common.NotFoundException(_constants.MENSAJES_CONSOLIDADO.NO_ENCONTRADO);
        await this.exigirPropioSiEsDocente(actor, consolidado.docenteId);
        const filas = await this.repository.listarVigentesDelConsolidado(consolidado.docenteId, consolidado.periodoId);
        const hoy = (0, _utils.ahoraEnColegio)().fecha;
        return filas.map((f)=>this.conVencimiento(f, hoy));
    }
    /** Detalle; el historial de versiones solo lo ve quien no es docente. */ async detalle(compromisoId, actor) {
        const vigente = await this.obtenerVigente(compromisoId);
        await this.exigirPropioSiEsDocente(actor, vigente.docenteId);
        const hoy = (0, _utils.ahoraEnColegio)().fecha;
        const historial = actor.role === "Docente" ? [] : (await this.repository.historial(compromisoId)).map((f)=>this.conVencimiento(f, hoy));
        return {
            compromiso: this.conVencimiento(vigente, hoy),
            historial
        };
    }
    async cerrar(compromisoId, dto, actor) {
        this.exigirDirectorOAdmin(actor);
        const actual = await this.obtenerVigente(compromisoId);
        if (actual.anulado) throw new _common.BadRequestException(_constants.MENSAJES_CONSOLIDADO.COMPROMISO_ANULADO);
        if (actual.estado !== "pendiente") {
            throw new _common.ConflictException(_constants.MENSAJES_CONSOLIDADO.COMPROMISO_CERRADO);
        }
        const observacion = dto.observacion?.trim();
        if (!observacion) {
            throw new _common.BadRequestException(_constants.MENSAJES_CONSOLIDADO.COMPROMISO_CIERRE_SIN_OBSERVACION);
        }
        await this.repository.cerrar(actual.id, dto.resultado, observacion, actor.id);
        await this.auditService.log({
            usuarioId: actor.id,
            accion: "actualizar",
            tabla: "compromisos_consolidado",
            registroId: actual.id,
            valorAnterior: {
                estado: actual.estado
            },
            valorNuevo: {
                estado: dto.resultado,
                observacion
            }
        });
        await this.notificarDocente(actual.docenteId, "Compromiso de mejora cerrado", `${(0, _constants.mensajeCompromisoCerrado)(dto.resultado)} ${observacion}`, actual.periodoId, actual.compromisoId);
        return {
            compromiso: await this.compromisoActualizado(compromisoId),
            mensaje: (0, _constants.mensajeCompromisoCerrado)(dto.resultado)
        };
    }
    /** Cambiar la fecha o la descripción crea una versión nueva; la anterior queda con vigencia 0. */ async reprogramar(compromisoId, dto, actor) {
        this.exigirDirectorOAdmin(actor);
        const actual = await this.obtenerVigente(compromisoId);
        if (actual.anulado) throw new _common.BadRequestException(_constants.MENSAJES_CONSOLIDADO.COMPROMISO_ANULADO);
        if (actual.estado !== "pendiente") {
            throw new _common.ConflictException(_constants.MENSAJES_CONSOLIDADO.COMPROMISO_NO_EDITABLE);
        }
        const fechaRevision = dto.fechaRevision ?? actual.fechaRevision;
        const descripcion = dto.descripcion?.trim() || actual.descripcion;
        if (fechaRevision === actual.fechaRevision && descripcion === actual.descripcion) {
            throw new _common.BadRequestException(_constants.MENSAJES_CONSOLIDADO.COMPROMISO_SIN_CAMBIOS);
        }
        if (fechaRevision !== actual.fechaRevision) this.exigirFechaDeRevision(fechaRevision);
        const nuevaId = await this.repository.reprogramar(actual, {
            fechaRevision,
            descripcion
        }, actor.id);
        await this.auditService.log({
            usuarioId: actor.id,
            accion: "actualizar",
            tabla: "compromisos_consolidado",
            registroId: nuevaId,
            valorAnterior: {
                version: actual.version,
                fechaRevision: actual.fechaRevision
            },
            valorNuevo: {
                version: actual.version + 1,
                fechaRevision,
                descripcion
            }
        });
        return {
            compromiso: await this.compromisoActualizado(compromisoId)
        };
    }
    /** Baja lógica con motivo: queda visible como «Anulado» y deja de contar como pendiente. */ async anular(compromisoId, dto, actor) {
        this.exigirDirectorOAdmin(actor);
        const actual = await this.obtenerVigente(compromisoId);
        if (actual.anulado) throw new _common.BadRequestException(_constants.MENSAJES_CONSOLIDADO.COMPROMISO_ANULADO);
        const motivo = dto.motivo?.trim();
        if (!motivo) {
            throw new _common.BadRequestException(_constants.MENSAJES_CONSOLIDADO.COMPROMISO_ANULACION_SIN_MOTIVO);
        }
        await this.repository.anular(actual.id, motivo, actor.id);
        await this.auditService.log({
            usuarioId: actor.id,
            accion: "actualizar",
            tabla: "compromisos_consolidado",
            registroId: actual.id,
            valorAnterior: {
                anulado: false
            },
            valorNuevo: {
                anulado: true,
                motivo
            }
        });
        return {
            compromiso: await this.compromisoActualizado(compromisoId)
        };
    }
    /** Acuse de lectura del docente: guarda fecha y hora, no cambia el estado ni es una aceptación. */ async marcarEnterado(compromisoId, actor) {
        if (actor.role !== "Docente") {
            throw new _common.ForbiddenException(_constants.MENSAJES_CONSOLIDADO.NO_TIENE_PERMISO);
        }
        const actual = await this.obtenerVigente(compromisoId);
        await this.exigirPropioSiEsDocente(actor, actual.docenteId);
        await this.repository.marcarEnterado(actual.id);
        await this.auditService.log({
            usuarioId: actor.id,
            accion: "actualizar",
            tabla: "compromisos_consolidado",
            registroId: actual.id,
            valorNuevo: {
                enterado: true
            }
        });
        return {
            compromiso: await this.compromisoActualizado(compromisoId),
            mensaje: _constants.MENSAJES_CONSOLIDADO.ENTERADO
        };
    }
    /**
   * Recordatorio del día de revisión al Director que registró el compromiso (o a los Directores
   * vigentes si ya no está activo). Una sola vez por compromiso y fecha de revisión (P-54).
   */ async recordarCompromisosDeHoy(fecha = (0, _utils.ahoraEnColegio)().fecha) {
        const compromisos = await this.repository.pendientesDeRevisarEl(fecha);
        let enviados = 0;
        for (const c of compromisos){
            if (!await this.repository.registrarAlertaEnviada(`compromiso:${c.compromisoId}:${fecha}`)) {
                continue;
            }
            const destinatarios = await this.repository.usuarioActivo(c.creadoPorId) ? [
                c.creadoPorId
            ] : await this.repository.usuariosConRol([
                _constants.ROL_DIRECTOR
            ]);
            for (const usuarioId of destinatarios){
                await this.notificacionesService.enviar({
                    usuarioId,
                    titulo: "Revisión de compromiso de mejora",
                    mensaje: (0, _constants.mensajeRecordatorioCompromiso)(c.docenteApellido, c.descripcion),
                    tipo: "recordatorio",
                    enlaceUrl: `/admin/consolidados-docentes?periodoId=${c.periodoId}&compromisoId=${c.compromisoId}`
                });
                enviados += 1;
            }
        }
        return enviados;
    }
    async compromisoActualizado(compromisoId) {
        return this.conVencimiento(await this.obtenerVigente(compromisoId));
    }
    async notificarDocente(docenteId, titulo, mensaje, periodoId, compromisoId) {
        try {
            const usuarioId = await this.repository.usuarioDeDocente(docenteId);
            if (!usuarioId) return;
            await this.notificacionesService.enviar({
                usuarioId,
                titulo,
                mensaje: mensaje.slice(0, 500),
                tipo: "informacion",
                enlaceUrl: `/admin/mi-seguimiento?periodoId=${periodoId}&compromisoId=${compromisoId}`
            });
        } catch (error) {
            // Un aviso fallido no debe deshacer el compromiso ya guardado.
            this.logger.warn(`No se pudo notificar al docente: ${error.message}`);
        }
    }
    constructor(repository, consolidados, auditService, notificacionesService, cola){
        this.repository = repository;
        this.consolidados = consolidados;
        this.auditService = auditService;
        this.notificacionesService = notificacionesService;
        this.cola = cola;
        this.logger = new _common.Logger(CompromisosConsolidadoService.name);
    }
};
CompromisosConsolidadoService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(4, (0, _common.Optional)()),
    _ts_param(4, (0, _bullmq.InjectQueue)(_queuesconstants.QUEUES.CONSOLIDADO_DOCENTE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.CompromisosConsolidadoRepository === "undefined" ? Object : _repositories.CompromisosConsolidadoRepository,
        typeof _repositories.ConsolidadoDocenteRepository === "undefined" ? Object : _repositories.ConsolidadoDocenteRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _notificacionesservice.NotificacionesService === "undefined" ? Object : _notificacionesservice.NotificacionesService,
        typeof Queue === "undefined" ? Object : Queue
    ])
], CompromisosConsolidadoService);

//# sourceMappingURL=compromisos-consolidado.service.js.map