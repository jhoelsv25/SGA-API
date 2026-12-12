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
    get Permiso () {
        return Permiso;
    },
    get RequierePermiso () {
        return RequierePermiso;
    }
});
const _common = require("@nestjs/common");
const _rolesdecorator = require("../decorators/roles.decorator");
let RequierePermiso = class RequierePermiso {
    constructor(codigo){
        this.codigo = codigo;
    }
};
const Permiso = (codigo)=>(0, _common.SetMetadata)(_rolesdecorator.ROLES_KEY, new RequierePermiso(codigo));

//# sourceMappingURL=permiso.decorator.js.map