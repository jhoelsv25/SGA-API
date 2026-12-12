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
    get BCRYPT_SALT_ROUNDS () {
        return BCRYPT_SALT_ROUNDS;
    },
    get comparePassword () {
        return comparePassword;
    },
    get generateRandomHex () {
        return generateRandomHex;
    },
    get hashPassword () {
        return hashPassword;
    },
    get hashSha256 () {
        return hashSha256;
    }
});
const _crypto = /*#__PURE__*/ _interop_require_wildcard(require("crypto"));
const _bcryptjs = /*#__PURE__*/ _interop_require_wildcard(require("bcryptjs"));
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
const BCRYPT_SALT_ROUNDS = 10;
async function hashPassword(password) {
    return _bcryptjs.hash(password, BCRYPT_SALT_ROUNDS);
}
async function comparePassword(password, hash) {
    return _bcryptjs.compare(password, hash);
}
function hashSha256(data) {
    return _crypto.createHash("sha256").update(data).digest("hex");
}
function generateRandomHex(bytes = 32) {
    return _crypto.randomBytes(bytes).toString("hex");
}

//# sourceMappingURL=crypto.util.js.map