"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AulaMaterialesService", {
    enumerable: true,
    get: function() {
        return AulaMaterialesService;
    }
});
const _common = require("@nestjs/common");
const _aniolectivo = require("../../../common/anio-lectivo");
const _auditservice = require("../../../common/services/audit.service");
const _aniosservice = require("../../anio-escolar/anios.service");
const _utils = require("../../marcaciones/utils");
const _notificacionesservice = require("../../notificaciones/notificaciones.service");
const _constants = require("../constants");
const _repositories = require("../repositories");
const _utils1 = require("../utils");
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
let AulaMaterialesService = class AulaMaterialesService {
    async planificarMaterial(unidadId, dto, usuario, ip) {
        const unidad = await this.ctx.requerirUnidad(unidadId);
        const curso = await this.ctx.requerirCurso(unidad.cursoSeccionId);
        const docenteId = await this.ctx.exigirDocenteDelCurso(curso, usuario);
        const periodo = await this.ctx.periodoDeUnidad(unidad);
        this.ctx.exigirBimestreAbierto(periodo);
        const { horarioId, fecha } = await this.resolverFechaProgramada(curso, dto);
        this.ctx.exigirDentroDelBimestre(fecha, periodo);
        const dias = await this.ctx.diasPlanificacion();
        const hoy = (0, _utils.ahoraEnColegio)().fecha;
        const enVentana = (0, _utils1.estaEnVentana)(hoy, periodo.fechaInicio, dias);
        if (!enVentana && fecha < (0, _utils1.fechaMinimaFueraDeVentana)(hoy, dias)) {
            throw new _common.BadRequestException(_constants.MENSAJES_AULA_VIRTUAL.FECHA_MUY_CERCANA(dias));
        }
        const creado = await this.repository.crearMaterial({
            unidadId,
            docenteId,
            titulo: dto.titulo.trim(),
            descripcion: dto.descripcion?.trim() || null,
            tipo: dto.tipo,
            horarioId,
            esPlanificado: true,
            fechaCongelada: !enVentana,
            fechaProgramada: fecha,
            orden: await this.repository.siguienteOrdenMaterial(unidadId)
        });
        await this.ctx.auditar("crear", "materiales", creado.id, usuario.id, null, {
            accion: "planificar",
            titulo: creado.titulo,
            fechaProgramada: fecha,
            horarioId,
            congelada: !enVentana
        }, ip);
        return {
            mensaje: (0, _constants.mensajePlanificado)((0, _utils1.formatearFecha)(fecha)),
            material: await this.ctx.armarMaterial(creado, hoy, true)
        };
    }
    async actualizarMaterial(materialId, dto, usuario, ip) {
        const material = await this.ctx.requerirMaterial(materialId);
        const curso = await this.ctx.requerirCurso(material.cursoSeccionId);
        await this.ctx.exigirDocenteDelCurso(curso, usuario);
        const cambiaFecha = dto.fechaProgramada !== undefined || dto.fechaClase !== undefined || dto.horarioId !== undefined;
        let horarioId = material.horarioId;
        let fecha = material.fechaProgramada;
        if (cambiaFecha) {
            if (!material.esPlanificado) {
                throw new _common.BadRequestException(_constants.MENSAJES_AULA_VIRTUAL.SOLO_PLANIFICADOS);
            }
            const periodo = await this.ctx.periodoDeMaterial(material);
            this.ctx.exigirBimestreAbierto(periodo);
            const dias = await this.ctx.diasPlanificacion();
            const hoy = (0, _utils.ahoraEnColegio)().fecha;
            if (material.fechaCongelada || !(0, _utils1.estaEnVentana)(hoy, periodo.fechaInicio, dias)) {
                throw new _common.ForbiddenException(_constants.MENSAJES_AULA_VIRTUAL.FECHA_CONGELADA);
            }
            const resuelta = await this.resolverFechaProgramada(curso, {
                horarioId: dto.horarioId,
                fechaClase: dto.fechaClase,
                fechaProgramada: dto.fechaProgramada
            });
            this.ctx.exigirDentroDelBimestre(resuelta.fecha, periodo);
            horarioId = resuelta.horarioId;
            fecha = resuelta.fecha;
        }
        const actualizado = await this.repository.actualizarMaterial(materialId, {
            titulo: dto.titulo?.trim(),
            descripcion: dto.descripcion === undefined ? undefined : dto.descripcion.trim() || null,
            visible: dto.visible,
            ...cambiaFecha ? {
                horarioId,
                fechaProgramada: fecha
            } : {}
        });
        await this.ctx.auditar("actualizar", "materiales", materialId, usuario.id, {
            titulo: material.titulo,
            fechaProgramada: material.fechaProgramada,
            visible: material.visible
        }, {
            titulo: actualizado.titulo,
            fechaProgramada: actualizado.fechaProgramada,
            visible: actualizado.visible
        }, ip);
        return {
            mensaje: "Material actualizado.",
            material: await this.ctx.armarMaterial(actualizado, (0, _utils.ahoraEnColegio)().fecha, true)
        };
    }
    async publicarPlanificado(materialId, dto, archivoOArchivos, usuario, ip) {
        const material = await this.ctx.requerirMaterial(materialId);
        const curso = await this.ctx.requerirCurso(material.cursoSeccionId);
        await this.ctx.exigirDocenteDelCurso(curso, usuario);
        if (!material.vigente) throw new _common.BadRequestException(_constants.MENSAJES_AULA_VIRTUAL.MATERIAL_RETIRADO);
        if (material.publicadoEn) throw new _common.BadRequestException(_constants.MENSAJES_AULA_VIRTUAL.YA_PUBLICADO);
        const contenido = await this.prepararContenido(material.tipo, dto, archivoOArchivos, material.adjuntos ?? []);
        const ahora = (0, _utils.ahoraEnColegio)();
        const publicado = await this.repository.publicarMaterial(materialId, contenido, ahora.fechaHora, usuario.id);
        await this.ctx.auditar("actualizar", "materiales", materialId, usuario.id, {
            publicado: false
        }, {
            accion: "publicar",
            url: contenido.url,
            fechaProgramada: material.fechaProgramada
        }, ip);
        await this.avisarAEstudiantes(curso, publicado);
        const programada = material.fechaProgramada;
        const plazo = programada ? (0, _utils1.estadoPlazo)(programada, ahora.fechaHora, ahora.fecha) : null;
        const mensaje = plazo === "fuera_de_plazo" && programada ? (0, _constants.mensajeFueraDePlazo)((0, _utils1.formatearFecha)(programada)) : _constants.MENSAJES_AULA_VIRTUAL.PUBLICADO_A_TIEMPO;
        return {
            mensaje,
            material: await this.ctx.armarMaterial(publicado, ahora.fecha, true)
        };
    }
    async publicarExtra(unidadId, dto, archivoOArchivos, usuario, ip) {
        const unidad = await this.ctx.requerirUnidad(unidadId);
        const curso = await this.ctx.requerirCurso(unidad.cursoSeccionId);
        const docenteId = await this.ctx.exigirDocenteDelCurso(curso, usuario);
        const contenido = await this.prepararContenido(dto.tipo, dto, archivoOArchivos);
        const creado = await this.repository.crearMaterial({
            unidadId,
            docenteId,
            titulo: dto.titulo.trim(),
            descripcion: dto.descripcion?.trim() || null,
            tipo: dto.tipo,
            horarioId: null,
            esPlanificado: false,
            fechaCongelada: false,
            fechaProgramada: null,
            orden: await this.repository.siguienteOrdenMaterial(unidadId)
        });
        const ahora = (0, _utils.ahoraEnColegio)();
        const publicado = await this.repository.publicarMaterial(creado.id, contenido, ahora.fechaHora, usuario.id);
        await this.ctx.auditar("crear", "materiales", creado.id, usuario.id, null, {
            accion: "publicar_extra",
            titulo: creado.titulo,
            url: contenido.url
        }, ip);
        await this.avisarAEstudiantes(curso, publicado);
        return {
            mensaje: _constants.MENSAJES_AULA_VIRTUAL.MATERIAL_EXTRA_PUBLICADO,
            material: await this.ctx.armarMaterial(publicado, ahora.fecha, true)
        };
    }
    /** El reemplazo conserva la primera publicación: la medición del IGM no cambia. */ async reemplazarMaterial(materialId, dto, archivoOArchivos, usuario, ip) {
        const material = await this.ctx.requerirMaterial(materialId);
        const curso = await this.ctx.requerirCurso(material.cursoSeccionId);
        await this.ctx.exigirDocenteDelCurso(curso, usuario);
        if (!material.publicadoEn) throw new _common.BadRequestException(_constants.MENSAJES_AULA_VIRTUAL.NO_PUBLICADO);
        if (!material.vigente) throw new _common.BadRequestException(_constants.MENSAJES_AULA_VIRTUAL.MATERIAL_RETIRADO);
        const contenido = await this.prepararContenido(material.tipo, dto, archivoOArchivos, material.adjuntos ?? []);
        const reemplazado = await this.repository.reemplazarContenido(materialId, contenido, usuario.id);
        await this.ctx.auditar("actualizar", "materiales", materialId, usuario.id, {
            url: material.url
        }, {
            accion: "reemplazar",
            url: contenido.url
        }, ip);
        return {
            mensaje: "Material reemplazado. La versión anterior quedó en el historial.",
            material: await this.ctx.armarMaterial(reemplazado, (0, _utils.ahoraEnColegio)().fecha, true)
        };
    }
    async retirarMaterial(materialId, usuario, ip) {
        const material = await this.ctx.requerirMaterial(materialId);
        const curso = await this.ctx.requerirCurso(material.cursoSeccionId);
        await this.ctx.exigirDocenteDelCurso(curso, usuario);
        if (!material.publicadoEn) {
            throw new _common.BadRequestException(_constants.MENSAJES_AULA_VIRTUAL.SOLO_PUBLICADO_SE_RETIRA);
        }
        await this.repository.retirarMaterial(materialId);
        await this.ctx.auditar("actualizar", "materiales", materialId, usuario.id, {
            vigente: true
        }, {
            vigente: false,
            accion: "retirar"
        }, ip);
        return {
            mensaje: "Material retirado. Sigue contando en el IGM según su primera publicación."
        };
    }
    async resolverFechaProgramada(curso, datos) {
        if (datos.horarioId) {
            const bloque = await this.repository.findHorario(datos.horarioId);
            if (!bloque || bloque.cursoSeccionId !== curso.id || bloque.tipoBloque !== "clase") {
                throw new _common.BadRequestException(_constants.MENSAJES_AULA_VIRTUAL.BLOQUE_AJENO);
            }
            if (!datos.fechaClase) {
                throw new _common.BadRequestException(_constants.MENSAJES_AULA_VIRTUAL.BLOQUE_CLASE_REQUERIDO);
            }
            if ((0, _utils1.diaIsoDe)(datos.fechaClase) !== bloque.diaSemana) {
                throw new _common.BadRequestException(_constants.MENSAJES_AULA_VIRTUAL.FECHA_NO_COINCIDE_BLOQUE);
            }
            return {
                horarioId: bloque.id,
                fecha: datos.fechaClase
            };
        }
        if (!datos.fechaProgramada) {
            throw new _common.BadRequestException(_constants.MENSAJES_AULA_VIRTUAL.FECHA_REQUERIDA);
        }
        return {
            horarioId: null,
            fecha: datos.fechaProgramada
        };
    }
    async prepararContenido(tipo, dto, archivoOArchivos, existentes = []) {
        const archivos = (0, _utils1.normalizarArchivosSubidos)(archivoOArchivos);
        const enlacesSerializados = Array.isArray(dto.enlaces) ? JSON.stringify(dto.enlaces) : dto.enlaces;
        const enlaces = (0, _utils1.parsearEnlacesAdjuntos)(enlacesSerializados, dto.enlace);
        const conservados = dto.adjuntosConservados ? (0, _utils1.parsearAdjuntosConservados)(dto.adjuntosConservados, existentes).map((a)=>({
                tipo: a.tipo,
                url: a.url,
                nombre: a.nombre ?? null,
                tamanoBytes: null
            })) : [];
        if (archivos.length > 5) {
            throw new _common.BadRequestException("Puedes subir hasta 5 archivos por material.");
        }
        if (conservados.length + archivos.length + enlaces.length > 8) {
            throw new _common.BadRequestException("Un material puede tener como máximo 8 adjuntos en total.");
        }
        const maximoMb = await this.ctx.tamanoMaximoMb();
        const adjuntos = [
            ...conservados
        ];
        for (const url of enlaces){
            if (!(0, _utils1.esEnlaceValido)(url)) {
                throw new _common.BadRequestException(_constants.MENSAJES_AULA_VIRTUAL.ENLACE_INVALIDO);
            }
            adjuntos.push({
                tipo: "enlace",
                url,
                nombre: null,
                tamanoBytes: null
            });
        }
        for (const archivo of archivos){
            if (archivo.size > maximoMb * 1024 * 1024) {
                throw new _common.BadRequestException(_constants.MENSAJES_AULA_VIRTUAL.ARCHIVO_MUY_PESADO(maximoMb));
            }
            // Si el docente combina otros archivos cuando el tipo principal es enlace/video o documento,
            // validamos contra el formato del tipo cuando es un solo archivo; si hay varios o mixtos,
            // permitimos formatos seguros de aula.
            if (archivos.length === 1 && enlaces.length === 0 && !(0, _utils1.formatoPermitido)(tipo, archivo.originalname)) {
                throw new _common.BadRequestException(_constants.MENSAJES_AULA_VIRTUAL.FORMATO_NO_PERMITIDO);
            }
            const guardado = await this.ctx.guardarArchivoLocal(_constants.CARPETA_MATERIALES, archivo);
            adjuntos.push({
                tipo: "archivo",
                url: guardado.url,
                nombre: guardado.archivoNombre,
                tamanoBytes: guardado.archivoTamanoBytes
            });
        }
        if (adjuntos.length === 0) {
            if (tipo === "enlace") {
                throw new _common.BadRequestException(_constants.MENSAJES_AULA_VIRTUAL.ENLACE_INVALIDO);
            }
            throw new _common.BadRequestException(_constants.MENSAJES_AULA_VIRTUAL.ARCHIVO_REQUERIDO);
        }
        const primero = adjuntos[0];
        return {
            url: primero.url,
            archivoNombre: primero.nombre ?? null,
            archivoTamanoBytes: primero.tamanoBytes ?? null,
            adjuntos
        };
    }
    async avisarAEstudiantes(curso, material) {
        const destinatarios = await this.repository.usuariosEstudiantesDeSeccion(curso.seccionId, curso.anioAcademicoId);
        await Promise.all(destinatarios.map((usuarioId)=>this.notificaciones.enviar({
                usuarioId,
                titulo: `Nuevo material de ${curso.cursoNombre}`,
                mensaje: `Se publicó «${material.titulo}» en el aula virtual.`,
                tipo: "informacion",
                enlaceUrl: `/admin/aula-virtual/${curso.id}`
            })));
    }
    constructor(repository, aniosService, anioLectivoCls, notificaciones, auditService, contexto){
        this.repository = repository;
        this.notificaciones = notificaciones;
        this.ctx = contexto ?? new _aulacontextohelper.AulaContextoHelper(repository, aniosService, anioLectivoCls, auditService);
    }
};
AulaMaterialesService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(5, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.AulaVirtualRepository === "undefined" ? Object : _repositories.AulaVirtualRepository,
        typeof _aniosservice.AniosAcademicosService === "undefined" ? Object : _aniosservice.AniosAcademicosService,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls,
        typeof _notificacionesservice.NotificacionesService === "undefined" ? Object : _notificacionesservice.NotificacionesService,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _aulacontextohelper.AulaContextoHelper === "undefined" ? Object : _aulacontextohelper.AulaContextoHelper
    ])
], AulaMaterialesService);

//# sourceMappingURL=aula-materiales.service.js.map