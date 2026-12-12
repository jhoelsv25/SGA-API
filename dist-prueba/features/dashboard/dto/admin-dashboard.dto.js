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
    get AdminActividadSemanalDto () {
        return AdminActividadSemanalDto;
    },
    get AdminDashboardDataDto () {
        return AdminDashboardDataDto;
    },
    get AdminEquipoRecienteDto () {
        return AdminEquipoRecienteDto;
    },
    get AdminKpisDto () {
        return AdminKpisDto;
    },
    get AdminServicioEstadoDto () {
        return AdminServicioEstadoDto;
    },
    get AuditoriaRecienteItemDto () {
        return AuditoriaRecienteItemDto;
    },
    get DistribucionUsuariosRolDto () {
        return DistribucionUsuariosRolDto;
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
let AdminKpisDto = class AdminKpisDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], AdminKpisDto.prototype, "totalUsuarios", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], AdminKpisDto.prototype, "usuariosActivos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], AdminKpisDto.prototype, "usuariosBloqueados", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], AdminKpisDto.prototype, "usuariosInactivos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], AdminKpisDto.prototype, "intentosFallidosHoy", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], AdminKpisDto.prototype, "sinAcceso30Dias", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], AdminKpisDto.prototype, "totalEquipos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], AdminKpisDto.prototype, "equiposActivos", void 0);
let DistribucionUsuariosRolDto = class DistribucionUsuariosRolDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], DistribucionUsuariosRolDto.prototype, "rol", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], DistribucionUsuariosRolDto.prototype, "cantidad", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], DistribucionUsuariosRolDto.prototype, "fill", void 0);
let AuditoriaRecienteItemDto = class AuditoriaRecienteItemDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], AuditoriaRecienteItemDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], AuditoriaRecienteItemDto.prototype, "accion", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], AuditoriaRecienteItemDto.prototype, "tabla", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], AuditoriaRecienteItemDto.prototype, "usuarioNombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], AuditoriaRecienteItemDto.prototype, "fecha", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    _ts_metadata("design:type", Object)
], AuditoriaRecienteItemDto.prototype, "ip", void 0);
let AdminActividadSemanalDto = class AdminActividadSemanalDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], AdminActividadSemanalDto.prototype, "dia", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], AdminActividadSemanalDto.prototype, "fecha", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], AdminActividadSemanalDto.prototype, "totalEventos", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], AdminActividadSemanalDto.prototype, "iniciosSesion", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Number)
], AdminActividadSemanalDto.prototype, "cambios", void 0);
let AdminEquipoRecienteDto = class AdminEquipoRecienteDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], AdminEquipoRecienteDto.prototype, "id", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], AdminEquipoRecienteDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], AdminEquipoRecienteDto.prototype, "tipo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)(),
    _ts_metadata("design:type", Object)
], AdminEquipoRecienteDto.prototype, "ultimoAcceso", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Boolean)
], AdminEquipoRecienteDto.prototype, "autorizado", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", Boolean)
], AdminEquipoRecienteDto.prototype, "activo", void 0);
let AdminServicioEstadoDto = class AdminServicioEstadoDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], AdminServicioEstadoDto.prototype, "nombre", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        enum: [
            "operacional",
            "degradado",
            "inactivo"
        ]
    }),
    _ts_metadata("design:type", String)
], AdminServicioEstadoDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)(),
    _ts_metadata("design:type", String)
], AdminServicioEstadoDto.prototype, "detalle", void 0);
let AdminDashboardDataDto = class AdminDashboardDataDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: AdminKpisDto
    }),
    _ts_metadata("design:type", typeof AdminKpisDto === "undefined" ? Object : AdminKpisDto)
], AdminDashboardDataDto.prototype, "kpis", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            DistribucionUsuariosRolDto
        ]
    }),
    _ts_metadata("design:type", Array)
], AdminDashboardDataDto.prototype, "distribucionRoles", void 0);
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            AuditoriaRecienteItemDto
        ]
    }),
    _ts_metadata("design:type", Array)
], AdminDashboardDataDto.prototype, "ultimasAuditorias", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: [
            AdminActividadSemanalDto
        ]
    }),
    _ts_metadata("design:type", Array)
], AdminDashboardDataDto.prototype, "actividadSemanal", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: [
            AdminEquipoRecienteDto
        ]
    }),
    _ts_metadata("design:type", Array)
], AdminDashboardDataDto.prototype, "equiposRecientes", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        type: [
            AdminServicioEstadoDto
        ]
    }),
    _ts_metadata("design:type", Array)
], AdminDashboardDataDto.prototype, "servicios", void 0);

//# sourceMappingURL=admin-dashboard.dto.js.map