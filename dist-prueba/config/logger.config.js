"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "getWinstonLoggerConfig", {
    enumerable: true,
    get: function() {
        return getWinstonLoggerConfig;
    }
});
const _nestwinston = require("nest-winston");
const _winston = /*#__PURE__*/ _interop_require_default(require("winston"));
const _winstondailyrotatefile = /*#__PURE__*/ _interop_require_default(require("winston-daily-rotate-file"));
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
const getWinstonLoggerConfig = ()=>{
    const isProduction = process.env.NODE_ENV === "production";
    const fileLogFormat = _winston.default.format.combine(_winston.default.format.timestamp({
        format: "YYYY-MM-DD HH:mm:ss"
    }), _winston.default.format.errors({
        stack: true
    }), _winston.default.format.json());
    return {
        transports: [
            new _winston.default.transports.Console({
                level: isProduction ? "info" : "debug",
                format: _winston.default.format.combine(_winston.default.format.timestamp(), _winston.default.format.ms(), _nestwinston.utilities.format.nestLike("SGA-API", {
                    colors: true,
                    prettyPrint: true
                }))
            }),
            // 2. Archivo rotativo de logs generales (info, warn, error)
            new _winstondailyrotatefile.default({
                dirname: "logs",
                filename: "application-%DATE%.log",
                datePattern: "YYYY-MM-DD",
                zippedArchive: true,
                maxSize: "10m",
                maxFiles: "5d",
                level: "info",
                format: fileLogFormat
            }),
            // 3. Archivo rotativo exclusivo para errores y excepciones críticas
            new _winstondailyrotatefile.default({
                dirname: "logs",
                filename: "error-%DATE%.log",
                datePattern: "YYYY-MM-DD",
                zippedArchive: true,
                maxSize: "10m",
                maxFiles: "7d",
                level: "error",
                format: fileLogFormat
            })
        ]
    };
};

//# sourceMappingURL=logger.config.js.map