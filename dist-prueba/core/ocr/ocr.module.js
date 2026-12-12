"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "OcrModule", {
    enumerable: true,
    get: function() {
        return OcrModule;
    }
});
const _common = require("@nestjs/common");
const _constants = require("./constants");
const _ocrservice = require("./ocr.service");
const _strategies = require("./strategies");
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
let OcrModule = class OcrModule {
};
OcrModule = _ts_decorate([
    (0, _common.Global)(),
    (0, _common.Module)({
        providers: [
            _strategies.EstrategiaOcrMistral,
            _strategies.EstrategiaOcrGlm,
            {
                provide: _constants.ESTRATEGIAS_OCR,
                inject: [
                    _strategies.EstrategiaOcrMistral,
                    _strategies.EstrategiaOcrGlm
                ],
                useFactory: (mistral, glm)=>[
                        mistral,
                        glm
                    ]
            },
            _ocrservice.OcrService
        ],
        exports: [
            _ocrservice.OcrService,
            _constants.ESTRATEGIAS_OCR
        ]
    })
], OcrModule);

//# sourceMappingURL=ocr.module.js.map