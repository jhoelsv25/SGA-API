"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "GlobalHttpExceptionFilter", {
    enumerable: true,
    get: function() {
        return GlobalHttpExceptionFilter;
    }
});
const _common = require("@nestjs/common");
const _utils = require("../utils");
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
function extraerDetalleCausa(causa) {
    if (!causa || typeof causa !== "object") return null;
    const registro = causa;
    const partes = [];
    if (typeof registro.code === "string" && registro.code.length > 0) {
        partes.push(`[${registro.code}]`);
    }
    if (typeof registro.message === "string" && registro.message.length > 0) {
        partes.push(registro.message);
    }
    if (typeof registro.detail === "string" && registro.detail.length > 0) {
        partes.push(`Detalle: ${registro.detail}`);
    }
    if (typeof registro.hint === "string" && registro.hint.length > 0) {
        partes.push(`Sugerencia: ${registro.hint}`);
    }
    return partes.length > 0 ? partes.join(" ") : null;
}
let GlobalHttpExceptionFilter = class GlobalHttpExceptionFilter {
    catch(exception, host) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        const request = ctx.getRequest();
        const isProduction = process.env.NODE_ENV === "production";
        const timestamp = (0, _utils.getNowUtc)().toISOString();
        let statusCode = _common.HttpStatus.INTERNAL_SERVER_ERROR;
        let errorName = "Internal Server Error";
        let message = "Ocurrió un error inesperado en el servidor.";
        let validationErrors = undefined;
        if (exception instanceof _common.HttpException) {
            statusCode = exception.getStatus();
            const exceptionResponse = exception.getResponse();
            if (typeof exceptionResponse === "string") {
                message = exceptionResponse;
                errorName = exception.name;
            } else if (typeof exceptionResponse === "object" && exceptionResponse !== null) {
                const payload = exceptionResponse;
                errorName = payload.error || exception.name;
                if (Array.isArray(payload.message)) {
                    // Errores de validación de DTOs (ValidationPipe / class-validator)
                    validationErrors = payload.message;
                    message = `Error de validación: ${payload.message.join(", ")}`;
                } else if (typeof payload.message === "string") {
                    message = payload.message;
                }
            }
        } else if (exception instanceof Error) {
            const errorConCodigo = exception;
            if (errorConCodigo.code === "EBADCSRFTOKEN" || errorConCodigo.status === 403) {
                statusCode = _common.HttpStatus.FORBIDDEN;
                errorName = "Forbidden";
                message = "Token CSRF inválido o vencido.";
            } else {
                // Excepciones no controladas de JavaScript / base de datos / runtime
                const detalleCausa = extraerDetalleCausa(errorConCodigo.cause);
                const mensajeCompleto = detalleCausa ? `${exception.message} | Causa: ${detalleCausa}` : exception.message;
                errorName = exception.name;
                const esErrorSql = exception.message.includes("Failed query:") || Boolean(detalleCausa);
                message = isProduction || esErrorSql ? "Error interno del servidor. Si el problema persiste, contacte a soporte." : exception.message;
                this.logger.error(`Error no controlado [${request.method} ${request.url}]: ${mensajeCompleto}`, exception.stack);
            }
        }
        // Registra errores de validación en logs para diagnóstico rápido
        if (statusCode === 400 && validationErrors && validationErrors.length > 0) {
            this.logger.warn(`[400] ${request.method} ${request.url} - Validación: ${validationErrors.join("; ")}`);
        } else if (statusCode >= 500) {
            this.logger.error(`[${statusCode}] ${request.method} ${request.url} - ${message}`);
        }
        response.status(statusCode).json({
            success: false,
            statusCode,
            error: errorName,
            message,
            ...validationErrors ? {
                errors: validationErrors
            } : {},
            path: request.originalUrl || request.url,
            method: request.method,
            timestamp
        });
    }
    constructor(){
        this.logger = new _common.Logger(GlobalHttpExceptionFilter.name);
    }
};
GlobalHttpExceptionFilter = _ts_decorate([
    (0, _common.Catch)()
], GlobalHttpExceptionFilter);

//# sourceMappingURL=http-exception.filter.js.map