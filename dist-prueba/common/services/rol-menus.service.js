"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "RolMenusService", {
    enumerable: true,
    get: function() {
        return RolMenusService;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../core/database");
const _schema = require("../../core/database/schema");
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
function _ts_param(paramIndex, decorator) {
    return function(target, key) {
        decorator(target, key, paramIndex);
    };
}
let RolMenusService = class RolMenusService {
    /** ¿El rol tiene asignado el menú vigente con esa ruta? */ async tieneMenu(rolId, ruta) {
        const [row] = await this.db.select({
            menuId: _schema.rolMenus.menuId
        }).from(_schema.rolMenus).innerJoin(_schema.menus, (0, _drizzleorm.eq)(_schema.rolMenus.menuId, _schema.menus.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.rolMenus.rolId, rolId), (0, _drizzleorm.eq)(_schema.menus.ruta, ruta), (0, _drizzleorm.eq)(_schema.menus.vigente, true))).limit(1);
        return Boolean(row);
    }
    constructor(db){
        this.db = db;
    }
};
RolMenusService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], RolMenusService);

//# sourceMappingURL=rol-menus.service.js.map