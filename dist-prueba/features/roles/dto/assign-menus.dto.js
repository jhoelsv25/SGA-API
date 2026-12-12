"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AssignMenusDto", {
    enumerable: true,
    get: function() {
        return AssignMenusDto;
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
let AssignMenusDto = class AssignMenusDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        description: "IDs de las opciones de menú del rol (reemplaza la lista actual)",
        type: [
            String
        ],
        example: [
            "a1b2c3d4-e5f6-7a8b-9c0d-1e2f3a4b5c6d"
        ]
    }),
    (0, _classvalidator.IsArray)({
        message: "Los menús deben ser una lista"
    }),
    (0, _classvalidator.IsUUID)("all", {
        each: true,
        message: "Cada menú debe ser un UUID válido"
    }),
    _ts_metadata("design:type", Array)
], AssignMenusDto.prototype, "menuIds", void 0);

//# sourceMappingURL=assign-menus.dto.js.map