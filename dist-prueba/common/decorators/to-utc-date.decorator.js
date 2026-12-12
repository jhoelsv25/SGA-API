"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ToUtcDate", {
    enumerable: true,
    get: function() {
        return ToUtcDate;
    }
});
const _classtransformer = require("class-transformer");
const _dateutil = require("../utils/date.util");
function ToUtcDate(options) {
    return (0, _classtransformer.Transform)(({ value })=>(0, _dateutil.normalizeToUtc)(value, options));
}

//# sourceMappingURL=to-utc-date.decorator.js.map