"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: Object.getOwnPropertyDescriptor(all, name).get
    });
}
_export(exports, {
    get EsperaBiometrico () {
        return EsperaBiometrico;
    },
    get MOTIVOS_RECHAZO_BIOMETRICO () {
        return MOTIVOS_RECHAZO_BIOMETRICO;
    },
    get MarcacionesBiometricasService () {
        return MarcacionesBiometricasService;
    },
    get RechazoBiometrico () {
        return RechazoBiometrico;
    }
});
const _common = require("@nestjs/common");
const _constants = require("../../biometrico/constants");
const _variablessistemaservice = require("../../variables-sistema/variables-sistema.service");
const _constants1 = require("../constants");
const _marcacionesservice = require("./marcaciones.service");
const _repositories = require("../repositories");
const _marcacionesbiometricasrepository = require("../repositories/marcaciones-biometricas.repository");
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
const MOTIVOS_RECHAZO_BIOMETRICO = {
    SIN_PERSONA: _marcacionesbiometricasrepository.MOTIVO_SIN_PERSONA,
    NO_VIGENTE: "La persona no está vigente como docente o personal administrativo.",
    SOLO_PERSONAL: "El reloj biométrico solo registra personal (docentes y administrativos).",
    YA_MARCO: _constants1.MENSAJES_MARCACION.YA_MARCO_ENTRADA_Y_SALIDA,
    INTERMEDIA: _constants1.MENSAJES_MARCACION.MARCA_INTERMEDIA,
    REBOTE: "Se ignoró: segunda marca seguida del mismo dedo (rebote).",
    DUPLICADA: "Ya existe una marcación de esta persona a esa misma hora.",
    DUPLICADA_ENTRE_VIAS: _constants1.MENSAJES_MARCACION.DUPLICADA_ENTRE_VIAS
};
let RechazoBiometrico = class RechazoBiometrico extends Error {
};
let EsperaBiometrico = class EsperaBiometrico extends Error {
};
/** Páginas que se revisan por corrida; el resto queda para la siguiente. */ const MAX_PAGINAS = 10;
let MarcacionesBiometricasService = class MarcacionesBiometricasService {
    async procesarPendientes(limite = 200) {
        const resumen = {
            procesadas: 0,
            rechazadas: 0,
            enEspera: 0
        };
        // Códigos con una marca en espera: sus marcas siguientes también esperan, para no invertir entrada y salida.
        const enEspera = new Map();
        let despuesDe;
        for(let pagina = 0; pagina < MAX_PAGINAS; pagina++){
            const lote = await this.crudas.pendientes(limite, despuesDe);
            for (const cruda of lote){
                const codigo = cruda.codigoUsuario.trim();
                if (enEspera.has(codigo)) {
                    resumen.enEspera++;
                    continue;
                }
                try {
                    const marcacionId = await this.convertir(cruda);
                    await this.crudas.marcarProcesada(cruda.id, marcacionId);
                    resumen.procesadas++;
                } catch (error) {
                    if (error instanceof EsperaBiometrico) {
                        enEspera.set(codigo, error.message);
                        resumen.enEspera++;
                    } else if (error instanceof RechazoBiometrico) {
                        await this.crudas.marcarRechazada(cruda.id, error.message);
                        resumen.rechazadas++;
                    } else {
                        throw error; // falla de infraestructura: queda pendiente y se corta el lote
                    }
                }
            }
            if (lote.length < limite) break;
            despuesDe = lote[lote.length - 1];
        }
        if (resumen.procesadas + resumen.rechazadas > 0) {
            this.logger.log(`Marcaciones del reloj: ${resumen.procesadas} procesadas, ${resumen.rechazadas} rechazadas.`);
        }
        // Se avisa una vez por código (una corrida por cada sincronización del reloj) y de nuevo si vuelve a quedar en espera.
        for (const [codigo, motivo] of enEspera){
            if (!this.avisados.has(codigo)) {
                this.logger.warn(`Marcaciones del reloj del código ${codigo} en espera: ${motivo}`);
            }
        }
        this.avisados = new Set(enEspera.keys());
        return resumen;
    }
    async convertir(cruda) {
        const personaId = await this.crudas.buscarPersonaId(cruda.codigoUsuario.trim());
        if (!personaId) throw new RechazoBiometrico(MOTIVOS_RECHAZO_BIOMETRICO.SIN_PERSONA);
        const persona = await this.marcaciones.findPersonaParaMarcar(personaId);
        if (!persona || !persona.tipoPersona || !persona.vigente) {
            throw new RechazoBiometrico(MOTIVOS_RECHAZO_BIOMETRICO.NO_VIGENTE);
        }
        if (persona.tipoPersona === "estudiantes") {
            throw new RechazoBiometrico(MOTIVOS_RECHAZO_BIOMETRICO.SOLO_PERSONAL);
        }
        const resultado = await this.marcacionesService.registrarDesdeReloj({
            ...persona,
            tipoPersona: persona.tipoPersona
        }, undefined, cruda.fechaHora, await this.minutosAntirrebote());
        switch(resultado.estado){
            case "registrada":
                return resultado.marcacion.id;
            case "duplicada":
                throw new RechazoBiometrico(MOTIVOS_RECHAZO_BIOMETRICO.DUPLICADA);
            case "ignorada":
                throw new RechazoBiometrico(resultado.razon === "rebote" ? MOTIVOS_RECHAZO_BIOMETRICO.REBOTE : resultado.razon === "duplicada_entre_vias" ? MOTIVOS_RECHAZO_BIOMETRICO.DUPLICADA_ENTRE_VIAS : resultado.razon === "intermedia" ? MOTIVOS_RECHAZO_BIOMETRICO.INTERMEDIA : MOTIVOS_RECHAZO_BIOMETRICO.YA_MARCO);
            case "sin_turno":
                // Falla de configuración, no de la marca: queda pendiente hasta que exista el turno.
                throw new EsperaBiometrico(_constants1.MENSAJES_MARCACION.SIN_TURNO);
        }
    }
    async minutosAntirrebote() {
        const { codigo, porDefecto } = _constants.VARIABLES_BIOMETRICO.MINUTOS_ANTIRREBOTE;
        const valor = Number(await this.variablesService.getValor(codigo, String(porDefecto)));
        return Number.isFinite(valor) && valor >= 0 ? valor : porDefecto;
    }
    constructor(crudas, marcaciones, marcacionesService, variablesService){
        this.crudas = crudas;
        this.marcaciones = marcaciones;
        this.marcacionesService = marcacionesService;
        this.variablesService = variablesService;
        this.logger = new _common.Logger(MarcacionesBiometricasService.name);
        this.avisados = new Set();
    }
};
MarcacionesBiometricasService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _marcacionesbiometricasrepository.MarcacionesBiometricasRepository === "undefined" ? Object : _marcacionesbiometricasrepository.MarcacionesBiometricasRepository,
        typeof _repositories.MarcacionesRepository === "undefined" ? Object : _repositories.MarcacionesRepository,
        typeof _marcacionesservice.MarcacionesService === "undefined" ? Object : _marcacionesservice.MarcacionesService,
        typeof _variablessistemaservice.VariablesSistemaService === "undefined" ? Object : _variablessistemaservice.VariablesSistemaService
    ])
], MarcacionesBiometricasService);

//# sourceMappingURL=marcaciones-biometricas.service.js.map