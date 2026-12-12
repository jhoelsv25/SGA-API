"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "InstrumentoObservacionService", {
    enumerable: true,
    get: function() {
        return InstrumentoObservacionService;
    }
});
const _common = require("@nestjs/common");
const _constants = require("../constants");
const _utils = require("../utils");
const _observacionescomunservice = require("./observaciones-comun.service");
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
let InstrumentoObservacionService = class InstrumentoObservacionService {
    get repo() {
        return this.comun.repository;
    }
    listar() {
        return this.repo.instrumentos();
    }
    async vigente() {
        const instrumento = await this.repo.instrumentoVigente();
        if (!instrumento) throw new _common.NotFoundException(_constants.MENSAJES_OBSERVACION.SIN_INSTRUMENTO);
        return instrumento;
    }
    async obtener(id) {
        const instrumento = await this.repo.instrumento(id);
        if (!instrumento) throw new _common.NotFoundException(_constants.MENSAJES_OBSERVACION.INSTRUMENTO_NO_ENCONTRADO);
        return instrumento;
    }
    /**
   * Carga una versión. Puede guardarse incompleta, pero solo una completa (5 desempeños, 4
   * niveles con su descripción) puede marcarse como vigente. Marcarla vigente deja a la
   * anterior sin ese carácter; las observaciones ya programadas conservan su versión.
   */ async crear(dto, actor) {
        const codigo = dto.codigo.trim();
        if (await this.repo.existeCodigoInstrumento(codigo)) {
            throw new _common.ConflictException(_constants.MENSAJES_OBSERVACION.INSTRUMENTO_CODIGO_REPETIDO);
        }
        const contenido = (0, _utils.normalizarContenido)({
            desempenos: dto.desempenos.map((d)=>({
                    numero: d.numero,
                    nombre: d.nombre,
                    aspectos: d.aspectos,
                    niveles: d.niveles.map((n)=>({
                            nivel: n.nivel,
                            nombre: "",
                            grupo: "insatisfactorio",
                            descripcion: n.descripcion
                        }))
                }))
        });
        const vigente = dto.vigente === true;
        if (vigente && !(0, _utils.contenidoInstrumentoCompleto)(contenido)) {
            throw new _common.BadRequestException(_constants.MENSAJES_OBSERVACION.INSTRUMENTO_INCOMPLETO);
        }
        const id = await this.repo.crearInstrumento({
            codigo,
            nombre: dto.nombre.trim(),
            fuente: dto.fuente?.trim(),
            contenido,
            creadoPorId: actor.id
        }, vigente);
        await this.comun.auditar(actor, "crear", "instrumentos_observacion", id, {
            codigo,
            vigente
        });
        return await this.obtener(id);
    }
    async marcarVigente(id, actor) {
        const instrumento = await this.obtener(id);
        if (!(0, _utils.contenidoInstrumentoCompleto)(instrumento.contenido)) {
            throw new _common.BadRequestException(_constants.MENSAJES_OBSERVACION.INSTRUMENTO_INCOMPLETO);
        }
        await this.repo.marcarInstrumentoVigente(id);
        await this.comun.auditar(actor, "actualizar", "instrumentos_observacion", id, {
            codigo: instrumento.codigo,
            vigente: true
        });
        return await this.obtener(id);
    }
    constructor(comun){
        this.comun = comun;
    }
};
InstrumentoObservacionService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _observacionescomunservice.ObservacionesComunService === "undefined" ? Object : _observacionescomunservice.ObservacionesComunService
    ])
], InstrumentoObservacionService);

//# sourceMappingURL=instrumento-observacion.service.js.map