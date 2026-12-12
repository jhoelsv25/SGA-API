"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CatalogosModule", {
    enumerable: true,
    get: function() {
        return CatalogosModule;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _rolmenusservice = require("../../common/services/rol-menus.service");
const _catalogoscontroller = require("./catalogos.controller");
const _catalogosservice = require("./catalogos.service");
const _repositories = require("./repositories");
const _tablassistemacontroller = require("./tablas-sistema.controller");
const _tablassistemaservice = require("./tablas-sistema.service");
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
let CatalogosModule = class CatalogosModule {
};
CatalogosModule = _ts_decorate([
    (0, _common.Module)({
        controllers: [
            _catalogoscontroller.CatalogosController,
            _tablassistemacontroller.TablasSistemaController
        ],
        providers: [
            _repositories.CatalogosRepository,
            _catalogosservice.CatalogosService,
            _tablassistemaservice.TablasSistemaService,
            _rolmenusservice.RolMenusService,
            _auditservice.AuditService
        ],
        exports: [
            _catalogosservice.CatalogosService
        ]
    })
], CatalogosModule);

//# sourceMappingURL=catalogos.module.js.map