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
    get MENU_ACCESS_KEY () {
        return MENU_ACCESS_KEY;
    },
    get MenuAccess () {
        return MenuAccess;
    }
});
const _common = require("@nestjs/common");
const MENU_ACCESS_KEY = "menuAccess";
const MenuAccess = (...rutas)=>{
    const lista = rutas.flat();
    return (0, _common.SetMetadata)(MENU_ACCESS_KEY, lista.length === 1 ? lista[0] : lista);
};

//# sourceMappingURL=menu-access.decorator.js.map