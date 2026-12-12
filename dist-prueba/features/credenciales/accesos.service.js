"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AccesosService", {
    enumerable: true,
    get: function() {
        return AccesosService;
    }
});
const _common = require("@nestjs/common");
const _constants = require("./constants");
const _repositories = require("./repositories");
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
let AccesosService = class AccesosService {
    async buscar(q) {
        const palabras = q.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").split(/[\s,]+/).filter(Boolean);
        if (palabras.length === 0) return [];
        const encontradas = await this.repository.buscar(palabras);
        const { fichas, cuentas } = await this.gruposDe(encontradas);
        return encontradas.map((p)=>({
                personaId: p.personaId,
                documento: p.documento,
                nombreCompleto: p.nombreCompleto,
                grupos: this.grupos(p.personaId, fichas, cuentas)
            }));
    }
    async detalle(personaId) {
        const persona = await this.repository.persona(personaId);
        if (!persona) throw new _common.NotFoundException(_constants.CREDENCIAL_MESSAGES.PERSONA_NOT_FOUND);
        const [{ fichas, cuentas }, credencial, esPersonal] = await Promise.all([
            this.gruposDe([
                persona
            ]),
            this.repository.credencialActiva(personaId),
            this.claves.esPersonal(personaId)
        ]);
        const cuenta = cuentas[0];
        return {
            ...persona,
            grupos: this.grupos(personaId, fichas, cuentas),
            credencial,
            /** RF-007 V9: solo el personal tiene código de marcado. */ esPersonal,
            cuenta: cuenta ? {
                id: cuenta.id,
                nombreUsuario: cuenta.nombreUsuario,
                estado: cuenta.estado,
                esAdministrador: cuenta.roles.includes("Administrador")
            } : null
        };
    }
    async gruposDe(lista) {
        const ids = lista.map((p)=>p.personaId);
        const [fichas, cuentas] = await Promise.all([
            this.repository.fichas(ids),
            this.repository.cuentas(ids)
        ]);
        return {
            fichas,
            cuentas
        };
    }
    grupos(personaId, fichas, cuentas) {
        return [
            ...new Set([
                ...fichas.filter((f)=>f.personaId === personaId).map((f)=>f.grupo),
                ...cuentas.filter((c)=>c.personaId === personaId).flatMap((c)=>c.roles)
            ])
        ];
    }
    constructor(repository, claves){
        this.repository = repository;
        this.claves = claves;
    }
};
AccesosService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.AccesosRepository === "undefined" ? Object : _repositories.AccesosRepository,
        typeof _repositories.ClavesMarcadoRepository === "undefined" ? Object : _repositories.ClavesMarcadoRepository
    ])
], AccesosService);

//# sourceMappingURL=accesos.service.js.map