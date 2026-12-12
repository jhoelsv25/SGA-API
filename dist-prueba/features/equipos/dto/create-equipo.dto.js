"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CreateEquipoDto", {
    enumerable: true,
    get: function() {
        return CreateEquipoDto;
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
let CreateEquipoDto = class CreateEquipoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre identificador del equipo",
        example: "Kiosko Estudiantes"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)({
        message: "El nombre del equipo es obligatorio."
    }),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", String)
], CreateEquipoDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Ubicación física en el colegio",
        example: "Puerta principal"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)({
        message: "La ubicación del equipo es obligatoria."
    }),
    (0, _classvalidator.MaxLength)(150),
    _ts_metadata("design:type", String)
], CreateEquipoDto.prototype, "ubicacion", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Tipo de equipo",
        enum: _constants.EQUIPO_TIPOS,
        example: "kiosko"
    }),
    (0, _classvalidator.IsIn)(_constants.EQUIPO_TIPOS, {
        message: "El tipo debe ser kiosko."
    }),
    _ts_metadata("design:type", typeof _constants.EquipoTipo === "undefined" ? Object : _constants.EquipoTipo)
], CreateEquipoDto.prototype, "tipo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Propósito del equipo",
        enum: _constants.EQUIPO_PROPOSITOS,
        example: "marcacion"
    }),
    (0, _classvalidator.IsIn)(_constants.EQUIPO_PROPOSITOS, {
        message: "El propósito debe ser marcacion o sesiones."
    }),
    _ts_metadata("design:type", typeof _constants.EquipoProposito === "undefined" ? Object : _constants.EquipoProposito)
], CreateEquipoDto.prototype, "proposito", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Tipos de personas habilitadas (ej: estudiantes, docentes)",
        example: "estudiantes"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.IsNotEmpty)({
        message: "Indique quién puede usar este equipo."
    }),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", String)
], CreateEquipoDto.prototype, "usuariosPermitidos", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Número de serie (obligatorio para biométricos)"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(100),
    _ts_metadata("design:type", Object)
], CreateEquipoDto.prototype, "numeroSerie", void 0);

//# sourceMappingURL=create-equipo.dto.js.map