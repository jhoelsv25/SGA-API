"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ConciliacionService", {
    enumerable: true,
    get: function() {
        return ConciliacionService;
    }
});
const _common = require("@nestjs/common");
const _biometricoservice = require("../../biometrico/biometrico.service");
const _controldiarioservice = require("../control-diario.service");
const _repositories = require("../repositories");
const _conciliacionutil = require("./conciliacion.util");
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
let ConciliacionService = class ConciliacionService {
    async delDia(fechaPedida) {
        const dia = await this.control.delDia(fechaPedida);
        const [marcas, sincronizaciones] = await Promise.all([
            this.crudas.delDia(dia.fecha),
            this.biometrico.listarSincronizaciones()
        ]);
        const codigos = [
            ...new Set(marcas.map((m)=>m.codigoUsuario.trim()))
        ];
        const personaDe = new Map(await Promise.all(codigos.map(async (codigo)=>[
                codigo,
                await this.crudas.buscarPersonaId(codigo)
            ])));
        const personas = dia.personas.map((p)=>{
            const reloj = marcas.filter((m)=>personaDe.get(m.codigoUsuario.trim()) === p.personaId).map((m)=>({
                    hora: m.fechaHora.slice(11, 16),
                    estado: m.estado,
                    motivo: m.motivo
                }));
            return {
                personaId: p.personaId,
                nombreCompleto: p.nombreCompleto,
                tipoPersona: p.tipoPersona,
                entrada: p.entrada,
                salida: p.salida,
                reloj,
                sesiones: p.sesiones,
                observaciones: (0, _conciliacionutil.observacionesDelDia)({
                    esDiaPasado: !dia.esHoy,
                    tieneEntrada: p.entrada !== null,
                    tieneSalida: p.salida !== null,
                    estadosReloj: reloj.map((m)=>m.estado),
                    sesiones: p.sesiones
                })
            };
        })// Quien no dejó ninguna marca ni firma ni tiene observaciones se ve en el Control diario.
        .filter((p)=>p.entrada !== null || p.salida !== null || p.reloj.length > 0 || p.observaciones.length > 0 || p.sesiones.some((s)=>s.horaIngreso !== null));
        const identificadas = new Set(dia.personas.map((p)=>p.personaId));
        return {
            fecha: dia.fecha,
            esHoy: dia.esHoy,
            personas,
            marcasSinPersona: marcas.filter((m)=>{
                const personaId = personaDe.get(m.codigoUsuario.trim());
                return !personaId || !identificadas.has(personaId);
            }).map((m)=>({
                    codigo: m.codigoUsuario,
                    hora: m.fechaHora.slice(11, 16),
                    estado: m.estado,
                    motivo: m.motivo
                })),
            sincronizaciones
        };
    }
    constructor(control, crudas, biometrico){
        this.control = control;
        this.crudas = crudas;
        this.biometrico = biometrico;
    }
};
ConciliacionService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _controldiarioservice.ControlDiarioService === "undefined" ? Object : _controldiarioservice.ControlDiarioService,
        typeof _repositories.MarcacionesBiometricasRepository === "undefined" ? Object : _repositories.MarcacionesBiometricasRepository,
        typeof _biometricoservice.BiometricoService === "undefined" ? Object : _biometricoservice.BiometricoService
    ])
], ConciliacionService);

//# sourceMappingURL=conciliacion.service.js.map