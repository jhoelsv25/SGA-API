"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "setupSwagger", {
    enumerable: true,
    get: function() {
        return setupSwagger;
    }
});
const _swagger = require("@nestjs/swagger");
function setupSwagger(app) {
    const config = new _swagger.DocumentBuilder().setTitle("SGA API").setDescription("Documentación interactiva de la API del Sistema SGA").setVersion("1.0.0").addBearerAuth({
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
        name: "JWT",
        description: "Ingresa el token JWT para autenticarte",
        in: "header"
    }, "bearer-token").addCookieAuth("access_token", {
        type: "apiKey",
        in: "cookie",
        name: "access_token",
        description: "Cookie HttpOnly de sesión"
    }).build();
    const document = _swagger.SwaggerModule.createDocument(app, config);
    _swagger.SwaggerModule.setup("api/docs", app, document, {
        swaggerOptions: {
            persistAuthorization: true,
            tagsSorter: "alpha",
            operationsSorter: "alpha"
        },
        customSiteTitle: "SGA API - Swagger Docs"
    });
}

//# sourceMappingURL=swagger.config.js.map