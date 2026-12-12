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
    get ExcepcionAsistenciaDto () {
        return ExcepcionAsistenciaDto;
    },
    get GuardarAsistenciaDto () {
        return GuardarAsistenciaDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classtransformer = require("class-transformer");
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
let ExcepcionAsistenciaDto = class ExcepcionAsistenciaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID de la matrícula del estudiante"
    }),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], ExcepcionAsistenciaDto.prototype, "matriculaId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: _constants.ESTADOS_MARCABLES_DOCENTE
    }),
    (0, _classvalidator.IsIn)(_constants.ESTADOS_MARCABLES_DOCENTE),
    _ts_metadata("design:type", typeof EstadoMarcableDocente === "undefined" ? Object : EstadoMarcableDocente)
], ExcepcionAsistenciaDto.prototype, "estado", void 0);
let GuardarAsistenciaDto = class GuardarAsistenciaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            ExcepcionAsistenciaDto
        ],
        description: "Solo las excepciones (tardanza o falta); el resto queda en presente."
    }),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ArrayMaxSize)(100),
    (0, _classvalidator.ValidateNested)({
        each: true
    }),
    (0, _classtransformer.Type)(()=>ExcepcionAsistenciaDto),
    _ts_metadata("design:type", Array)
], GuardarAsistenciaDto.prototype, "excepciones", void 0);

//# sourceMappingURL=guardar-asistencia.dto.js.map