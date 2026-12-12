"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AulaContextoHelper", {
    enumerable: true,
    get: function() {
        return AulaContextoHelper;
    }
});
const _common = require("@nestjs/common");
const _fs = /*#__PURE__*/ _interop_require_wildcard(require("fs"));
const _path = /*#__PURE__*/ _interop_require_wildcard(require("path"));
const _crypto = require("crypto");
const _aniolectivo = require("../../../common/anio-lectivo");
const _auditservice = require("../../../common/services/audit.service");
const _aniosservice = require("../../anio-escolar/anios.service");
const _constants = require("../constants");
const _repositories = require("../repositories");
const _utils = require("../utils");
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
let AulaContextoHelper = class AulaContextoHelper {
    async anioDeTrabajo() {
        const anioId = this.anioLectivoCls.id();
        const anio = anioId ? await this.aniosService.findById(anioId) : await this.aniosService.findEnCurso();
        return anio.id;
    }
    async periodoEnCursoDelAnio() {
        const anioId = await this.anioDeTrabajo();
        const periodo = await this.repository.findPeriodoEnCurso(anioId);
        if (!periodo) throw new _common.NotFoundException(_constants.MENSAJES_AULA_VIRTUAL.BIMESTRE_NO_ENCONTRADO);
        return periodo;
    }
    async diasPlanificacion() {
        return this.repository.leerVariableEntera(_constants.VARIABLES_MATERIAL.DIAS_PLANIFICACION, _constants.DIAS_PLANIFICACION_POR_DEFECTO);
    }
    async tamanoMaximoMb() {
        return this.repository.leerVariableEntera(_constants.VARIABLES_MATERIAL.TAMANO_MAXIMO_MB, _constants.TAMANO_MAXIMO_MB_POR_DEFECTO);
    }
    esRolDeSeguimiento(usuario) {
        return _constants.ROLES_SEGUIMIENTO_MATERIALES.includes(usuario.role);
    }
    async esDocenteDelCurso(curso, usuario) {
        if (!curso.docenteId) return false;
        const docenteId = await this.repository.findDocenteIdPorPersona(usuario.personaId);
        return docenteId === curso.docenteId;
    }
    /** Devuelve el id del docente asignado o rechaza si el usuario no lo es. */ async exigirDocenteDelCurso(curso, usuario) {
        if (!await this.esDocenteDelCurso(curso, usuario) || !curso.docenteId) {
            throw new _common.ForbiddenException(_constants.MENSAJES_AULA_VIRTUAL.AULA_AJENA);
        }
        return curso.docenteId;
    }
    async requerirCurso(cursoSeccionId) {
        const curso = await this.repository.findCurso(cursoSeccionId);
        if (!curso) throw new _common.NotFoundException(_constants.MENSAJES_AULA_VIRTUAL.AULA_NO_ENCONTRADA);
        return curso;
    }
    async requerirUnidad(unidadId) {
        const unidad = await this.repository.findUnidad(unidadId);
        if (!unidad) throw new _common.NotFoundException(_constants.MENSAJES_AULA_VIRTUAL.UNIDAD_NO_ENCONTRADA);
        return unidad;
    }
    async requerirMaterial(materialId) {
        const material = await this.repository.findMaterial(materialId);
        if (!material) throw new _common.NotFoundException(_constants.MENSAJES_AULA_VIRTUAL.MATERIAL_NO_ENCONTRADO);
        return material;
    }
    async requerirPeriodo(periodoId) {
        const periodo = await this.repository.findPeriodo(periodoId);
        if (!periodo) throw new _common.NotFoundException(_constants.MENSAJES_AULA_VIRTUAL.BIMESTRE_NO_ENCONTRADO);
        return periodo;
    }
    async periodoDeUnidad(unidad) {
        if (!unidad.periodoId) {
            throw new _common.BadRequestException(_constants.MENSAJES_AULA_VIRTUAL.BIMESTRE_NO_ENCONTRADO);
        }
        return this.requerirPeriodo(unidad.periodoId);
    }
    async periodoDeMaterial(material) {
        if (!material.periodoId) {
            throw new _common.BadRequestException(_constants.MENSAJES_AULA_VIRTUAL.BIMESTRE_NO_ENCONTRADO);
        }
        return this.requerirPeriodo(material.periodoId);
    }
    exigirBimestreAbierto(periodo) {
        if (periodo.estado === "cerrado") {
            throw new _common.BadRequestException(_constants.MENSAJES_AULA_VIRTUAL.BIMESTRE_CERRADO);
        }
    }
    exigirDentroDelBimestre(fecha, periodo) {
        if (fecha < periodo.fechaInicio || fecha > periodo.fechaFin) {
            throw new _common.BadRequestException(_constants.MENSAJES_AULA_VIRTUAL.FECHA_FUERA_BIMESTRE);
        }
    }
    async verificarParticipante(curso, usuario, permitirDirectivo = false) {
        const esDocente = await this.esDocenteDelCurso(curso, usuario);
        if (esDocente) return {
            esDocente: true,
            esEstudiante: false
        };
        const matricula = await this.repository.obtenerMatriculaActivaEstudiante(usuario.personaId, curso.seccionId);
        if (matricula) {
            return {
                esDocente: false,
                esEstudiante: true,
                matriculaId: matricula.id
            };
        }
        if (permitirDirectivo && this.esRolDeSeguimiento(usuario)) {
            return {
                esDocente: false,
                esEstudiante: false
            };
        }
        throw new _common.ForbiddenException(_constants.MENSAJES_INTERACCION.SIN_ACCESO);
    }
    async verificarAnioAbierto(cursoSeccionId) {
        const anio = await this.repository.obtenerAnioPorCursoSeccion(cursoSeccionId);
        const validacion = (0, _utils.validarAnioParaInteraccion)(anio?.estado);
        if (!validacion.valido) {
            throw new _common.BadRequestException(validacion.mensaje);
        }
    }
    async resolverHijoApoderado(apoderadoPersonaId, seccionId, estudianteId) {
        const hijos = await this.repository.estudiantesDeApoderadoEnSeccion?.(apoderadoPersonaId, seccionId) ?? [];
        if (hijos.length === 0) {
            throw new _common.ForbiddenException(_constants.MENSAJES_AULA_VIRTUAL.SIN_ACCESO_AULA);
        }
        const hijo = estudianteId ? hijos.find((h)=>h.estudianteId === estudianteId || h.personaId === estudianteId) : hijos[0];
        if (!hijo) {
            throw new _common.ForbiddenException(_constants.MENSAJES_AULA_VIRTUAL.SIN_ACCESO_AULA);
        }
        return hijo.matriculaId;
    }
    async armarMaterial(material, hoy, conGestion) {
        const sesion = material.horarioId && material.fechaProgramada ? await this.repository.findSesionDeBloque(material.horarioId, material.fechaProgramada) : null;
        const cambios = conGestion && material.esPlanificado ? await this.repository.historialCambiosFecha(material.id) : [];
        return {
            id: material.id,
            unidadId: material.unidadId,
            titulo: material.titulo,
            descripcion: material.descripcion,
            tipo: material.tipo,
            url: material.url,
            archivoNombre: material.archivoNombre,
            esPlanificado: material.esPlanificado,
            esExtra: !material.esPlanificado,
            visible: material.visible,
            vigente: material.vigente,
            fechaProgramada: material.fechaProgramada,
            fechaCongelada: material.fechaCongelada,
            // Se guarda en la hora del colegio: se entrega con su zona para que no se corra.
            publicadoEn: (0, _utils.conZonaDelColegio)(material.publicadoEn),
            plazo: material.esPlanificado && material.fechaProgramada ? (0, _utils.estadoPlazo)(material.fechaProgramada, material.publicadoEn, hoy) : null,
            horarioId: material.horarioId,
            sesionClase: sesion,
            solicitudAbierta: cambios.some((c)=>c.estado === "solicitada"),
            cambiosDeFecha: cambios
        };
    }
    async auditar(accion, tabla, registroId, usuarioId, valorAnterior, valorNuevo, ip) {
        await this.auditService.log({
            usuarioId,
            accion,
            tabla,
            registroId,
            valorAnterior,
            valorNuevo,
            direccionIp: ip
        });
    }
    async guardarArchivoLocal(subcarpeta, archivo, prefijoFecha = false) {
        const carpeta = _path.join(process.cwd(), "uploads", subcarpeta);
        await _fs.promises.mkdir(carpeta, {
            recursive: true
        });
        const extension = _path.extname(archivo.originalname).toLowerCase();
        const nombreBase = prefijoFecha ? `${Date.now()}-${(0, _crypto.randomUUID)().slice(0, 8)}` : (0, _crypto.randomUUID)();
        const nombreGuardado = `${nombreBase}${extension}`;
        await _fs.promises.writeFile(_path.join(carpeta, nombreGuardado), archivo.buffer);
        return {
            url: `/uploads/${subcarpeta}/${nombreGuardado}`,
            archivoNombre: archivo.originalname.slice(0, 255),
            archivoTamanoBytes: archivo.size
        };
    }
    constructor(repository, aniosService, anioLectivoCls, auditService){
        this.repository = repository;
        this.aniosService = aniosService;
        this.anioLectivoCls = anioLectivoCls;
        this.auditService = auditService;
    }
};
AulaContextoHelper = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.AulaVirtualRepository === "undefined" ? Object : _repositories.AulaVirtualRepository,
        typeof _aniosservice.AniosAcademicosService === "undefined" ? Object : _aniosservice.AniosAcademicosService,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService
    ])
], AulaContextoHelper);

//# sourceMappingURL=aula-contexto.helper.js.map