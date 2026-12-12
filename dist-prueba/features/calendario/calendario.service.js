"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CalendarioService", {
    enumerable: true,
    get: function() {
        return CalendarioService;
    }
});
const _catalogosservice = require("../catalogos/catalogos.service");
const _common = require("@nestjs/common");
const _aniolectivo = require("../../common/anio-lectivo");
const _auditservice = require("../../common/services/audit.service");
const _constants = require("./constants");
const _aniosservice = require("../anio-escolar/anios.service");
const _calendariorepository = require("./repositories/calendario.repository");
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
let CalendarioService = class CalendarioService {
    async consultar(mes, anio) {
        const vigente = await this.resolverAnioDeConsulta();
        const defecto = this.rangoPorDefecto(vigente);
        const anioNumero = anio ?? defecto.anio;
        const mesNumero = mes ?? defecto.mes;
        if (!Number.isInteger(mesNumero) || mesNumero < 1 || mesNumero > 12) {
            throw new _common.BadRequestException(_constants.MENSAJES.mesInvalido);
        }
        const desde = (0, _utils.inicioDeMes)(anioNumero, mesNumero);
        const hasta = (0, _utils.finDeMes)(anioNumero, mesNumero);
        const eventos = await this.calendarioRepository.listarEnRango(vigente.id, desde, hasta);
        return {
            anioAcademicoId: vigente.id,
            anio: vigente.anio,
            desde,
            hasta,
            eventos,
            diasSinClases: this.diasSinClases(eventos, desde, hasta)
        };
    }
    async create(dto, actorId, ip) {
        this.assertRangoEvento(dto.fechaInicio, dto.fechaFin);
        const anio = await this.resolverAnio(dto.anioAcademicoId);
        const tipoElegido = await this.catalogos.exigirDisponible("tipo_evento", dto.tipo);
        const suspendeClases = dto.suspendeClases ?? Boolean(tipoElegido?.suspendeClases);
        const creado = await this.calendarioRepository.create({
            anioAcademicoId: anio.id,
            titulo: dto.titulo.trim(),
            descripcion: dto.descripcion?.trim() || null,
            tipo: dto.tipo,
            fechaInicio: dto.fechaInicio,
            fechaFin: dto.fechaFin,
            suspendeClases,
            personalLabora: suspendeClases && (dto.personalLabora ?? false),
            creadoPorId: actorId
        });
        const mensaje = await this.aplicarSuspension(creado);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "crear",
            tabla: "calendario_eventos",
            registroId: creado.id,
            valorNuevo: this.resumen(creado),
            direccionIp: ip
        });
        return mensaje ? {
            ...creado,
            mensaje
        } : creado;
    }
    async update(id, dto, actorId, ip) {
        const actual = await this.requireEvento(id);
        const fechaInicio = dto.fechaInicio ?? actual.fechaInicio;
        const fechaFin = dto.fechaFin ?? actual.fechaFin;
        this.assertRangoEvento(fechaInicio, fechaFin);
        const tipo = dto.tipo ?? actual.tipo;
        const tipoElegido = dto.tipo ? await this.catalogos.exigirDisponible("tipo_evento", dto.tipo, actual.tipo) : undefined;
        // Al indicar el tipo sin decidir la suspensión, manda la del tipo
        const suspendeClases = dto.suspendeClases ?? (tipoElegido ? Boolean(tipoElegido.suspendeClases) : actual.suspendeClases);
        const actualizado = await this.calendarioRepository.update(id, {
            ...dto.titulo !== undefined ? {
                titulo: dto.titulo.trim()
            } : {},
            ...dto.descripcion !== undefined ? {
                descripcion: dto.descripcion?.trim() || null
            } : {},
            tipo,
            fechaInicio,
            fechaFin,
            suspendeClases,
            personalLabora: suspendeClases && (dto.personalLabora ?? actual.personalLabora)
        });
        const mensaje = await this.aplicarSuspension(actualizado);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "calendario_eventos",
            registroId: id,
            valorAnterior: this.resumen(actual),
            valorNuevo: this.resumen(actualizado),
            direccionIp: ip
        });
        return mensaje ? {
            ...actualizado,
            mensaje
        } : actualizado;
    }
    async remove(id, actorId, ip) {
        const actual = await this.requireEvento(id);
        await this.calendarioRepository.remove(id);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "eliminar",
            tabla: "calendario_eventos",
            registroId: id,
            valorAnterior: this.resumen(actual),
            direccionIp: ip
        });
    }
    /** Lo consulta RF-011 para no generar sesiones en días que suspenden clases. */ /** De las fechas pedidas (ordenadas), las que no tienen clases. */ async fechasSinClases(fechas) {
        if (fechas.length === 0) return new Set();
        const rangos = await this.calendarioRepository.rangosSinClases(fechas[0], fechas[fechas.length - 1]);
        return new Set(fechas.filter((f)=>rangos.some((r)=>r.inicio <= f && r.fin >= f)));
    }
    /**
   * De las fechas pedidas (ordenadas), las que no son de trabajo para docentes y auxiliares.
   * Un día sin clases en el que el personal trabaja no entra; si otro evento (un feriado) lo cubre, sí.
   */ async fechasSinTrabajoPersonal(fechas) {
        if (fechas.length === 0) return new Set();
        const rangos = await this.calendarioRepository.rangosSinTrabajoPersonal(fechas[0], fechas[fechas.length - 1]);
        return new Set(fechas.filter((f)=>rangos.some((r)=>r.inicio <= f && r.fin >= f)));
    }
    async suspendeClasesEn(fecha) {
        return this.calendarioRepository.suspendeClasesEn(fecha);
    }
    async resolverAnioDeConsulta() {
        const id = this.anioLectivo.id();
        if (!id) return this.aniosService.findEnCurso();
        await this.aniosService.cerrarReaperturasVencidas();
        const anio = await this.aniosService.findById(id);
        if (anio.estado === "planificado") {
            throw new _common.BadRequestException(_constants.MENSAJES.anioNoDisponible);
        }
        return anio;
    }
    async resolverAnio(anioAcademicoId) {
        const id = anioAcademicoId || this.anioLectivo.id();
        if (id) return this.aniosService.findById(id);
        return this.aniosService.findEnCurso();
    }
    async requireEvento(id) {
        const evento = await this.calendarioRepository.findById(id);
        if (!evento) throw new _common.NotFoundException(_constants.MENSAJES.eventoNoEncontrado);
        return evento;
    }
    assertRangoEvento(inicio, fin) {
        if (!(0, _utils.esFechaIso)(inicio) || !(0, _utils.esFechaIso)(fin)) {
            throw new _common.BadRequestException(_constants.MENSAJES.fechaInvalida);
        }
        const mensaje = (0, _utils.mensajeSiRangoInvalido)(inicio, fin);
        if (mensaje) throw new _common.BadRequestException(mensaje);
    }
    async aplicarSuspension(evento) {
        if (!evento.suspendeClases) return undefined;
        const afectadas = await this.calendarioRepository.eliminarSesionesPendientes(evento.fechaInicio, evento.fechaFin);
        return this.mensajeSesiones(afectadas);
    }
    mensajeSesiones(afectadas) {
        if (afectadas.eliminadas === 0 && afectadas.firmadas === 0) return undefined;
        return _constants.MENSAJES.sesionesPendientes;
    }
    diasSinClases(eventos, desde, hasta) {
        const dias = new Set();
        for (const evento of eventos){
            if (!evento.suspendeClases) continue;
            const inicio = evento.fechaInicio > desde ? evento.fechaInicio : desde;
            const fin = evento.fechaFin < hasta ? evento.fechaFin : hasta;
            for (const dia of (0, _utils.diasEntre)(inicio, fin)){
                dias.add(dia);
            }
        }
        return [
            ...dias
        ].sort();
    }
    rangoPorDefecto(vigente) {
        const hoy = (0, _utils.hoyEnColegio)();
        const referencia = hoy >= vigente.fechaInicio && hoy <= vigente.fechaFin ? hoy : vigente.fechaInicio;
        return {
            anio: Number(referencia.slice(0, 4)),
            mes: Number(referencia.slice(5, 7))
        };
    }
    resumen(evento) {
        return {
            titulo: evento.titulo,
            tipo: evento.tipo,
            fechaInicio: evento.fechaInicio,
            fechaFin: evento.fechaFin,
            suspendeClases: evento.suspendeClases,
            personalLabora: evento.personalLabora
        };
    }
    constructor(calendarioRepository, aniosService, auditService, anioLectivo, catalogos){
        this.calendarioRepository = calendarioRepository;
        this.aniosService = aniosService;
        this.auditService = auditService;
        this.anioLectivo = anioLectivo;
        this.catalogos = catalogos;
    }
};
CalendarioService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _calendariorepository.CalendarioRepository === "undefined" ? Object : _calendariorepository.CalendarioRepository,
        typeof _aniosservice.AniosAcademicosService === "undefined" ? Object : _aniosservice.AniosAcademicosService,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls,
        typeof _catalogosservice.CatalogosService === "undefined" ? Object : _catalogosservice.CatalogosService
    ])
], CalendarioService);

//# sourceMappingURL=calendario.service.js.map