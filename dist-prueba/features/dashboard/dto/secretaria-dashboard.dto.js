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
    get SecretariaComunicadoRecienteDto () {
        return SecretariaComunicadoRecienteDto;
    },
    get SecretariaDashboardDataDto () {
        return SecretariaDashboardDataDto;
    },
    get SecretariaEstudianteAlertaDto () {
        return SecretariaEstudianteAlertaDto;
    },
    get SecretariaKpisDto () {
        return SecretariaKpisDto;
    },
    get SecretariaMatriculasGradoDto () {
        return SecretariaMatriculasGradoDto;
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
let SecretariaKpisDto = class SecretariaKpisDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], SecretariaKpisDto.prototype, "matriculasMes", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], SecretariaKpisDto.prototype, "retiradosMes", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], SecretariaKpisDto.prototype, "trasladadosMes", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], SecretariaKpisDto.prototype, "estudiantesSinApoderado", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], SecretariaKpisDto.prototype, "estudiantesSinDocumento", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], SecretariaKpisDto.prototype, "libretasPendientes", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: Number,
        nullable: true,
        description: "Null si hoy no se esperaba a ningún estudiante"
    }),
    _ts_metadata("design:type", Object)
], SecretariaKpisDto.prototype, "asistenciaHoyPorcentaje", void 0);
let SecretariaMatriculasGradoDto = class SecretariaMatriculasGradoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], SecretariaMatriculasGradoDto.prototype, "grado", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], SecretariaMatriculasGradoDto.prototype, "matriculados", void 0);
let SecretariaEstudianteAlertaDto = class SecretariaEstudianteAlertaDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], SecretariaEstudianteAlertaDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], SecretariaEstudianteAlertaDto.prototype, "nombreCompleto", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], SecretariaEstudianteAlertaDto.prototype, "grado", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], SecretariaEstudianteAlertaDto.prototype, "seccion", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], SecretariaEstudianteAlertaDto.prototype, "tipoAlerta", void 0);
let SecretariaComunicadoRecienteDto = class SecretariaComunicadoRecienteDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], SecretariaComunicadoRecienteDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], SecretariaComunicadoRecienteDto.prototype, "titulo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], SecretariaComunicadoRecienteDto.prototype, "publicadoEn", void 0);
let SecretariaDashboardDataDto = class SecretariaDashboardDataDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: SecretariaKpisDto
    }),
    _ts_metadata("design:type", typeof SecretariaKpisDto === "undefined" ? Object : SecretariaKpisDto)
], SecretariaDashboardDataDto.prototype, "kpis", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            SecretariaMatriculasGradoDto
        ]
    }),
    _ts_metadata("design:type", Array)
], SecretariaDashboardDataDto.prototype, "matriculasPorGrado", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            SecretariaEstudianteAlertaDto
        ]
    }),
    _ts_metadata("design:type", Array)
], SecretariaDashboardDataDto.prototype, "estudiantesConAlerta", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            SecretariaComunicadoRecienteDto
        ]
    }),
    _ts_metadata("design:type", Array)
], SecretariaDashboardDataDto.prototype, "comunicadosRecientes", void 0);

//# sourceMappingURL=secretaria-dashboard.dto.js.map