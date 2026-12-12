"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SeccionQueryDto", {
    enumerable: true,
    get: function() {
        return SeccionQueryDto;
    }
});
const _swagger = require("@nestjs/swagger");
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
let SeccionQueryDto = class SeccionQueryDto {
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "UUID del grado para filtrar secciones",
        example: "a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4", {
        message: "El id del grado debe ser un UUID válido."
    }),
    _ts_metadata("design:type", String)
], SeccionQueryDto.prototype, "gradoId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        enum: _constants.ESTADOS_SECCION,
        description: "Estado de la sección (activa o cerrada)",
        example: "activa"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsIn)(_constants.ESTADOS_SECCION, {
        message: "El estado debe ser 'activa' o 'cerrada'."
    }),
    _ts_metadata("design:type", typeof EstadoSeccion === "undefined" ? Object : EstadoSeccion)
], SeccionQueryDto.prototype, "estado", void 0);

//# sourceMappingURL=seccion-query.dto.js.map