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
    get SeccionResponseDto () {
        return SeccionResponseDto;
    },
    get SeccionTutorDto () {
        return SeccionTutorDto;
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
let SeccionTutorDto = class SeccionTutorDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "doc-perez",
        description: "UUID del docente tutor"
    }),
    _ts_metadata("design:type", String)
], SeccionTutorDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "DOC001",
        description: "Código del docente"
    }),
    _ts_metadata("design:type", String)
], SeccionTutorDto.prototype, "codigo", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "Juan Pérez Gómez",
        description: "Nombres y apellidos completos del docente"
    }),
    _ts_metadata("design:type", String)
], SeccionTutorDto.prototype, "nombreCompleto", void 0);
let SeccionResponseDto = class SeccionResponseDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "sec-5a",
        description: "UUID de la sección"
    }),
    _ts_metadata("design:type", String)
], SeccionResponseDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "anio-2027",
        description: "UUID del año académico"
    }),
    _ts_metadata("design:type", String)
], SeccionResponseDto.prototype, "anioAcademicoId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "grado-5",
        description: "UUID del grado"
    }),
    _ts_metadata("design:type", String)
], SeccionResponseDto.prototype, "gradoId", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 5,
        description: "Número del grado escolar"
    }),
    _ts_metadata("design:type", Number)
], SeccionResponseDto.prototype, "gradoNumero", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "5.° de secundaria",
        description: "Nombre del grado escolar"
    }),
    _ts_metadata("design:type", String)
], SeccionResponseDto.prototype, "gradoNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "A",
        description: "Nombre o letra de la sección"
    }),
    _ts_metadata("design:type", String)
], SeccionResponseDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        example: "Pab. B – 201",
        description: "Aula asignada a la sección",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], SeccionResponseDto.prototype, "aula", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 35,
        description: "Capacidad de vacantes"
    }),
    _ts_metadata("design:type", Number)
], SeccionResponseDto.prototype, "vacantes", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: "activa",
        description: "Estado de la sección (activa o cerrada)"
    }),
    _ts_metadata("design:type", String)
], SeccionResponseDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: ()=>SeccionTutorDto,
        description: "Docente tutor asignado",
        nullable: true
    }),
    _ts_metadata("design:type", Object)
], SeccionResponseDto.prototype, "tutor", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 0,
        description: "Cantidad de estudiantes matriculados vigentes"
    }),
    _ts_metadata("design:type", Number)
], SeccionResponseDto.prototype, "matriculados", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 12,
        description: "Total de cursos en la carga académica de la sección"
    }),
    _ts_metadata("design:type", Number)
], SeccionResponseDto.prototype, "totalCursos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        example: 12,
        description: "Cantidad de cursos de la sección sin docente asignado"
    }),
    _ts_metadata("design:type", Number)
], SeccionResponseDto.prototype, "cursosSinDocente", void 0);

//# sourceMappingURL=seccion-response.dto.js.map