"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CreateRoleDto", {
    enumerable: true,
    get: function() {
        return CreateRoleDto;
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
let CreateRoleDto = class CreateRoleDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre único del rol",
        example: "Coordinador Pedagógico",
        maxLength: 50
    }),
    (0, _classvalidator.IsString)({
        message: "El nombre del rol debe ser texto"
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El nombre del rol es obligatorio"
    }),
    (0, _classvalidator.MaxLength)(50, {
        message: "El nombre no puede exceder 50 caracteres"
    }),
    _ts_metadata("design:type", String)
], CreateRoleDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Descripción de las responsabilidades del rol",
        example: "Supervisa la planificación y avance curricular de los docentes",
        maxLength: 255
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)({
        message: "La descripción debe ser texto"
    }),
    (0, _classvalidator.MaxLength)(255, {
        message: "La descripción no puede exceder 255 caracteres"
    }),
    _ts_metadata("design:type", String)
], CreateRoleDto.prototype, "descripcion", void 0);

//# sourceMappingURL=create-role.dto.js.map