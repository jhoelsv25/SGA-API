"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "handlePersonaDatabaseError", {
    enumerable: true,
    get: function() {
        return handlePersonaDatabaseError;
    }
});
const _common = require("@nestjs/common");
const _constants = require("../constants");
function handlePersonaDatabaseError(error, logger) {
    if (error instanceof _common.HttpException) {
        throw error;
    }
    const err = error;
    const msg = err?.message || "";
    const code = err?.code || "";
    if (code === "23505" || msg.includes("ya está registrada") || msg.includes("ux_personas_documento")) {
        throw new _common.ConflictException(_constants.PERSONA_MESSAGES.DOCUMENTO_DUPLICADO);
    }
    if (msg.includes("El correo ya está registrado") || msg.includes("ux_personas_correo")) {
        throw new _common.ConflictException(_constants.PERSONA_MESSAGES.CORREO_DUPLICADO);
    }
    if (code === "P0002" || msg.includes("Persona no encontrada")) {
        throw new _common.NotFoundException(_constants.PERSONA_MESSAGES.NOT_FOUND);
    }
    if (logger) {
        logger.error(`Error de base de datos en personas: ${msg}`, err?.stack);
    }
    throw new _common.InternalServerErrorException("Ocurrió un error inesperado al procesar la persona.");
}

//# sourceMappingURL=persona-error.util.js.map