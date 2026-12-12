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
    get CampoModificadoDto () {
        return CampoModificadoDto;
    },
    get HistorialCorreccionCriticaDto () {
        return HistorialCorreccionCriticaDto;
    }
});
const _swagger = require("@nestjs/swagger");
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
let CampoModificadoDto = class CampoModificadoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Nombre del campo",
        example: "apellidoMaterno"
    }),
    _ts_metadata("design:type", String)
], CampoModificadoDto.prototype, "campo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Valor anterior",
        example: "Ramos"
    }),
    _ts_metadata("design:type", Object)
], CampoModificadoDto.prototype, "valorAnterior", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Valor nuevo corregido",
        example: "Romero"
    }),
    _ts_metadata("design:type", Object)
], CampoModificadoDto.prototype, "valorNuevo", void 0);
let HistorialCorreccionCriticaDto = class HistorialCorreccionCriticaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "ID del registro de auditoría",
        example: 104
    }),
    _ts_metadata("design:type", Number)
], HistorialCorreccionCriticaDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Fecha y hora en que se realizó la corrección (ISO 8601)"
    }),
    _ts_metadata("design:type", String)
], HistorialCorreccionCriticaDto.prototype, "fechaHora", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Nombre del usuario o cuenta que realizó la corrección",
        example: "admin"
    }),
    _ts_metadata("design:type", Object)
], HistorialCorreccionCriticaDto.prototype, "usuarioNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Motivo o justificación registrada",
        example: "Rectificación según partida de nacimiento"
    }),
    _ts_metadata("design:type", String)
], HistorialCorreccionCriticaDto.prototype, "motivo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Campos que fueron modificados",
        type: [
            CampoModificadoDto
        ]
    }),
    _ts_metadata("design:type", Array)
], HistorialCorreccionCriticaDto.prototype, "camposModificados", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Dirección IP desde donde se solicitó"
    }),
    _ts_metadata("design:type", Object)
], HistorialCorreccionCriticaDto.prototype, "direccionIp", void 0);

//# sourceMappingURL=historial-correccion.dto.js.map