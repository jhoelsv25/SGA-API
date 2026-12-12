"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AnioLectivoModule", {
    enumerable: true,
    get: function() {
        return AnioLectivoModule;
    }
});
const _common = require("@nestjs/common");
const _nestjscls = require("nestjs-cls");
const _aniolectivoclsservice = require("./anio-lectivo-cls.service");
const _aniolectivomiddleware = require("./anio-lectivo.middleware");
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
let AnioLectivoModule = class AnioLectivoModule {
};
AnioLectivoModule = _ts_decorate([
    (0, _common.Global)(),
    (0, _common.Module)({
        imports: [
            _nestjscls.ClsModule.forRoot({
                global: true,
                middleware: {
                    mount: true,
                    setup: (cls, req)=>(0, _aniolectivomiddleware.asignarAnioLectivo)(cls, req)
                }
            })
        ],
        providers: [
            _aniolectivoclsservice.AnioLectivoCls
        ],
        exports: [
            _aniolectivoclsservice.AnioLectivoCls
        ]
    })
], AnioLectivoModule);

//# sourceMappingURL=anio-lectivo.module.js.map