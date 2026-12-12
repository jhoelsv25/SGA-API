"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "NotificacionQueryDto", {
    enumerable: true,
    get: function() {
        return NotificacionQueryDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classtransformer = require("class-transformer");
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
let NotificacionQueryDto = class NotificacionQueryDto {
    constructor(){
        this.soloNoLeidas = false;
        this.limit = 20;
    }
};
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Cursor opaco en base64url para la siguiente página de notificaciones"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], NotificacionQueryDto.prototype, "cursor", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Filtrar solo notificaciones no leídas",
        default: false
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Type)(()=>Boolean),
    (0, _classvalidator.IsBoolean)(),
    _ts_metadata("design:type", Boolean)
], NotificacionQueryDto.prototype, "soloNoLeidas", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Estado de la notificación: all | no_leidas | leidas",
        example: "no_leidas"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], NotificacionQueryDto.prototype, "estado", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Tipo de notificación: all | informacion | alerta | recordatorio",
        example: "alerta"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], NotificacionQueryDto.prototype, "tipo", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Término de búsqueda en título o mensaje",
        example: "matrícula"
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classvalidator.IsString)(),
    _ts_metadata("design:type", String)
], NotificacionQueryDto.prototype, "search", void 0);
_ts_decorate([
    (0, _swagger.ApiPropertyOptional)({
        description: "Cantidad de notificaciones por página (máx. 50)",
        default: 20
    }),
    (0, _classvalidator.IsOptional)(),
    (0, _classtransformer.Type)(()=>Number),
    (0, _classvalidator.IsInt)(),
    (0, _classvalidator.Min)(1),
    (0, _classvalidator.Max)(50),
    _ts_metadata("design:type", Number)
], NotificacionQueryDto.prototype, "limit", void 0);

//# sourceMappingURL=notificacion-query.dto.js.map