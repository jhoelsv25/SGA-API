"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AppModule", {
    enumerable: true,
    get: function() {
        return AppModule;
    }
});
const _common = require("@nestjs/common");
const _config = require("@nestjs/config");
const _core = require("@nestjs/core");
const _appcontroller = require("./app.controller");
const _appservice = require("./app.service");
const _guards = require("./common/guards");
const _permisosmodule = require("./common/permisos/permisos.module");
const _rolmenusservice = require("./common/services/rol-menus.service");
const _core1 = require("./core");
const _featuresmodule = require("./features/features.module");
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
let AppModule = class AppModule {
};
AppModule = _ts_decorate([
    (0, _common.Module)({
        imports: [
            _permisosmodule.PermisosModule,
            _config.ConfigModule.forRoot({
                isGlobal: true
            }),
            _core1.CoreModule,
            _featuresmodule.FeaturesModule
        ],
        controllers: [
            _appcontroller.AppController
        ],
        providers: [
            _appservice.AppService,
            {
                provide: _core.APP_GUARD,
                useClass: _guards.JwtAuthGuard
            },
            {
                provide: _core.APP_GUARD,
                useClass: _guards.RolesGuard
            },
            _rolmenusservice.RolMenusService,
            {
                provide: _core.APP_GUARD,
                useClass: _guards.MenuAccessGuard
            }
        ]
    })
], AppModule);

//# sourceMappingURL=app.module.js.map