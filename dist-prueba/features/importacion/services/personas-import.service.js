"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PersonasImportService", {
    enumerable: true,
    get: function() {
        return PersonasImportService;
    }
});
const _common = require("@nestjs/common");
const _personasservice = require("../../personas/personas.service");
const _constants = require("../constants");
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
let PersonasImportService = class PersonasImportService {
    analizar(ctx) {
        const { numeroFila, datos, personaExistente } = ctx;
        if (personaExistente) {
            return {
                numeroFila,
                datos,
                estado: "ya_registrada",
                accion: "omitir",
                mensaje: _constants.IMPORTACION_MESSAGES.YA_REGISTRADO("en el padrón")
            };
        }
        return {
            numeroFila,
            datos,
            estado: "valida",
            accion: "crear"
        };
    }
    async procesar(ctx) {
        const { basePersona, personaExistente, actorId, ip } = ctx;
        if (personaExistente) {
            return null;
        }
        await this.personasService.create(basePersona, actorId, ip);
        return {};
    }
    constructor(personasService){
        this.personasService = personasService;
    }
};
PersonasImportService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _personasservice.PersonasService === "undefined" ? Object : _personasservice.PersonasService
    ])
], PersonasImportService);

//# sourceMappingURL=personas-import.service.js.map