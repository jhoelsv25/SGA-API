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
    get CambiarAlcanceLibretasDto () {
        return CambiarAlcanceLibretasDto;
    },
    get CambiarFechaLibretasDto () {
        return CambiarFechaLibretasDto;
    },
    get ProgramarLibretasDto () {
        return ProgramarLibretasDto;
    },
    get PublicarLibretasDto () {
        return PublicarLibretasDto;
    },
    get VistaPreviaLibretasDto () {
        return VistaPreviaLibretasDto;
    }
});
const _classvalidator = require("class-validator");
const _constants = require("../constants");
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
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}
let ProgramarLibretasDto = class ProgramarLibretasDto {
};
_ts_decorate([
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], ProgramarLibretasDto.prototype, "periodoId", void 0);
_ts_decorate([
    (0, _classvalidator.IsDateString)(),
    _ts_metadata("design:type", String)
], ProgramarLibretasDto.prototype, "fechaLimite", void 0);
let CambiarFechaLibretasDto = class CambiarFechaLibretasDto {
};
_ts_decorate([
    (0, _classvalidator.IsDateString)(),
    _ts_metadata("design:type", String)
], CambiarFechaLibretasDto.prototype, "fechaLimite", void 0);
let VistaPreviaLibretasDto = class VistaPreviaLibretasDto {
};
_ts_decorate([
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], VistaPreviaLibretasDto.prototype, "seccionId", void 0);
_ts_decorate([
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], VistaPreviaLibretasDto.prototype, "periodoId", void 0);
let PublicarLibretasDto = class PublicarLibretasDto {
};
_ts_decorate([
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], PublicarLibretasDto.prototype, "seccionId", void 0);
_ts_decorate([
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], PublicarLibretasDto.prototype, "periodoId", void 0);
_ts_decorate([
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(20000),
    _ts_metadata("design:type", String)
], PublicarLibretasDto.prototype, "asignaciones", void 0);
let CambiarAlcanceLibretasDto = class CambiarAlcanceLibretasDto {
};
_ts_decorate([
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], CambiarAlcanceLibretasDto.prototype, "rolId", void 0);
_ts_decorate([
    (0, _classvalidator.IsIn)(_constants.ALCANCES_LIBRETA),
    _ts_metadata("design:type", Object)
], CambiarAlcanceLibretasDto.prototype, "alcance", void 0);

//# sourceMappingURL=libretas.dto.js.map