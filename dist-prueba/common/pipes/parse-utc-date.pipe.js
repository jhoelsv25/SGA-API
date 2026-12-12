"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ParseUtcDatePipe", {
    enumerable: true,
    get: function() {
        return ParseUtcDatePipe;
    }
});
const _common = require("@nestjs/common");
const _dateutil = require("../utils/date.util");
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
let ParseUtcDatePipe = class ParseUtcDatePipe {
    transform(value) {
        if (!value) {
            throw new _common.BadRequestException("La fecha es obligatoria");
        }
        const normalized = (0, _dateutil.normalizeToUtc)(value);
        if (!normalized) {
            throw new _common.BadRequestException(`Formato de fecha inválido: "${value}". Use YYYY-MM-DD o ISO UTC.`);
        }
        return normalized;
    }
};
ParseUtcDatePipe = _ts_decorate([
    (0, _common.Injectable)()
], ParseUtcDatePipe);

//# sourceMappingURL=parse-utc-date.pipe.js.map