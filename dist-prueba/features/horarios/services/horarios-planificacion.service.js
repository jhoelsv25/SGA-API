"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "HorariosPlanificacionService", {
    enumerable: true,
    get: function() {
        return HorariosPlanificacionService;
    }
});
const _common = require("@nestjs/common");
const _aniolectivo = require("../../../common/anio-lectivo");
const _auditservice = require("../../../common/services/audit.service");
const _iaservice = require("../../../core/ia/ia.service");
const _aniosservice = require("../../anio-escolar/anios.service");
const _secciones = require("../../secciones");
const _constants = require("../constants");
const _prompts = require("../prompts");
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
function _ts_param(paramIndex, decorator) {
    return function(target, key) {
        decorator(target, key, paramIndex);
    };
}
let HorariosPlanificacionService = class HorariosPlanificacionService {
    async proponerGrilla(seccionId, horaEntrada) {
        const seccion = await this.seccionesRepo.findById(seccionId);
        if (!seccion) {
            throw new _common.NotFoundException(_constants.MENSAJES_HORARIOS.SECCION_NO_ENCONTRADA);
        }
        const { minutosHoraPedagogica, horasPedagogicasDia, recreoDespuesDeHora, minutosRecreo } = await this.horariosRepo.obtenerParametrosJornada();
        const horaInicioBase = horaEntrada ? (0, _utils.normalizarHora)(horaEntrada) : await this.horariosRepo.horaEntradaEstudiantes();
        const bloques = [];
        for (const diaSemana of _constants.DIAS_SEMANA_CLASE){
            let minutoActual = (0, _utils.convertirHoraAMinutos)(horaInicioBase);
            for(let horaPedagogica = 1; horaPedagogica <= horasPedagogicasDia; horaPedagogica++){
                const horaInicioBloque = (0, _utils.minutosAHora)(minutoActual);
                minutoActual += minutosHoraPedagogica;
                const horaFinBloque = (0, _utils.minutosAHora)(minutoActual);
                bloques.push({
                    diaSemana,
                    horaInicio: horaInicioBloque,
                    horaFin: horaFinBloque,
                    tipoBloque: "clase"
                });
                if (horaPedagogica === recreoDespuesDeHora) {
                    const horaInicioReceso = (0, _utils.minutosAHora)(minutoActual);
                    minutoActual += minutosRecreo;
                    const horaFinReceso = (0, _utils.minutosAHora)(minutoActual);
                    bloques.push({
                        diaSemana,
                        horaInicio: horaInicioReceso,
                        horaFin: horaFinReceso,
                        tipoBloque: "receso"
                    });
                }
            }
        }
        return {
            horaEntrada: horaInicioBase,
            bloques
        };
    }
    async proponerConIa(seccionId, dto) {
        const grilla = await this.proponerGrilla(seccionId, dto.horaEntrada);
        const anio = await (0, _horariosbasehelper.resolverAnioHorario)(this.anioLectivoCls, this.aniosService, false);
        const [cursos, planPorCurso, bloquesActualesSeccion] = await Promise.all([
            this.horariosRepo.cursosSeccionPorSeccion(seccionId),
            this.horariosRepo.horasPlanPorCurso(seccionId),
            this.horariosRepo.findBySeccion(seccionId)
        ]);
        const necesidades = cursos.map((c)=>({
                cursoSeccionId: c.cursoSeccionId,
                cursoNombre: c.cursoNombre,
                docenteId: c.docenteId,
                bloquesRequeridos: Math.max(0, Math.round(planPorCurso[c.cursoId]?.horasPlan ?? 0))
            })).filter((n)=>n.bloquesRequeridos > 0);
        const idsBloquesSeccion = new Set(bloquesActualesSeccion.map((b)=>b.id));
        const docentesUnicos = [
            ...new Set(necesidades.map((n)=>n.docenteId).filter((id)=>Boolean(id)))
        ];
        const ocupadoPorDocente = new Map();
        await Promise.all(docentesUnicos.map(async (docenteId)=>{
            const bloquesDocente = await this.horariosRepo.findByDocente(anio.id, docenteId);
            ocupadoPorDocente.set(docenteId, bloquesDocente.filter((b)=>!idsBloquesSeccion.has(b.id)).map((b)=>({
                    diaSemana: b.diaSemana,
                    horaInicio: b.horaInicio,
                    horaFin: b.horaFin
                })));
        }));
        let asignacionesIa = [];
        let usandoIa = false;
        if (this.iaService?.estaHabilitada() && necesidades.length > 0) {
            asignacionesIa = await this.solicitarAsignacionesIa({
                grilla: grilla.bloques,
                necesidades,
                ocupadoPorDocente,
                preferencias: dto.preferencias
            });
            usandoIa = asignacionesIa.length > 0;
        }
        const { bloques, advertencias } = (0, _utils.consolidarPropuestaHorario)({
            grillaBase: grilla.bloques,
            necesidades,
            ocupadoPorDocente,
            asignacionesIa
        });
        return {
            horaEntrada: grilla.horaEntrada,
            bloques,
            usandoIa,
            advertencias
        };
    }
    async solicitarAsignacionesIa(params) {
        if (!this.iaService) return [];
        try {
            const slotsClase = params.grilla.filter((b)=>b.tipoBloque === "clase").map((b)=>({
                    diaSemana: b.diaSemana,
                    horaInicio: b.horaInicio,
                    horaFin: b.horaFin
                }));
            const resumenOcupacion = [
                ...params.ocupadoPorDocente.entries()
            ].map(([docenteId, bloques])=>({
                    docenteId,
                    ocupado: bloques.map((b)=>`${b.diaSemana}:${b.horaInicio}-${b.horaFin}`)
                }));
            const respuesta = await this.iaService.generarEstructurado({
                instruccionSistema: _prompts.INSTRUCCION_SISTEMA_PROPONER_HORARIO,
                prompt: (0, _prompts.construirPromptProponerHorario)({
                    slotsDisponibles: slotsClase,
                    cursos: params.necesidades,
                    docentesOcupados: resumenOcupacion,
                    preferencias: params.preferencias
                })
            });
            return Array.isArray(respuesta.datos?.asignaciones) ? respuesta.datos.asignaciones : [];
        } catch  {
            return [];
        }
    }
    async copiar(origenId, destinoId, actorId, ip) {
        const anio = await (0, _horariosbasehelper.resolverAnioHorario)(this.anioLectivoCls, this.aniosService, true);
        const [seccionOrigen, seccionDestino] = await Promise.all([
            this.seccionesRepo.findById(origenId),
            this.seccionesRepo.findById(destinoId)
        ]);
        if (!seccionOrigen || !seccionDestino) {
            throw new _common.NotFoundException(_constants.MENSAJES_HORARIOS.SECCION_NO_ENCONTRADA);
        }
        (0, _horariosbasehelper.exigirSeccionAbierta)(seccionDestino);
        if (seccionOrigen.gradoId !== seccionDestino.gradoId) {
            throw new _common.BadRequestException(_constants.MENSAJES_HORARIOS.COPIA_DISTINTO_GRADO);
        }
        const bloquesDestinoExistentes = await this.horariosRepo.findBySeccion(destinoId);
        if (bloquesDestinoExistentes.length > 0) {
            throw new _common.ConflictException(_constants.MENSAJES_HORARIOS.COPIA_DESTINO_CON_BLOQUES);
        }
        const [bloquesOrigen, cursosOrigen, cursosDestino] = await Promise.all([
            this.horariosRepo.findBySeccion(origenId),
            this.horariosRepo.cursosSeccionPorSeccion(origenId),
            this.horariosRepo.cursosSeccionPorSeccion(destinoId)
        ]);
        const mapaCursoOrigen = new Map(cursosOrigen.map((co)=>[
                co.cursoSeccionId,
                {
                    cursoId: co.cursoId,
                    cursoNombre: co.cursoNombre
                }
            ]));
        const mapaCursoDestinoPorCursoId = new Map(cursosDestino.map((cd)=>[
                cd.cursoId,
                {
                    cursoSeccionId: cd.cursoSeccionId,
                    cursoNombre: cd.cursoNombre,
                    docenteId: cd.docenteId
                }
            ]));
        let bloquesCreados = 0;
        const conflictos = [];
        for (const bo of bloquesOrigen){
            if (bo.tipoBloque === "receso") {
                const bloqueCreado = await this.horariosRepo.create({
                    seccionId: destinoId,
                    cursoSeccionId: null,
                    diaSemana: bo.diaSemana,
                    horaInicio: bo.horaInicio,
                    horaFin: bo.horaFin,
                    tipoBloque: "receso",
                    aula: bo.aula
                });
                bloquesCreados++;
                await this.auditService.log({
                    usuarioId: actorId,
                    accion: "crear",
                    tabla: _constants.TABLA_HORARIOS,
                    registroId: bloqueCreado.id,
                    direccionIp: ip,
                    valorNuevo: (0, _horariosbasehelper.serializarBloqueAuditoria)(bloqueCreado)
                });
                continue;
            }
            if (!bo.cursoSeccionId) continue;
            const cursoOrigen = mapaCursoOrigen.get(bo.cursoSeccionId);
            if (!cursoOrigen) continue;
            const cursoDestino = mapaCursoDestinoPorCursoId.get(cursoOrigen.cursoId);
            if (!cursoDestino) continue;
            if (cursoDestino.docenteId) {
                const cruce = await this.horariosRepo.findCruceDocente(anio.id, cursoDestino.docenteId, bo.diaSemana, bo.horaInicio, bo.horaFin, destinoId);
                if (cruce) {
                    conflictos.push({
                        diaSemana: bo.diaSemana,
                        horaInicio: (0, _utils.normalizarHora)(bo.horaInicio),
                        horaFin: (0, _utils.normalizarHora)(bo.horaFin),
                        cursoNombre: cursoDestino.cursoNombre,
                        mensaje: (0, _utils.construirMensajeCruceDocente)(cruce, true)
                    });
                }
            }
            const bloqueCreado = await this.horariosRepo.create({
                seccionId: destinoId,
                cursoSeccionId: cursoDestino.cursoSeccionId,
                diaSemana: bo.diaSemana,
                horaInicio: bo.horaInicio,
                horaFin: bo.horaFin,
                tipoBloque: "clase",
                aula: bo.aula
            });
            bloquesCreados++;
            await this.auditService.log({
                usuarioId: actorId,
                accion: "crear",
                tabla: _constants.TABLA_HORARIOS,
                registroId: bloqueCreado.id,
                direccionIp: ip,
                valorNuevo: (0, _horariosbasehelper.serializarBloqueAuditoria)(bloqueCreado)
            });
        }
        if (bloquesCreados > 0) {
            await this.consultaService.invalidarCacheSeccion(destinoId);
        }
        return {
            bloquesCreados,
            conflictos
        };
    }
    constructor(horariosRepo, seccionesRepo, aniosService, anioLectivoCls, auditService, consultaService, iaService){
        this.horariosRepo = horariosRepo;
        this.seccionesRepo = seccionesRepo;
        this.aniosService = aniosService;
        this.anioLectivoCls = anioLectivoCls;
        this.auditService = auditService;
        this.consultaService = consultaService;
        this.iaService = iaService;
    }
};
HorariosPlanificacionService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(6, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.HorariosRepository === "undefined" ? Object : _repositories.HorariosRepository,
        typeof _secciones.SeccionesRepository === "undefined" ? Object : _secciones.SeccionesRepository,
        typeof _aniosservice.AniosAcademicosService === "undefined" ? Object : _aniosservice.AniosAcademicosService,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _horariosconsultaservice.HorariosConsultaService === "undefined" ? Object : _horariosconsultaservice.HorariosConsultaService,
        typeof _iaservice.IaService === "undefined" ? Object : _iaservice.IaService
    ])
], HorariosPlanificacionService);

//# sourceMappingURL=horarios-planificacion.service.js.map