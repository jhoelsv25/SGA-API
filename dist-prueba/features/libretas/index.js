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
    get LibretasModule () {
        return _libretasmodule.LibretasModule;
    },
    get LibretasService () {
        return _libretasservice.LibretasService;
    }
});
const _libretasmodule = require("./libretas.module");
const _libretasservice = require("./libretas.service");

//# sourceMappingURL=index.js.map