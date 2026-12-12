"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MenusModule", {
    enumerable: true,
    get: function() {
        return MenusModule;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _menusrepository = require("./repositories/menus.repository");
const _menuscontroller = require("./menus.controller");
const _menusservice = require("./menus.service");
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
let MenusModule = class MenusModule {
};
MenusModule = _ts_decorate([
    (0, _common.Module)({
        controllers: [
            _menuscontroller.MenusController
        ],
        providers: [
            _menusservice.MenusService,
            _menusrepository.MenusRepository,
            _auditservice.AuditService
        ],
        exports: [
            _menusservice.MenusService,
            _menusrepository.MenusRepository
        ]
    })
], MenusModule);

//# sourceMappingURL=menus.module.js.map