"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "generateTemporaryPassword", {
    enumerable: true,
    get: function() {
        return generateTemporaryPassword;
    }
});
const _crypto = /*#__PURE__*/ _interop_require_wildcard(require("crypto"));
function _getRequireWildcardCache(nodeInterop) {
    if (typeof WeakMap !== "function") return null;
    var cacheBabelInterop = new WeakMap();
    var cacheNodeInterop = new WeakMap();
    return (_getRequireWildcardCache = function(nodeInterop) {
        return nodeInterop ? cacheNodeInterop : cacheBabelInterop;
    })(nodeInterop);
}
function _interop_require_wildcard(obj, nodeInterop) {
    if (!nodeInterop && obj && obj.__esModule) return obj;
    if (obj === null || typeof obj !== "object" && typeof obj !== "function") return {
        default: obj
    };
    var cache = _getRequireWildcardCache(nodeInterop);
    if (cache && cache.has(obj)) return cache.get(obj);
    var newObj = {
        __proto__: null
    };
    var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for(var key in obj){
        if (key !== "default" && Object.prototype.hasOwnProperty.call(obj, key)) {
            var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;
            if (desc && (desc.get || desc.set)) Object.defineProperty(newObj, key, desc);
            else newObj[key] = obj[key];
        }
    }
    newObj.default = obj;
    if (cache) cache.set(obj, newObj);
    return newObj;
}
function generateTemporaryPassword(length = 10) {
    const upper = "ABCDEFGHJKLMNPQRSTUVWXYZ";
    const lower = "abcdefghijkmnopqrstuvwxyz";
    const numbers = "23456789";
    const symbols = "!@#$%&*";
    // Asegurar al menos uno de cada grupo requerido
    const password = [
        upper[_crypto.randomInt(0, upper.length)],
        lower[_crypto.randomInt(0, lower.length)],
        numbers[_crypto.randomInt(0, numbers.length)],
        symbols[_crypto.randomInt(0, symbols.length)]
    ];
    const allChars = upper + lower + numbers + symbols;
    for(let i = password.length; i < length; i++){
        password.push(allChars[_crypto.randomInt(0, allChars.length)]);
    }
    // Mezclar los caracteres de forma segura
    for(let i = password.length - 1; i > 0; i--){
        const j = _crypto.randomInt(0, i + 1);
        const temp = password[i];
        password[i] = password[j];
        password[j] = temp;
    }
    return password.join("");
}

//# sourceMappingURL=password-generator.util.js.map