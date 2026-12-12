"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "HorariosBloquesService", {
    enumerable: true,
    get: function() {
        return HorariosBloquesService;
    }
});
const _common = require("@nestjs/common");
const _aniolectivo = require("../../../common/anio-lectivo");
const _auditservice = require("../../../common/services/audit.service");
const _aniosservice = require("../../anio-escolar/anios.service");
const _secciones = require("../../secciones");
const _constants = require("../constants");
const _repositories = require("../repositories");
const _utils = require("../utils");
const _horariosbasehelper = require("./horarios-base.helper");
const _horariosconsultaservice = require("./horarios-consulta.service");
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
let HorariosBloquesService = class HorariosBloquesService {
    async crearBloque(seccionId, dto, actorId, ip) {
        const minInicio = (0, _utils.convertirHoraAMinutos)(dto.horaInicio);
        const minFin = (0, _utils.convertirHoraAMinutos)(dto.horaFin);
        if (minFin <= minInicio) {
            throw new _common.BadRequestException(_constants.MENSAJES_HORARIOS.FIN_DEBE_SER_POSTERIOR);
        }
        const anio = await (0, _horariosbasehelper.resolverAnioHorario)(this.anioLectivoCls, this.aniosService, true);
        const seccion = await this.seccionesRepo.findById(seccionId);
        if (!seccion) {
            throw new _common.NotFoundException(_constants.MENSAJES_HORARIOS.SECCION_NO_ENCONTRADA);
        }
        (0, _horariosbasehelper.exigirSeccionAbierta)(seccion);
        if (dto.tipoBloque === "clase" && !dto.cursoSeccionId) {
            throw new _common.BadRequestException(_constants.MENSAJES_HORARIOS.CLASE_REQUIERE_CURSO);
        }
        const solapados = await this.horariosRepo.findSolapados(seccionId, dto.diaSemana, dto.horaInicio, dto.horaFin);
        if (solapados.length > 0) {
            throw new _common.ConflictException(_constants.MENSAJES_HORARIOS.BLOQUES_SUPERPUESTOS);
        }
        if (dto.tipoBloque === "clase" && dto.cursoSeccionId) {
            const cruceDocente = await this.horariosRepo.findCruceDocente(anio.id, dto.cursoSeccionId, dto.diaSemana, dto.horaInicio, dto.horaFin, seccionId);
            if (cruceDocente) {
                throw new _common.ConflictException((0, _utils.construirMensajeCruceDocente)(cruceDocente));
            }
        }
        const bloqueCreado = await this.horariosRepo.create({
            seccionId,
            cursoSeccionId: dto.tipoBloque === "receso" ? null : dto.cursoSeccionId,
            diaSemana: dto.diaSemana,
            horaInicio: dto.horaInicio,
            horaFin: dto.horaFin,
            tipoBloque: dto.tipoBloque,
            aula: dto.aula
        });
        await this.consultaService.invalidarCacheSeccion(seccionId);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "crear",
            tabla: _constants.TABLA_HORARIOS,
            registroId: bloqueCreado.id,
            direccionIp: ip,
            valorNuevo: (0, _horariosbasehelper.serializarBloqueAuditoria)(bloqueCreado)
        });
        const advertencias = await (0, _horariosbasehelper.calcularAdvertenciasSeccion)(this.horariosRepo, seccionId);
        const mensaje = anio.estado === "en_curso" ? _constants.MENSAJES_HORARIOS.HORARIO_GUARDADO_VIGENCIA : undefined;
        return {
            bloque: bloqueCreado,
            advertencias,
            mensaje
        };
    }
    async actualizarBloque(id, dto, actorId, ip) {
        const bloqueActual = await this.horariosRepo.findById(id);
        if (!bloqueActual) {
            throw new _common.NotFoundException(_constants.MENSAJES_HORARIOS.BLOQUE_NO_ENCONTRADO);
        }
        const horaInicioEfectiva = dto.horaInicio ?? bloqueActual.horaInicio;
        const horaFinEfectiva = dto.horaFin ?? bloqueActual.horaFin;
        const diaSemanaEfectivo = dto.diaSemana ?? bloqueActual.diaSemana;
        const tipoBloqueEfectivo = dto.tipoBloque ?? bloqueActual.tipoBloque;
        const cursoSeccionIdEfectivo = dto.cursoSeccionId !== undefined ? dto.cursoSeccionId : bloqueActual.cursoSeccionId;
        const minInicio = (0, _utils.convertirHoraAMinutos)(horaInicioEfectiva);
        const minFin = (0, _utils.convertirHoraAMinutos)(horaFinEfectiva);
        if (minFin <= minInicio) {
            throw new _common.BadRequestException(_constants.MENSAJES_HORARIOS.FIN_DEBE_SER_POSTERIOR);
        }
        const anio = await (0, _horariosbasehelper.resolverAnioHorario)(this.anioLectivoCls, this.aniosService, true);
        (0, _horariosbasehelper.exigirSeccionAbierta)(await this.seccionesRepo.findById(bloqueActual.seccionId));
        const solapados = await this.horariosRepo.findSolapados(bloqueActual.seccionId, diaSemanaEfectivo, horaInicioEfectiva, horaFinEfectiva, id);
        if (solapados.length > 0) {
            throw new _common.ConflictException(_constants.MENSAJES_HORARIOS.BLOQUES_SUPERPUESTOS);
        }
        if (tipoBloqueEfectivo === "clase" && cursoSeccionIdEfectivo) {
            const cruceDocente = await this.horariosRepo.findCruceDocente(anio.id, cursoSeccionIdEfectivo, diaSemanaEfectivo, horaInicioEfectiva, horaFinEfectiva, bloqueActual.seccionId);
            if (cruceDocente) {
                throw new _common.ConflictException((0, _utils.construirMensajeCruceDocente)(cruceDocente));
            }
        }
        const bloqueActualizado = await this.horariosRepo.update(id, dto);
        await this.consultaService.invalidarCacheSeccion(bloqueActual.seccionId);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: _constants.TABLA_HORARIOS,
            registroId: id,
            direccionIp: ip,
            valorAnterior: (0, _horariosbasehelper.serializarBloqueAuditoria)(bloqueActual),
            valorNuevo: (0, _horariosbasehelper.serializarBloqueAuditoria)(bloqueActualizado)
        });
        const advertencias = await (0, _horariosbasehelper.calcularAdvertenciasSeccion)(this.horariosRepo, bloqueActual.seccionId);
        const mensaje = anio.estado === "en_curso" ? _constants.MENSAJES_HORARIOS.HORARIO_GUARDADO_VIGENCIA : undefined;
        return {
            bloque: bloqueActualizado,
            advertencias,
            mensaje
        };
    }
    async crearBloquesLote(seccionId, dto, actorId, ip) {
        const anio = await (0, _horariosbasehelper.resolverAnioHorario)(this.anioLectivoCls, this.aniosService, true);
        const seccion = await this.seccionesRepo.findById(seccionId);
        if (!seccion) {
            throw new _common.NotFoundException(_constants.MENSAJES_HORARIOS.SECCION_NO_ENCONTRADA);
        }
        (0, _horariosbasehelper.exigirSeccionAbierta)(seccion);
        const [cursosSeccion, bloquesActualesSeccion] = await Promise.all([
            this.horariosRepo.cursosSeccionPorSeccion(seccionId),
            this.horariosRepo.findBySeccion(seccionId)
        ]);
        const cursoPorId = new Map(cursosSeccion.map((c)=>[
                c.cursoSeccionId,
                c
            ]));
        const idsBloquesSeccion = new Set(bloquesActualesSeccion.map((b)=>b.id));
        const existentesSeccion = dto.reemplazarExistentes ? [] : bloquesActualesSeccion;
        const docentesUnicos = [
            ...new Set(cursosSeccion.map((c)=>c.docenteId).filter((id)=>Boolean(id)))
        ];
        const ocupadoPorDocente = new Map();
        await Promise.all(docentesUnicos.map(async (docenteId)=>{
            const bloquesDocente = await this.horariosRepo.findByDocente(anio.id, docenteId);
            ocupadoPorDocente.set(docenteId, bloquesDocente.filter((b)=>!idsBloquesSeccion.has(b.id)).map((b)=>({
                    diaSemana: b.diaSemana,
                    horaInicio: b.horaInicio,
                    horaFin: b.horaFin,
                    descripcion: `${b.gradoNumero}.° ${b.seccionNombre}`
                })));
        }));
        const normalizados = [];
        for (const item of dto.bloques){
            const horaInicio = (0, _utils.normalizarHora)(item.horaInicio);
            const horaFin = (0, _utils.normalizarHora)(item.horaFin);
            if ((0, _utils.convertirHoraAMinutos)(horaFin) <= (0, _utils.convertirHoraAMinutos)(horaInicio)) {
                throw new _common.BadRequestException(_constants.MENSAJES_HORARIOS.FIN_DEBE_SER_POSTERIOR);
            }
            if (item.tipoBloque === "clase" && !item.cursoSeccionId) {
                throw new _common.BadRequestException(_constants.MENSAJES_HORARIOS.CLASE_REQUIERE_CURSO);
            }
            const cursoSeccionId = item.tipoBloque === "receso" ? null : item.cursoSeccionId ?? null;
            if (cursoSeccionId && !cursoPorId.has(cursoSeccionId)) {
                throw new _common.BadRequestException(_constants.MENSAJES_HORARIOS.CLASE_REQUIERE_CURSO);
            }
            const inicioMin = (0, _utils.convertirHoraAMinutos)(horaInicio);
            const finMin = (0, _utils.convertirHoraAMinutos)(horaFin);
            const chocaInterno = normalizados.some((otro)=>otro.diaSemana === item.diaSemana && inicioMin < (0, _utils.convertirHoraAMinutos)(otro.horaFin) && finMin > (0, _utils.convertirHoraAMinutos)(otro.horaInicio));
            if (chocaInterno) {
                throw new _common.ConflictException(_constants.MENSAJES_HORARIOS.BLOQUES_SUPERPUESTOS);
            }
            const chocaExistente = existentesSeccion.some((otro)=>otro.diaSemana === item.diaSemana && inicioMin < (0, _utils.convertirHoraAMinutos)(otro.horaFin) && finMin > (0, _utils.convertirHoraAMinutos)(otro.horaInicio));
            if (chocaExistente) {
                throw new _common.ConflictException(_constants.MENSAJES_HORARIOS.BLOQUES_SUPERPUESTOS);
            }
            if (cursoSeccionId) {
                const docenteId = cursoPorId.get(cursoSeccionId)?.docenteId;
                if (docenteId) {
                    const ocupados = ocupadoPorDocente.get(docenteId) ?? [];
                    const cruce = ocupados.find((b)=>b.diaSemana === item.diaSemana && inicioMin < (0, _utils.convertirHoraAMinutos)(b.horaFin) && finMin > (0, _utils.convertirHoraAMinutos)(b.horaInicio));
                    if (cruce) {
                        throw new _common.ConflictException(`El docente ya tiene clase asignada en ${cruce.descripcion} (${cruce.horaInicio}–${cruce.horaFin}).`);
                    }
                }
            }
            normalizados.push({
                diaSemana: item.diaSemana,
                horaInicio,
                horaFin,
                tipoBloque: item.tipoBloque,
                cursoSeccionId,
                aula: item.aula ?? null
            });
        }
        const bloques = await this.horariosRepo.crearLote(seccionId, normalizados.map((b)=>({
                seccionId,
                ...b
            })), Boolean(dto.reemplazarExistentes));
        await this.consultaService.invalidarCacheSeccion(seccionId);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "crear",
            tabla: _constants.TABLA_HORARIOS,
            registroId: seccionId,
            valorNuevo: {
                seccionId,
                totalCreados: normalizados.length,
                reemplazarExistentes: Boolean(dto.reemplazarExistentes)
            },
            direccionIp: ip
        });
        const advertencias = await (0, _horariosbasehelper.calcularAdvertenciasSeccion)(this.horariosRepo, seccionId);
        return {
            bloques,
            totalCreados: normalizados.length,
            advertencias
        };
    }
    async eliminarBloque(id, actorId, ip) {
        await (0, _horariosbasehelper.resolverAnioHorario)(this.anioLectivoCls, this.aniosService, true);
        const bloque = await this.horariosRepo.findById(id);
        if (!bloque) {
            throw new _common.NotFoundException(_constants.MENSAJES_HORARIOS.BLOQUE_NO_ENCONTRADO);
        }
        (0, _horariosbasehelper.exigirSeccionAbierta)(await this.seccionesRepo.findById(bloque.seccionId));
        const tieneSesiones = await this.horariosRepo.tieneSesiones(id);
        if (tieneSesiones) {
            throw new _common.ConflictException(_constants.MENSAJES_HORARIOS.ELIMINAR_CON_SESIONES);
        }
        await this.horariosRepo.delete(id);
        await this.consultaService.invalidarCacheSeccion(bloque.seccionId);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "eliminar",
            tabla: _constants.TABLA_HORARIOS,
            registroId: id,
            direccionIp: ip,
            valorAnterior: (0, _horariosbasehelper.serializarBloqueAuditoria)(bloque)
        });
    }
    constructor(horariosRepo, seccionesRepo, aniosService, anioLectivoCls, auditService, consultaService){
        this.horariosRepo = horariosRepo;
        this.seccionesRepo = seccionesRepo;
        this.aniosService = aniosService;
        this.anioLectivoCls = anioLectivoCls;
        this.auditService = auditService;
        this.consultaService = consultaService;
    }
};
HorariosBloquesService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.HorariosRepository === "undefined" ? Object : _repositories.HorariosRepository,
        typeof _secciones.SeccionesRepository === "undefined" ? Object : _secciones.SeccionesRepository,
        typeof _aniosservice.AniosAcademicosService === "undefined" ? Object : _aniosservice.AniosAcademicosService,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _horariosconsultaservice.HorariosConsultaService === "undefined" ? Object : _horariosconsultaservice.HorariosConsultaService
    ])
], HorariosBloquesService);

//# sourceMappingURL=horarios-bloques.service.js.map