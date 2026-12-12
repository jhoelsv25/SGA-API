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
    get BIMESTRE_ABIERTO_KEY () {
        return BIMESTRE_ABIERTO_KEY;
    },
    get BimestreAbierto () {
        return BimestreAbierto;
    },
    get BimestreAbiertoGuard () {
        return BimestreAbiertoGuard;
    }
});
const _common = require("@nestjs/common");
const _core = require("@nestjs/core");
const _marcacionreglasutil = require("../marcaciones/utils/marcacion-reglas.util");
const _cierrebimestreservice = require("./cierre-bimestre.service");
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
const BIMESTRE_ABIERTO_KEY = "bimestreAbierto";
const ES_FECHA = /^\d{4}-\d{2}-\d{2}$/;
const ES_UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
let BimestreAbiertoGuard = class BimestreAbiertoGuard {
    async canActivate(context) {
        const origenes = this.reflector.get(BIMESTRE_ABIERTO_KEY, context.getHandler()) ?? [];
        const { params = {}, body = {} } = context.switchToHttp().getRequest();
        for (const origen of origenes){
            if ("entidad" in origen) {
                const id = "param" in origen ? params[origen.param] : body[origen.body];
                if (typeof id === "string" && ES_UUID.test(id)) {
                    await this.cierre.exigirAbiertoPara(origen.entidad, id);
                }
                continue;
            }
            const fecha = (valor)=>typeof valor === "string" && ES_FECHA.test(valor) ? valor : undefined;
            const hasta = origen.hasta ? fecha(body[origen.hasta]) : undefined;
            const desde = fecha(body[origen.desde]) ?? hasta ?? (origen.hoySiFalta ? (0, _marcacionreglasutil.fechaEnColegio)() : undefined);
            if (desde) await this.cierre.exigirAbiertoEntre(desde, hasta ?? desde);
        }
        return true;
    }
    constructor(reflector, cierre){
        this.reflector = reflector;
        this.cierre = cierre;
    }
};
BimestreAbiertoGuard = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _core.Reflector === "undefined" ? Object : _core.Reflector,
        typeof _cierrebimestreservice.CierreBimestreService === "undefined" ? Object : _cierrebimestreservice.CierreBimestreService
    ])
], BimestreAbiertoGuard);
const BimestreAbierto = (...origenes)=>(0, _common.applyDecorators)((0, _common.SetMetadata)(BIMESTRE_ABIERTO_KEY, origenes), (0, _common.UseGuards)(BimestreAbiertoGuard));

//# sourceMappingURL=bimestre-abierto.guard.js.map