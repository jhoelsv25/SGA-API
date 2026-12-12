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
    get DRIZZLE () {
        return DRIZZLE;
    },
    get PG_POOL () {
        return PG_POOL;
    }
});
const PG_POOL = Symbol("PG_POOL");
const DRIZZLE = Symbol("DRIZZLE");

//# sourceMappingURL=database.constants.js.map