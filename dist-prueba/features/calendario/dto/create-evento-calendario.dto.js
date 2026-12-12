"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CreateEventoCalendarioDto", {
    enumerable: true,
    get: function() {
        return CreateEventoCalendarioDto;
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
const FECHA = /^\d{4}-\d{2}-\d{2}$/;
const FECHA_INVALIDA = "Indique una fecha válida (AAAA-MM-DD).";
let CreateEventoCalendarioDto = class CreateEventoCalendarioDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Fiestas Patrias",
        maxLength: 150
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(150),
    _ts_metadata("design:type", String)
], CreateEventoCalendarioDto.prototype, "titulo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        maxLength: 500
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(500),
    _ts_metadata("design:type", String)
], CreateEventoCalendarioDto.prototype, "descripcion", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "feriado"
    }),
    (0, _classvalidator.IsString)(),
    (0, _classvalidator.MaxLength)(30),
    _ts_metadata("design:type", typeof _constants.TipoEvento === "undefined" ? Object : _constants.TipoEvento)
], CreateEventoCalendarioDto.prototype, "tipo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-07-28"
    }),
    (0, _classvalidator.Matches)(FECHA, {
        message: FECHA_INVALIDA
    }),
    _ts_metadata("design:type", String)
], CreateEventoCalendarioDto.prototype, "fechaInicio", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "2027-07-29"
    }),
    (0, _classvalidator.Matches)(FECHA, {
        message: FECHA_INVALIDA
    }),
    _ts_metadata("design:type", String)
], CreateEventoCalendarioDto.prototype, "fechaFin", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Si se omite, feriado, suspensión y jornada pedagógica suspenden clases; el resto no."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], CreateEventoCalendarioDto.prototype, "suspendeClases", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Solo si suspende clases: docentes y auxiliares trabajan esos días (semanas de gestión)."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], CreateEventoCalendarioDto.prototype, "personalLabora", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Año escolar. Si se omite, se usa el año vigente."
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)(),
    _ts_metadata("design:type", String)
], CreateEventoCalendarioDto.prototype, "anioAcademicoId", void 0);

//# sourceMappingURL=create-evento-calendario.dto.js.map