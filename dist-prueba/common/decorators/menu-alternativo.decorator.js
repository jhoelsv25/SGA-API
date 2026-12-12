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
    get MENU_ALTERNATIVO_KEY () {
        return MENU_ALTERNATIVO_KEY;
    },
    get MenuAlternativo () {
        return MenuAlternativo;
    }
});
const _common = require("@nestjs/common");
const MENU_ALTERNATIVO_KEY = "menuAlternativo";
const MenuAlternativo = (...rutas)=>(0, _common.SetMetadata)(MENU_ALTERNATIVO_KEY, rutas.length === 1 ? rutas[0] : rutas);

//# sourceMappingURL=menu-alternativo.decorator.js.map