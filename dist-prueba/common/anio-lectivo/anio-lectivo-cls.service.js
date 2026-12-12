"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AnioLectivoCls", {
    enumerable: true,
    get: function() {
        return AnioLectivoCls;
    }
});
const _common = require("@nestjs/common");
const _nestjscls = require("nestjs-cls");
const _aniolectivoconstants = require("./anio-lectivo.constants");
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
let AnioLectivoCls = class AnioLectivoCls {
    id() {
        if (!this.cls.isActive()) return undefined;
        const value = this.cls.get(_aniolectivoconstants.CLS_ANIO_ACADEMICO_ID);
        return value || undefined;
    }
    constructor(cls){
        this.cls = cls;
    }
};
AnioLectivoCls = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _nestjscls.ClsService === "undefined" ? Object : _nestjscls.ClsService
    ])
], AnioLectivoCls);

//# sourceMappingURL=anio-lectivo-cls.service.js.map