"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SeccionesService", {
    enumerable: true,
    get: function() {
        return SeccionesService;
    }
});
const _common = require("@nestjs/common");
const _aniolectivo = require("../../common/anio-lectivo");
const _auditservice = require("../../common/services/audit.service");
const _aniosservice = require("../anio-escolar/anios.service");
const _docentes = require("../docentes");
const _grados = require("../grados");
const _constants = require("./constants");
const _repositories = require("./repositories");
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
let SeccionesService = class SeccionesService {
    async create(dto, actorId, ip) {
        if (dto.vacantes <= 0) {
            throw new _common.BadRequestException(_constants.MENSAJES_SECCIONES.VACANTES_INVALIDAS);
        }
        const anio = await this.resolverAnio(true);
        const grado = await this.gradosService.findById(dto.gradoId);
        const nombreTrimmed = dto.nombre.trim();
        const seccionExistente = await this.seccionesRepo.findPorNombre(anio.id, dto.gradoId, nombreTrimmed);
        if (seccionExistente) {
            throw new _common.ConflictException((0, _utils.construirMensajeSeccionRepetida)(nombreTrimmed, grado.numero));
        }
        if (dto.tutorId) {
            const docente = await this.docentesRepo.findById(dto.tutorId);
            if (!docente || docente.estado !== "activo") {
                throw new _common.BadRequestException(_constants.MENSAJES_SECCIONES.TUTOR_DOCENTE_INACTIVO);
            }
        }
        const creada = await this.seccionesRepo.createConCarga({
            anioAcademicoId: anio.id,
            gradoId: dto.gradoId,
            nombre: nombreTrimmed,
            aula: dto.aula?.trim() || null,
            vacantes: dto.vacantes,
            tutorId: dto.tutorId ?? null
        });
        await this.auditService.log({
            usuarioId: actorId,
            accion: "crear",
            tabla: _constants.TABLA_SECCIONES,
            registroId: creada.id,
            valorNuevo: this.serializarAuditoria(creada),
            direccionIp: ip
        });
        return creada;
    }
    async update(id, dto, actorId, ip) {
        const seccion = await this.seccionesRepo.findById(id);
        if (!seccion) {
            throw new _common.NotFoundException(_constants.MENSAJES_SECCIONES.SECCION_NO_ENCONTRADA);
        }
        if (seccion.estado === "cerrada") {
            throw new _common.BadRequestException(_constants.MENSAJES_SECCIONES.SECCION_CERRADA);
        }
        const anio = await this.aniosService.findById(seccion.anioAcademicoId);
        if (anio.estado === "cerrado") {
            throw new _common.BadRequestException(_constants.MENSAJES_SECCIONES.ANIO_CERRADO);
        }
        if (dto.vacantes !== undefined && dto.vacantes <= 0) {
            throw new _common.BadRequestException(_constants.MENSAJES_SECCIONES.VACANTES_INVALIDAS);
        }
        if (dto.nombre && dto.nombre.trim() !== seccion.nombre) {
            const grado = await this.gradosService.findById(seccion.gradoId);
            const nombreTrimmed = dto.nombre.trim();
            const seccionExistente = await this.seccionesRepo.findPorNombre(seccion.anioAcademicoId, seccion.gradoId, nombreTrimmed, id);
            if (seccionExistente) {
                throw new _common.ConflictException((0, _utils.construirMensajeSeccionRepetida)(nombreTrimmed, grado.numero));
            }
        }
        if (dto.tutorId) {
            const docente = await this.docentesRepo.findById(dto.tutorId);
            if (!docente || docente.estado !== "activo") {
                throw new _common.BadRequestException(_constants.MENSAJES_SECCIONES.TUTOR_DOCENTE_INACTIVO);
            }
        }
        const actualizada = await this.seccionesRepo.update(id, dto);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: _constants.TABLA_SECCIONES,
            registroId: id,
            valorAnterior: this.serializarAuditoria(seccion),
            valorNuevo: this.serializarAuditoria(actualizada),
            direccionIp: ip
        });
        return actualizada;
    }
    async cerrar(id, actorId, ip) {
        const seccion = await this.seccionesRepo.findById(id);
        if (!seccion) {
            throw new _common.NotFoundException(_constants.MENSAJES_SECCIONES.SECCION_NO_ENCONTRADA);
        }
        const anio = await this.aniosService.findById(seccion.anioAcademicoId);
        if (anio.estado === "cerrado") {
            throw new _common.BadRequestException(_constants.MENSAJES_SECCIONES.ANIO_CERRADO);
        }
        const matriculados = await this.seccionesRepo.contarMatriculadosVigentes(id);
        if (matriculados > 0) {
            throw new _common.ConflictException(_constants.MENSAJES_SECCIONES.SECCION_CON_MATRICULADOS);
        }
        const cerrada = await this.seccionesRepo.cerrar(id);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: _constants.TABLA_SECCIONES,
            registroId: id,
            valorAnterior: {
                estado: seccion.estado
            },
            valorNuevo: {
                estado: cerrada.estado
            },
            direccionIp: ip
        });
        return cerrada;
    }
    async clonar(dto, actorId, ip) {
        const anioDestino = await this.resolverAnio(true);
        if (dto.anioOrigenId === anioDestino.id) {
            throw new _common.BadRequestException("El año académico de origen no puede ser el mismo año lectivo de destino.");
        }
        // Verificar que el año de origen exista
        const anioOrigen = await this.aniosService.findById(dto.anioOrigenId);
        if (!anioOrigen) {
            throw new _common.NotFoundException("El año escolar de origen no fue encontrado.");
        }
        const seccionesOrigen = await this.seccionesRepo.findAll(dto.anioOrigenId, {
            estado: "activa"
        });
        if (seccionesOrigen.length === 0) {
            throw new _common.BadRequestException("El año escolar de origen no cuenta con secciones activas para clonar.");
        }
        const clonadas = [];
        const omitidas = [];
        for (const sec of seccionesOrigen){
            const nombreTrimmed = sec.nombre.trim();
            const yaExiste = await this.seccionesRepo.findPorNombre(anioDestino.id, sec.gradoId, nombreTrimmed);
            if (yaExiste) {
                omitidas.push({
                    gradoNombre: sec.gradoNombre,
                    nombre: sec.nombre,
                    motivo: `Ya existe una sección con el mismo grado y letra en el año de destino (${yaExiste.nombre}).`
                });
                continue;
            }
            let tutorId = null;
            let tutorAsignado = false;
            if (dto.copiarTutores && sec.tutor?.id) {
                const docente = await this.docentesRepo.findById(sec.tutor.id);
                if (docente && docente.estado === "activo") {
                    tutorId = sec.tutor.id;
                    tutorAsignado = true;
                }
            }
            const nueva = await this.seccionesRepo.createConCarga({
                anioAcademicoId: anioDestino.id,
                gradoId: sec.gradoId,
                nombre: nombreTrimmed,
                aula: dto.copiarAulas !== false ? sec.aula : null,
                vacantes: sec.vacantes,
                tutorId
            });
            clonadas.push({
                id: nueva.id,
                gradoNombre: nueva.gradoNombre,
                nombre: nueva.nombre,
                aula: nueva.aula,
                vacantes: nueva.vacantes,
                tutorAsignado
            });
        }
        await this.auditService.log({
            usuarioId: actorId,
            accion: "crear",
            tabla: _constants.TABLA_SECCIONES,
            registroId: anioDestino.id,
            valorNuevo: {
                tipo: "clonacion_secciones",
                anioOrigenId: dto.anioOrigenId,
                totalClonadas: clonadas.length,
                totalOmitidas: omitidas.length
            },
            direccionIp: ip
        });
        const mensaje = `Se clonaron exitosamente ${clonadas.length} secciones en el año académico ${anioDestino.anio} (${omitidas.length} omitidas).`;
        return {
            mensaje,
            totalClonadas: clonadas.length,
            totalOmitidas: omitidas.length,
            clonadas,
            omitidas
        };
    }
    async findAll(query) {
        const anio = await this.resolverAnio(false);
        return this.seccionesRepo.findAll(anio.id, query);
    }
    async findById(id) {
        const seccion = await this.seccionesRepo.findById(id);
        if (!seccion) {
            throw new _common.NotFoundException(_constants.MENSAJES_SECCIONES.SECCION_NO_ENCONTRADA);
        }
        return seccion;
    }
    async resolverAnio(requiereEscritura) {
        const id = this.anioLectivoCls.id();
        const anio = id ? await this.aniosService.findById(id) : await this.aniosService.findEnCurso();
        if (requiereEscritura && anio.estado === "cerrado") {
            throw new _common.BadRequestException(_constants.MENSAJES_SECCIONES.ANIO_CERRADO);
        }
        return anio;
    }
    serializarAuditoria(seccion) {
        return {
            id: seccion.id,
            anioAcademicoId: seccion.anioAcademicoId,
            gradoId: seccion.gradoId,
            gradoNumero: seccion.gradoNumero,
            gradoNombre: seccion.gradoNombre,
            nombre: seccion.nombre,
            aula: seccion.aula,
            vacantes: seccion.vacantes,
            estado: seccion.estado,
            tutor: seccion.tutor,
            matriculados: seccion.matriculados,
            totalCursos: seccion.totalCursos,
            cursosSinDocente: seccion.cursosSinDocente
        };
    }
    constructor(seccionesRepo, gradosService, docentesRepo, aniosService, anioLectivoCls, auditService){
        this.seccionesRepo = seccionesRepo;
        this.gradosService = gradosService;
        this.docentesRepo = docentesRepo;
        this.aniosService = aniosService;
        this.anioLectivoCls = anioLectivoCls;
        this.auditService = auditService;
    }
};
SeccionesService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.SeccionesRepository === "undefined" ? Object : _repositories.SeccionesRepository,
        typeof _grados.GradosService === "undefined" ? Object : _grados.GradosService,
        typeof _docentes.DocentesRepository === "undefined" ? Object : _docentes.DocentesRepository,
        typeof _aniosservice.AniosAcademicosService === "undefined" ? Object : _aniosservice.AniosAcademicosService,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService
    ])
], SeccionesService);

//# sourceMappingURL=secciones.service.js.map