"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "getJwtSecret", {
    enumerable: true,
    get: function() {
        return getJwtSecret;
    }
});
function getJwtSecret(configService) {
    const secret = configService.get("JWT_SECRET");
    if (!secret || secret.trim().length === 0) {
        throw new Error("La variable de entorno JWT_SECRET es obligatoria y no está definida.");
    }
    return secret;
}

//# sourceMappingURL=jwt-secret.util.js.map