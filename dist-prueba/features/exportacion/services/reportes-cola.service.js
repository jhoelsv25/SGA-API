"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ReportesColaService", {
    enumerable: true,
    get: function() {
        return ReportesColaService;
    }
});
const _common = require("@nestjs/common");
const _bullmq = require("@nestjs/bullmq");
const _bullmq1 = require("bullmq");
const _fs = require("fs");
const _promises = require("node:fs/promises");
const _path = require("path");
const _nestjscls = require("nestjs-cls");
const _aniolectivo = require("../../../common/anio-lectivo");
const _auditservice = require("../../../common/services/audit.service");
const _queuesconstants = require("../../../core/queues/queues.constants");
const _constants = require("../constants");
const _exportacionservice = require("../exportacion.service");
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
let ReportesColaService = class ReportesColaService {
    async encolar(dto, user, ip) {
        this.exigirPermisoRol(dto.tipo, user.role);
        if (dto.tipo === "libretas" && !dto.periodoId) {
            throw new _common.BadRequestException("Debe seleccionar un período (bimestre) para generar el reporte de libretas.");
        }
        const anioAcademicoId = dto.anioAcademicoId ?? this.anioLectivo.id();
        const job = await this.cola.add(_constants.JOB_GENERAR_REPORTE, {
            dto,
            anioAcademicoId,
            usuario: user,
            ip
        }, {
            attempts: 2,
            backoff: {
                type: "exponential",
                delay: 3000
            },
            removeOnComplete: {
                age: 7200,
                count: 100
            },
            removeOnFail: {
                age: 7200,
                count: 50
            }
        });
        return {
            jobId: String(job.id),
            tipo: dto.tipo,
            etiqueta: _constants.ETIQUETA_TIPO_REPORTE[dto.tipo],
            estado: "encolado",
            progreso: 0,
            mensajeEstado: "Preparando reporte...",
            nombreArchivo: null,
            tamanoBytes: null,
            totalFilas: null,
            disponibleDescarga: false,
            creadoEn: new Date(job.timestamp).toISOString(),
            finalizadoEn: null,
            error: null
        };
    }
    async procesarTrabajo(job) {
        const { dto, anioAcademicoId, usuario, ip } = job.data;
        const etiqueta = _constants.ETIQUETA_TIPO_REPORTE[dto.tipo];
        await job.updateProgress(15);
        const generado = await this.cls.run(async ()=>{
            if (anioAcademicoId) {
                this.cls.set(_aniolectivo.CLS_ANIO_ACADEMICO_ID, anioAcademicoId);
            }
            await job.updateProgress(35);
            return this.generarSegunTipo(dto, anioAcademicoId, usuario);
        });
        await job.updateProgress(80);
        const registroAuditoriaId = dto.seccionId ?? dto.gradoId ?? dto.periodoId ?? anioAcademicoId ?? undefined;
        if (generado.totalFilas === 0) {
            await this.auditService.log({
                usuarioId: usuario.id,
                accion: "crear",
                tabla: "reportes",
                registroId: registroAuditoriaId,
                valorNuevo: {
                    jobId: String(job.id),
                    tipo: dto.tipo,
                    etiqueta,
                    totalFilas: 0,
                    sinRegistros: true
                },
                direccionIp: ip
            });
            await job.updateProgress(100);
            return {
                nombreArchivo: generado.nombreArchivo,
                rutaArchivo: null,
                tamanoBytes: 0,
                totalFilas: 0,
                etiqueta
            };
        }
        await (0, _promises.mkdir)(_constants.DIRECTORIO_REPORTES_TEMP, {
            recursive: true
        });
        const rutaArchivo = (0, _path.join)(_constants.DIRECTORIO_REPORTES_TEMP, `${String(job.id)}.xlsx`);
        await (0, _promises.writeFile)(rutaArchivo, generado.buffer);
        await this.limpiarArchivosVencidos();
        await this.auditService.log({
            usuarioId: usuario.id,
            accion: "crear",
            tabla: "reportes",
            registroId: registroAuditoriaId,
            valorNuevo: {
                jobId: String(job.id),
                tipo: dto.tipo,
                etiqueta,
                anioAcademicoId: anioAcademicoId ?? null,
                periodoId: dto.periodoId ?? null,
                gradoId: dto.gradoId ?? null,
                seccionId: dto.seccionId ?? null,
                nombreArchivo: generado.nombreArchivo,
                tamanoBytes: generado.buffer.length,
                totalFilas: generado.totalFilas
            },
            direccionIp: ip
        });
        await job.updateProgress(100);
        return {
            nombreArchivo: generado.nombreArchivo,
            rutaArchivo,
            tamanoBytes: generado.buffer.length,
            totalFilas: generado.totalFilas,
            etiqueta
        };
    }
    async listarTrabajosUsuario(user) {
        const trabajos = await this.cola.getJobs([
            "waiting",
            "active",
            "delayed",
            "completed",
            "failed"
        ], 0, 40, false);
        const propios = trabajos.filter((job)=>job.data?.usuario?.id === user.id).sort((a, b)=>(b.timestamp ?? 0) - (a.timestamp ?? 0)).slice(0, 15);
        return Promise.all(propios.map((job)=>this.mapearTrabajo(job)));
    }
    async obtenerTrabajo(jobId, user) {
        const job = await this.cola.getJob(jobId);
        if (!job) {
            throw new _common.NotFoundException("Trabajo de reporte no encontrado o expirado.");
        }
        if (job.data?.usuario?.id !== user.id && user.role !== "Administrador") {
            throw new _common.ForbiddenException("No tiene permiso para consultar este reporte.");
        }
        return this.mapearTrabajo(job);
    }
    async obtenerArchivoDescarga(jobId, user, ip) {
        const job = await this.cola.getJob(jobId);
        if (!job) {
            throw new _common.NotFoundException("Reporte no encontrado o expirado.");
        }
        if (job.data?.usuario?.id !== user.id && user.role !== "Administrador") {
            throw new _common.ForbiddenException("No tiene permiso para descargar este reporte.");
        }
        const estado = await job.getState();
        if (estado !== "completed" || !job.returnvalue) {
            throw new _common.BadRequestException("El reporte aún no ha terminado de generarse.");
        }
        const { rutaArchivo, nombreArchivo } = job.returnvalue;
        if (!rutaArchivo || !(0, _fs.existsSync)(rutaArchivo)) {
            throw new _common.NotFoundException("El archivo temporal no está disponible o no tuvo registros. Genere nuevamente el reporte.");
        }
        const registroAuditoriaId = job.data.dto.seccionId ?? job.data.dto.gradoId ?? job.data.dto.periodoId ?? job.data.anioAcademicoId ?? undefined;
        await this.auditService.log({
            usuarioId: user.id,
            accion: "actualizar",
            tabla: "reportes",
            registroId: registroAuditoriaId,
            valorNuevo: {
                jobId: String(job.id),
                evento: "descarga",
                nombreArchivo
            },
            direccionIp: ip
        });
        return {
            rutaArchivo,
            nombreArchivo
        };
    }
    async eliminarTrabajo(jobId, user) {
        const job = await this.cola.getJob(jobId);
        if (!job) return;
        if (job.data?.usuario?.id !== user.id && user.role !== "Administrador") {
            throw new _common.ForbiddenException("No tiene permiso para quitar este reporte.");
        }
        const estado = await job.getState();
        if (estado === "active" || estado === "waiting" || estado === "delayed") {
            throw new _common.BadRequestException("No se puede quitar un reporte mientras todavía está en proceso.");
        }
        const rutaArchivo = job.returnvalue?.rutaArchivo;
        if (rutaArchivo) {
            await (0, _promises.unlink)(rutaArchivo).catch(()=>undefined);
        }
        await job.remove();
    }
    async limpiarTrabajosUsuario(user) {
        const trabajos = await this.cola.getJobs([
            "completed",
            "failed"
        ], 0, 100, false);
        const propios = trabajos.filter((job)=>job.data?.usuario?.id === user.id);
        let eliminados = 0;
        for (const job of propios){
            const rutaArchivo = job.returnvalue?.rutaArchivo;
            if (rutaArchivo) {
                await (0, _promises.unlink)(rutaArchivo).catch(()=>undefined);
            }
            await job.remove().catch(()=>undefined);
            eliminados += 1;
        }
        return {
            eliminados
        };
    }
    exigirPermisoRol(tipo, rol) {
        const permitidos = _constants.ROLES_POR_TIPO_REPORTE[tipo] ?? [];
        if (!permitidos.includes(rol)) {
            throw new _common.ForbiddenException(`Su rol (${rol}) no tiene autorización para generar el reporte «${_constants.ETIQUETA_TIPO_REPORTE[tipo]}».`);
        }
    }
    async generarSegunTipo(dto, anioAcademicoId, user) {
        switch(dto.tipo){
            case "matriculas":
                return this.exportacion.matriculasExcel({
                    anioAcademicoId,
                    gradoId: dto.gradoId,
                    seccionId: dto.seccionId,
                    tipo: dto.tipoMatricula,
                    estado: dto.estado,
                    search: dto.search,
                    limit: 100
                }, user);
            case "marcaciones":
                return this.exportacion.marcacionesExcel({
                    periodoId: dto.periodoId,
                    desde: dto.desde,
                    hasta: dto.hasta,
                    seccionId: dto.seccionId,
                    tipoPersona: dto.tipoPersona
                }, user);
            case "libretas":
                if (!dto.periodoId) {
                    throw new _common.BadRequestException("El período (bimestre) es obligatorio para libretas.");
                }
                return this.exportacion.libretasExcel({
                    periodoId: dto.periodoId,
                    gradoId: dto.gradoId,
                    seccionId: dto.seccionId
                }, user);
            case "asistencia-seccion":
                return this.exportacion.asistenciaSeccionExcel({
                    gradoId: dto.gradoId,
                    seccionId: dto.seccionId,
                    periodoId: dto.periodoId,
                    desde: dto.desde,
                    hasta: dto.hasta
                }, user);
            case "asistencia-personal":
                return this.exportacion.asistenciaPersonalExcel({
                    periodoId: dto.periodoId,
                    desde: dto.desde,
                    hasta: dto.hasta,
                    tipoPersona: dto.tipoPersona === "docentes" || dto.tipoPersona === "administrativos" ? dto.tipoPersona : undefined
                }, user);
            case "personas":
                return this.exportacion.personasExcel({
                    search: dto.search,
                    tipoDocumento: dto.tipoDocumento
                }, user);
            case "estudiantes":
                return this.exportacion.estudiantesExcel({
                    search: dto.search
                }, user);
            case "docentes":
                return this.exportacion.docentesExcel({
                    search: dto.search
                }, user);
            case "apoderados":
                return this.exportacion.apoderadosExcel({
                    search: dto.search
                }, user);
            case "usuarios":
                return this.exportacion.usuariosExcel({
                    search: dto.search,
                    limit: 100
                }, user);
        }
    }
    async mapearTrabajo(job) {
        const rawState = await job.getState();
        let estado = "encolado";
        let mensajeEstado = "Preparando reporte...";
        if (rawState === "active") {
            estado = "procesando";
            mensajeEstado = "Consultando datos y construyendo Excel...";
        } else if (rawState === "completed") {
            estado = "completado";
            mensajeEstado = "Listo para descargar";
        } else if (rawState === "failed") {
            estado = "fallido";
            mensajeEstado = job.failedReason || "Ocurrió un error al generar el reporte.";
        }
        const progresoNum = typeof job.progress === "number" ? job.progress : 0;
        const resultado = estado === "completado" ? job.returnvalue : null;
        const sinRegistros = estado === "completado" && resultado?.totalFilas === 0;
        const disponibleDescarga = Boolean(!sinRegistros && resultado?.rutaArchivo && (0, _fs.existsSync)(resultado.rutaArchivo));
        const mensajeFinal = sinRegistros ? "No se encontraron registros con los filtros seleccionados." : estado === "completado" && !disponibleDescarga ? "Archivo expirado (genere nuevamente)" : mensajeEstado;
        return {
            jobId: String(job.id),
            tipo: job.data.dto.tipo,
            etiqueta: _constants.ETIQUETA_TIPO_REPORTE[job.data.dto.tipo],
            estado,
            progreso: estado === "completado" ? 100 : progresoNum,
            mensajeEstado: mensajeFinal,
            nombreArchivo: sinRegistros ? null : resultado?.nombreArchivo ?? null,
            tamanoBytes: resultado?.tamanoBytes ?? null,
            totalFilas: resultado?.totalFilas ?? null,
            disponibleDescarga,
            creadoEn: new Date(job.timestamp).toISOString(),
            finalizadoEn: job.finishedOn ? new Date(job.finishedOn).toISOString() : null,
            error: estado === "fallido" ? job.failedReason ?? "Error desconocido" : null
        };
    }
    async limpiarArchivosVencidos() {
        try {
            const archivos = await (0, _promises.readdir)(_constants.DIRECTORIO_REPORTES_TEMP);
            const ahora = Date.now();
            for (const nombre of archivos){
                const ruta = (0, _path.join)(_constants.DIRECTORIO_REPORTES_TEMP, nombre);
                const info = await (0, _promises.stat)(ruta).catch(()=>null);
                if (info && ahora - info.mtimeMs > _constants.TTL_ARCHIVO_REPORTE_MS) {
                    await (0, _promises.unlink)(ruta).catch(()=>undefined);
                }
            }
        } catch (err) {
            this.logger.warn(`No se pudo limpiar temporales de reportes: ${err.message}`);
        }
    }
    constructor(cola, exportacion, anioLectivo, cls, auditService){
        this.cola = cola;
        this.exportacion = exportacion;
        this.anioLectivo = anioLectivo;
        this.cls = cls;
        this.auditService = auditService;
        this.logger = new _common.Logger(ReportesColaService.name);
    }
};
ReportesColaService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _bullmq.InjectQueue)(_queuesconstants.QUEUES.REPORTS)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _bullmq1.Queue === "undefined" ? Object : _bullmq1.Queue,
        typeof _exportacionservice.ExportacionService === "undefined" ? Object : _exportacionservice.ExportacionService,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls,
        typeof _nestjscls.ClsService === "undefined" ? Object : _nestjscls.ClsService,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService
    ])
], ReportesColaService);

//# sourceMappingURL=reportes-cola.service.js.map