"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ControlDiarioService", {
    enumerable: true,
    get: function() {
        return ControlDiarioService;
    }
});
const _common = require("@nestjs/common");
const _calendarioservice = require("../calendario/calendario.service");
const _turnosrepository = require("../turnos/repositories/turnos.repository");
const _variablessistemaservice = require("../variables-sistema/variables-sistema.service");
const _constants = require("./constants");
const _repositories = require("./repositories");
const _clasesdocentequery = require("./repositories/clases-docente.query");
const _controldiariorepository = require("./repositories/control-diario.repository");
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
let ControlDiarioService = class ControlDiarioService {
    horarioPorClases() {
        return this.variablesService.isActiva(_constants.VARIABLE_HORARIO_POR_CLASES.codigo, false);
    }
    async delDia(fechaPedida) {
        const { fecha: hoy, hora: ahora } = (0, _utils.ahoraEnColegio)();
        const fecha = fechaPedida ?? hoy;
        if (fecha > hoy) throw new _common.BadRequestException(_constants.MENSAJES_MARCACION.FECHA_FUTURA);
        const marcas = await this.marcacionesRepository.marcacionesEntre(fecha, fecha);
        const personal = await this.repository.personal([
            ...new Set(marcas.map((m)=>m.personaId))
        ]);
        const ids = personal.map((p)=>p.personaId);
        const porClases = await this.horarioPorClases();
        const [clases, sesiones, turnos, sinClases, sinTrabajo] = await Promise.all([
            this.repository.clases(ids, [
                fecha
            ]),
            this.repository.sesiones(ids, [
                fecha
            ]),
            this.turnosDelPersonal(),
            this.calendarioService.suspendeClasesEn(fecha),
            this.calendarioService.fechasSinTrabajoPersonal([
                fecha
            ])
        ]);
        const noLabora = sinTrabajo.has(fecha);
        return {
            fecha,
            esHoy: fecha === hoy,
            sinClases,
            personalLabora: sinClases && !noLabora,
            personas: personal.map((p)=>{
                const clave = (0, _clasesdocentequery.claveClases)(p.personaId, fecha);
                return {
                    ...p,
                    ...this.armarDia({
                        fecha,
                        hoy,
                        ahora,
                        noLabora,
                        general: turnos[p.tipoPersona],
                        clases: porClases && p.tipoPersona === "docentes" ? clases.get(clave) ?? [] : [],
                        marcas: marcas.filter((m)=>m.personaId === p.personaId)
                    }),
                    sesiones: sesiones.get(clave) ?? []
                };
            })
        };
    }
    async delMes(personaId, mesPedido) {
        const { fecha: hoy, hora: ahora } = (0, _utils.ahoraEnColegio)();
        const mes = mesPedido ?? hoy.slice(0, 7);
        const [persona] = await this.repository.personal([], personaId);
        if (!persona) throw new _common.NotFoundException(_constants.MENSAJES_MARCACION.PERSONA_NO_ENCONTRADA);
        const fechas = (0, _utils.fechasDelMes)(mes, hoy);
        const base = {
            mes,
            personaId,
            nombreCompleto: persona.nombreCompleto,
            tipoPersona: persona.tipoPersona
        };
        if (fechas.length === 0) return {
            ...base,
            dias: []
        };
        const porClases = await this.horarioPorClases();
        const [marcas, clases, sesiones, turnos, suspendidas] = await Promise.all([
            this.marcacionesRepository.marcacionesEntre(fechas[0], fechas[fechas.length - 1], personaId),
            this.repository.clases([
                personaId
            ], fechas),
            this.repository.sesiones([
                personaId
            ], fechas),
            this.turnosDelPersonal(),
            this.calendarioService.fechasSinTrabajoPersonal(fechas)
        ]);
        return {
            ...base,
            dias: fechas.map((fecha)=>{
                const clave = (0, _clasesdocentequery.claveClases)(personaId, fecha);
                return {
                    ...this.armarDia({
                        fecha,
                        hoy,
                        ahora,
                        noLabora: suspendidas.has(fecha),
                        general: turnos[persona.tipoPersona],
                        clases: porClases && persona.tipoPersona === "docentes" ? clases.get(clave) ?? [] : [],
                        marcas: marcas.filter((m)=>m.fechaHora.slice(0, 10) === fecha)
                    }),
                    sesiones: sesiones.get(clave) ?? []
                };
            })
        };
    }
    async turnosDelPersonal() {
        const [docentes, administrativos] = await Promise.all([
            this.turnosRepository.findByAplicaA("docentes"),
            this.turnosRepository.findByAplicaA("administrativos")
        ]);
        return {
            docentes,
            administrativos
        };
    }
    armarDia(params) {
        const { fecha, hoy, ahora, noLabora, general, clases, marcas } = params;
        const turno = general?.activo ? (0, _utils.turnoSegunClases)(general, clases, fecha) : null;
        const esperado = Boolean(turno && !noLabora && (0, _utils.esDiaLaborable)(fecha, turno.diasLaborables));
        const entrada = marcas.find((m)=>m.tipo === "entrada") ?? null;
        const salida = marcas.find((m)=>m.tipo === "salida") ?? null;
        return {
            fecha,
            estado: (0, _utils.estadoDelDia)({
                esperado,
                tieneEntrada: entrada !== null,
                tieneSalida: salida !== null,
                esHoy: fecha === hoy,
                aunEnPlazo: fecha === hoy && turno !== null && (0, _utils.minutosDelDia)(ahora) <= (0, _utils.minutosDelDia)(turno.horaEntrada) + turno.toleranciaMin
            }),
            horario: turno && esperado ? {
                fuente: clases.length > 0 ? "clases" : "turno",
                entrada: turno.horaEntrada.slice(0, 5),
                salida: turno.horaSalida.slice(0, 5)
            } : null,
            entrada,
            salida
        };
    }
    constructor(repository, marcacionesRepository, turnosRepository, calendarioService, variablesService){
        this.repository = repository;
        this.marcacionesRepository = marcacionesRepository;
        this.turnosRepository = turnosRepository;
        this.calendarioService = calendarioService;
        this.variablesService = variablesService;
    }
};
ControlDiarioService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _controldiariorepository.ControlDiarioRepository === "undefined" ? Object : _controldiariorepository.ControlDiarioRepository,
        typeof _repositories.MarcacionesRepository === "undefined" ? Object : _repositories.MarcacionesRepository,
        typeof _turnosrepository.TurnosRepository === "undefined" ? Object : _turnosrepository.TurnosRepository,
        typeof _calendarioservice.CalendarioService === "undefined" ? Object : _calendarioservice.CalendarioService,
        typeof _variablessistemaservice.VariablesSistemaService === "undefined" ? Object : _variablessistemaservice.VariablesSistemaService
    ])
], ControlDiarioService);

//# sourceMappingURL=control-diario.service.js.map