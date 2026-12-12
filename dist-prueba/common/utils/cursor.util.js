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
    get decodeCursor () {
        return decodeCursor;
    },
    get encodeCursor () {
        return encodeCursor;
    }
});
function encodeCursor(payload) {
    if (!payload) return null;
    try {
        const json = JSON.stringify(payload);
        return Buffer.from(json, "utf-8").toString("base64url");
    } catch  {
        return null;
    }
}
function decodeCursor(cursor) {
    if (!cursor || typeof cursor !== "string" || !cursor.trim()) {
        return null;
    }
    try {
        const json = Buffer.from(cursor.trim(), "base64url").toString("utf-8");
        return JSON.parse(json);
    } catch  {
        return null;
    }
}

//# sourceMappingURL=cursor.util.js.map