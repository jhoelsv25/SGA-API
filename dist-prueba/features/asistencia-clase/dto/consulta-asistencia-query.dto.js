"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ConsultaAsistenciaQueryDto", {
    enumerable: true,
    get: function() {
        return ConsultaAsistenciaQueryDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classvalidator = require("class-validator");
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
let ConsultaAsistenciaQueryDto = class ConsultaAsistenciaQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-03-01",
        description: "Inicio del rango (p. ej. del bimestre)"
    }),
    (0, _classvalidator.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: "La fecha debe tener el formato AAAA-MM-DD."
    }),
    _ts_metadata("design:type", String)
], ConsultaAsistenciaQueryDto.prototype, "desde", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-05-14"
    }),
    (0, _classvalidator.Matches)(/^\d{4}-\d{2}-\d{2}$/, {
        message: "La fecha debe tener el formato AAAA-MM-DD."
    }),
    _ts_metadata("design:type", String)
], ConsultaAsistenciaQueryDto.prototype, "hasta", void 0);

//# sourceMappingURL=consulta-asistencia-query.dto.js.map