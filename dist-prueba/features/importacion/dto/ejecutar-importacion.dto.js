"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "EjecutarImportacionDto", {
    enumerable: true,
    get: function() {
        return EjecutarImportacionDto;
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
let EjecutarImportacionDto = class EjecutarImportacionDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "Tipo de plantilla / entidad a importar",
        enum: Object.values(_constants.TIPO_IMPORTACION),
        example: "estudiantes"
    }),
    (0, _classvalidator.IsIn)(Object.values(_constants.TIPO_IMPORTACION), {
        message: "Tipo de importación no válido. Debe ser personas, estudiantes, docentes, apoderados, matriculas, carga_academica o horarios."
    }),
    (0, _classvalidator.IsNotEmpty)({
        message: "El tipo de importación es obligatorio"
    }),
    _ts_metadata("design:type", typeof TipoImportacion === "undefined" ? Object : TipoImportacion)
], EjecutarImportacionDto.prototype, "tipo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Identificador del lote previsualizado almacenado temporalmente en Redis",
        example: "550e8400-e29b-41d4-a716-446655440000"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsUUID)("4", {
        message: "El identificador del lote no es válido."
    }),
    _ts_metadata("design:type", String)
], EjecutarImportacionDto.prototype, "loteId", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Filas validadas (opcional si se indica loteId)",
        type: [
            Object
        ]
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsArray)({
        message: "Las filas deben ser un arreglo"
    }),
    (0, _classvalidator.ArrayMinSize)(1, {
        message: "No hay filas válidas para importar."
    }),
    (0, _classvalidator.ArrayMaxSize)(_constants.IMPORTACION_MAX_FILAS, {
        message: `El archivo supera las ${_constants.IMPORTACION_MAX_FILAS} filas. Divídalo en varios archivos.`
    }),
    (0, _classtransformer.Type)(()=>Object),
    _ts_metadata("design:type", Array)
], EjecutarImportacionDto.prototype, "filas", void 0);

//# sourceMappingURL=ejecutar-importacion.dto.js.map