"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "GuardarBimestresDto", {
    enumerable: true,
    get: function() {
        return GuardarBimestresDto;
    }
});
const _swagger = require("@nestjs/swagger");
const _classtransformer = require("class-transformer");
const _classvalidator = require("class-validator");
const _createanioacademicodto = require("./create-anio-academico.dto");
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
let GuardarBimestresDto = class GuardarBimestresDto {
};
_ts_decorate([
    (0, _swagger.ApiProperty)({
        type: [
            _createanioacademicodto.BimestreFechaDto
        ]
    }),
    (0, _classvalidator.IsArray)(),
    (0, _classvalidator.ArrayMinSize)(4),
    (0, _classvalidator.ArrayMaxSize)(4),
    (0, _classvalidator.ValidateNested)({
        each: true
    }),
    (0, _classtransformer.Type)(()=>_createanioacademicodto.BimestreFechaDto),
    _ts_metadata("design:type", Array)
], GuardarBimestresDto.prototype, "bimestres", void 0);

//# sourceMappingURL=guardar-bimestres.dto.js.map