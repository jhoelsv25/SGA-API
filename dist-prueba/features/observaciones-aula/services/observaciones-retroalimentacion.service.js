"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ObservacionesRetroalimentacionService", {
    enumerable: true,
    get: function() {
        return ObservacionesRetroalimentacionService;
    }
});
const _nodefs = /*#__PURE__*/ _interop_require_wildcard(require("node:fs"));
const _nodepath = /*#__PURE__*/ _interop_require_wildcard(require("node:path"));
const _nodecrypto = require("node:crypto");
const _common = require("@nestjs/common");
const _constants = require("../../../common/constants");
const _utils = require("../../marcaciones/utils");
const _constants1 = require("../constants");
const _utils1 = require("../utils");
const _observacionescomunservice = require("./observaciones-comun.service");
const _observacionesejecucionhelper = require("./observaciones-ejecucion.helper");
function _getRequireWildcardCache(nodeInterop) {
    if (typeof WeakMap !== "function") return null;
    var cacheBabelInterop = new WeakMap();
    var cacheNodeInterop = new WeakMap();
    return (_getRequireWildcardCache = function(nodeInterop) {
        return nodeInterop ? cacheNodeInterop : cacheBabelInterop;
    })(nodeInterop);
}
function _interop_require_wildcard(obj, nodeInterop) {
    if (!nodeInterop && obj && obj.__esModule) return obj;
    if (obj === null || typeof obj !== "object" && typeof obj !== "function") return {
        default: obj
    };
    var cache = _getRequireWildcardCache(nodeInterop);
    if (cache && cache.has(obj)) return cache.get(obj);
    var newObj = {
        __proto__: null
    };
    var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for(var key in obj){
        if (key !== "default" && Object.prototype.hasOwnProperty.call(obj, key)) {
            var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;
            if (desc && (desc.get || desc.set)) Object.defineProperty(newObj, key, desc);
            else newObj[key] = obj[key];
        }
    }
    newObj.default = obj;
    if (cache) cache.set(obj, newObj);
    return newObj;
}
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
let ObservacionesRetroalimentacionService = class ObservacionesRetroalimentacionService {
    get repo() {
        return this.comun.repository;
    }
    async registrarReunion(id, dto, actor) {
        const obs = await this.comun.cargar(id);
        this.comun.exigirObservador(actor, obs);
        (0, _observacionesejecucionhelper.exigirEstado)(obs, "calificada", _constants1.MENSAJES_OBSERVACION.RETRO_NO_DISPONIBLE);
        if ((0, _utils1.minutosEntre)(dto.horaInicio, dto.horaFin) <= 0) {
            throw new _common.BadRequestException(_constants1.MENSAJES_OBSERVACION.HORA_FIN_INVALIDA);
        }
        await this.repo.actualizar(id, {
            retroFecha: dto.fecha,
            retroHoraInicio: dto.horaInicio,
            retroHoraFin: dto.horaFin,
            retroResumen: dto.resumen.trim()
        });
        await this.comun.auditar(actor, "actualizar", "observaciones_aula", id, {
            reunion: dto.fecha
        });
        return {
            observacion: await this.comun.cargar(id)
        };
    }
    exigirFechaRevision(obs, fecha) {
        if (!obs.retroFecha) throw new _common.BadRequestException(_constants1.MENSAJES_OBSERVACION.RETRO_SIN_REUNION);
        if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha) || fecha <= obs.retroFecha) {
            throw new _common.BadRequestException(_constants1.MENSAJES_OBSERVACION.REVISION_ANTERIOR);
        }
    }
    async agregarCompromiso(id, dto, actor) {
        const obs = await this.comun.cargar(id);
        this.comun.exigirObservador(actor, obs);
        (0, _observacionesejecucionhelper.exigirEstado)(obs, "calificada", _constants1.MENSAJES_OBSERVACION.RETRO_NO_DISPONIBLE);
        const descripcion = dto.descripcion?.trim();
        if (!descripcion || !dto.fechaRevision) {
            throw new _common.BadRequestException(_constants1.MENSAJES_OBSERVACION.COMPROMISO_INCOMPLETO);
        }
        (0, _observacionesejecucionhelper.exigirDesempeno)(dto.desempeno);
        this.exigirFechaRevision(obs, dto.fechaRevision);
        const compromiso = await this.repo.crearCompromiso({
            observacionId: id,
            desempeno: dto.desempeno,
            descripcion,
            fechaRevision: dto.fechaRevision,
            creadoPorId: actor.id
        });
        await this.comun.auditar(actor, "crear", "observaciones_aula_compromisos", compromiso.id, {
            observacionId: id,
            desempeno: dto.desempeno,
            fechaRevision: dto.fechaRevision
        });
        return {
            compromiso
        };
    }
    async corregirCompromiso(id, compromisoId, dto, actor) {
        const obs = await this.comun.cargar(id);
        const actual = await this.repo.compromisoVigente(compromisoId);
        if (!actual || actual.observacionId !== id) {
            throw new _common.NotFoundException(_constants1.MENSAJES_OBSERVACION.COMPROMISO_NO_ENCONTRADO);
        }
        const descripcion = dto.descripcion?.trim() || actual.descripcion;
        const fechaRevision = dto.fechaRevision ?? actual.fechaRevision;
        if (descripcion === actual.descripcion && fechaRevision === actual.fechaRevision) {
            throw new _common.BadRequestException(_constants1.MENSAJES_OBSERVACION.SIN_CAMBIOS);
        }
        if (fechaRevision !== actual.fechaRevision) this.exigirFechaRevision(obs, fechaRevision);
        if (obs.estado === "calificada") {
            // Borrador: el observador edita libremente, sin versión.
            this.comun.exigirObservador(actor, obs);
            await this.repo.editarCompromisoEnSitio(actual.id, descripcion, fechaRevision);
            return {
                compromiso: await this.repo.compromisoVigente(compromisoId)
            };
        }
        if (obs.estado !== "retroalimentada") {
            throw new _common.BadRequestException(_constants1.MENSAJES_OBSERVACION.RETRO_NO_DISPONIBLE);
        }
        (0, _observacionesejecucionhelper.exigirCorrector)(actor, obs);
        const motivo = dto.motivo?.trim();
        if (!motivo) throw new _common.BadRequestException(_constants1.MENSAJES_OBSERVACION.MOTIVO_CAMBIO);
        const version = await this.repo.nuevaVersionCompromiso(actual, {
            descripcion,
            fechaRevision
        }, motivo, actor.id);
        await this.comun.auditar(actor, "actualizar", "observaciones_aula_compromisos", actual.id, {
            version,
            descripcion,
            fechaRevision,
            motivo
        }, {
            version: actual.version,
            descripcion: actual.descripcion
        });
        await this.comun.notificarDocente(obs.docenteId, "Se corrigió un compromiso de mejora", `Se actualizó el compromiso: ${descripcion}. Motivo: ${motivo}`, id, true);
        return {
            compromiso: await this.repo.compromisoVigente(compromisoId),
            version
        };
    }
    async cerrarRetroalimentacion(id, dto, actor) {
        const obs = await this.comun.cargar(id);
        this.comun.exigirObservador(actor, obs);
        (0, _observacionesejecucionhelper.exigirEstado)(obs, "calificada", _constants1.MENSAJES_OBSERVACION.RETRO_NO_DISPONIBLE);
        if (!obs.retroFecha) throw new _common.BadRequestException(_constants1.MENSAJES_OBSERVACION.RETRO_SIN_REUNION);
        const compromisos = await this.repo.compromisosVigentes(id);
        if (compromisos.length === 0) {
            const califs = await this.repo.calificacionesVigentes(id);
            const todosIV = califs.length === _constants1.CANTIDAD_DESEMPENOS && califs.every((c)=>c.nivel === 4);
            if (!(dto.sinCompromisos && todosIV)) {
                throw new _common.BadRequestException(_constants1.MENSAJES_OBSERVACION.RETRO_SIN_COMPROMISOS);
            }
        }
        await this.repo.actualizar(id, {
            estado: "retroalimentada",
            retroalimentadaEn: new Date().toISOString()
        });
        await this.comun.auditar(actor, "actualizar", "observaciones_aula", id, {
            estado: "retroalimentada",
            sinCompromisos: compromisos.length === 0
        }, {
            estado: obs.estado
        });
        await this.comun.notificarDocente(obs.docenteId, "Su observación de aula ya está disponible", _constants1.MENSAJES_OBSERVACION.RETRO_REGISTRADA, id, true);
        return {
            observacion: await this.comun.cargar(id),
            mensaje: _constants1.MENSAJES_OBSERVACION.RETRO_REGISTRADA
        };
    }
    async subirArchivoFirmado(id, archivo, actor) {
        const obs = await this.comun.cargar(id);
        this.comun.exigirObservador(actor, obs);
        (0, _observacionesejecucionhelper.exigirEstado)(obs, "retroalimentada", _constants1.MENSAJES_OBSERVACION.SOLO_RETROALIMENTADA);
        const valido = archivo && _constants1.ARCHIVO_MIME_TYPES.includes(archivo.mimetype) && archivo.size <= _constants1.ARCHIVO_TAMANO_MAXIMO_BYTES;
        if (!archivo || !valido) throw new _common.BadRequestException(_constants1.MENSAJES_OBSERVACION.ARCHIVO_INVALIDO);
        const extension = archivo.mimetype === "application/pdf" ? ".pdf" : archivo.mimetype === "image/png" ? ".png" : ".jpg";
        const nombre = `${(0, _nodecrypto.randomUUID)()}${extension}`;
        const carpeta = _nodepath.join(process.cwd(), "uploads", "observaciones");
        _nodefs.mkdirSync(carpeta, {
            recursive: true
        });
        _nodefs.writeFileSync(_nodepath.join(carpeta, nombre), archivo.buffer);
        const url = `/uploads/observaciones/${nombre}`;
        await this.repo.crearArchivo({
            observacionId: id,
            url,
            nombreOriginal: archivo.originalname,
            subidoPorId: actor.id
        });
        await this.comun.auditar(actor, "crear", "observaciones_aula_archivos", id, {
            url
        });
        return {
            archivos: await this.repo.archivos(id)
        };
    }
    async cerrarCompromiso(compromisoId, dto, actor) {
        const actual = await this.repo.compromisoVigente(compromisoId);
        if (!actual) throw new _common.NotFoundException(_constants1.MENSAJES_OBSERVACION.COMPROMISO_NO_ENCONTRADO);
        const obs = await this.comun.cargar(actual.observacionId);
        (0, _observacionesejecucionhelper.exigirNoEvaluado)(actor, obs);
        if (actual.estado !== "pendiente") {
            throw new _common.ConflictException(_constants1.MENSAJES_OBSERVACION.COMPROMISO_CERRADO);
        }
        const observacion = dto.observacion?.trim();
        if (!observacion) throw new _common.BadRequestException(_constants1.MENSAJES_OBSERVACION.SIN_MOTIVO);
        // El cierre del bimestre no bloquea el seguimiento de compromisos.
        await this.repo.cerrarCompromiso(actual.id, dto.resultado, observacion, actor.id);
        await this.comun.auditar(actor, "actualizar", "observaciones_aula_compromisos", actual.id, {
            estado: dto.resultado,
            observacion
        }, {
            estado: actual.estado
        });
        return {
            compromiso: await this.repo.compromisoVigente(compromisoId),
            mensaje: (0, _constants1.mensajeCompromisoCerradoObs)(dto.resultado),
            sugerirReobservacion: dto.resultado === "no_cumplido"
        };
    }
    /** «Seguimientos por revisar»: compromisos pendientes cuya fecha de revisión llegó. */ async seguimientosPorRevisar() {
        const hoy = (0, _utils.ahoraEnColegio)().fecha;
        const filas = await this.repo.compromisosPorRevisar(hoy);
        return filas.map((f)=>({
                ...f,
                vencido: f.fechaRevision < hoy
            }));
    }
    /**
   * Recordatorio del día de revisión: al observador y a quien tenga la opción «Observaciones de
   * aula», una sola vez por compromiso y fecha, y una sola notificación por persona (P-71, P-72).
   * Si el sistema estuvo caído, el recordatorio sale al reanudarse.
   */ async recordarRevisiones(hoy = (0, _utils.ahoraEnColegio)().fecha) {
        const compromisos = await this.repo.compromisosPorRevisar(hoy);
        const conOpcion = compromisos.length ? await this.repo.usuariosConOpcion(_constants.MENU_OBSERVACIONES_AULA) : [];
        let enviados = 0;
        for (const c of compromisos){
            const clave = `obs-compromiso:${c.compromisoId}:${c.fechaRevision}`;
            if (!await this.repo.registrarAlertaEnviada(clave)) continue;
            const destinatarios = new Set(conOpcion);
            if (await this.repo.usuarioActivo(c.observadorUsuarioId)) {
                destinatarios.add(c.observadorUsuarioId);
            }
            for (const usuarioId of destinatarios){
                await this.comun.notificarUsuario(usuarioId, "Revisión de compromiso de mejora", (0, _constants1.mensajeRecordatorioRevision)(c.docenteApellido, c.descripcion), "recordatorio", c.observacionId);
                enviados += 1;
            }
        }
        return enviados;
    }
    constructor(comun){
        this.comun = comun;
    }
};
ObservacionesRetroalimentacionService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _observacionescomunservice.ObservacionesComunService === "undefined" ? Object : _observacionescomunservice.ObservacionesComunService
    ])
], ObservacionesRetroalimentacionService);

//# sourceMappingURL=observaciones-retroalimentacion.service.js.map