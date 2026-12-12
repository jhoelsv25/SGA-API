"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "LibretaArchivoStore", {
    enumerable: true,
    get: function() {
        return LibretaArchivoStore;
    }
});
const _common = require("@nestjs/common");
const _nodecrypto = require("node:crypto");
const _promises = require("node:fs/promises");
const _nodepath = /*#__PURE__*/ _interop_require_default(require("node:path"));
const _constants = require("../constants");
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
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
let LibretaArchivoStore = class LibretaArchivoStore {
    async guardar(buffer) {
        const carpeta = _nodepath.default.join(process.cwd(), "uploads", _constants.CARPETA_LIBRETAS);
        await (0, _promises.mkdir)(carpeta, {
            recursive: true
        });
        const nombre = `${(0, _nodecrypto.randomUUID)()}.pdf`;
        await (0, _promises.writeFile)(_nodepath.default.join(carpeta, nombre), buffer);
        return `/uploads/${_constants.CARPETA_LIBRETAS}/${nombre}`;
    }
    rutaAbsoluta(archivoUrl) {
        const relativo = archivoUrl.replace(/^\/uploads\//, "");
        return _nodepath.default.join(process.cwd(), "uploads", relativo);
    }
};
LibretaArchivoStore = _ts_decorate([
    (0, _common.Injectable)()
], LibretaArchivoStore);

//# sourceMappingURL=libreta-archivo.store.js.map