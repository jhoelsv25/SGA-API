"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
const _path = require("path");
const _common = require("@nestjs/common");
const _config = require("@nestjs/config");
const _core = require("@nestjs/core");
const _compression = /*#__PURE__*/ _interop_require_default(require("compression"));
const _cookieparser = /*#__PURE__*/ _interop_require_default(require("cookie-parser"));
const _helmet = /*#__PURE__*/ _interop_require_default(require("helmet"));
const _nestwinston = require("nest-winston");
const _appmodule = require("./app.module");
const _common1 = require("./common");
const _config1 = require("./config");
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
// Garantizar que todo el runtime de Node.js opere en UTC
process.env.TZ = "UTC";
async function bootstrap() {
    const app = await _core.NestFactory.create(_appmodule.AppModule, {
        logger: _nestwinston.WinstonModule.createLogger((0, _config1.getWinstonLoggerConfig)())
    });
    const configService = app.get(_config.ConfigService);
    const esProduccion = configService.get("NODE_ENV") === "production";
    // Confiar en el proxy inverso (Nginx/Cloudflare/Render) para IP real en rate-limit y auditoría
    const trustProxyRaw = configService.get("TRUST_PROXY")?.trim();
    if (trustProxyRaw === "false" || trustProxyRaw === "0") {
        app.set("trust proxy", false);
    } else if (trustProxyRaw && /^\d+$/.test(trustProxyRaw)) {
        app.set("trust proxy", Number(trustProxyRaw));
    } else if (esProduccion) {
        app.set("trust proxy", 1);
    }
    // La foto de usuarios del reloj (hasta 5000) pesa más que el límite por defecto de 100 kb
    app.useBodyParser("json", {
        limit: "1mb"
    });
    // Compresión de respuestas HTTP (gzip)
    app.use((0, _compression.default)());
    // Seguridad HTTP Headers
    app.use((0, _helmet.default)());
    // Configuración modular de CORS (debe registrarse antes de CSRF y middlewares que puedan rechazar)
    app.enableCors((0, _config1.getCorsConfig)(configService));
    // Parser de cookies (para HttpOnly cookies de autenticación)
    app.use((0, _cookieparser.default)());
    // Proteger archivos privados en /uploads/ (solo /uploads/logos/ es público)
    app.use((0, _config1.crearMiddlewareUploads)(configService));
    // Servir archivos estáticos subidos (/uploads)
    app.useStaticAssets((0, _path.join)(process.cwd(), "uploads"), {
        prefix: "/uploads/"
    });
    // Protección CSRF (Double Submit Cookie) para peticiones con cookie de sesión
    const { doubleCsrfProtection } = (0, _config1.crearCsrfUtils)(configService);
    app.use(doubleCsrfProtection);
    // Prefijo global de API (/api)
    app.setGlobalPrefix("api");
    // Validación y transformación global de DTOs
    app.useGlobalPipes(new _common.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
        transformOptions: {
            enableImplicitConversion: true
        }
    }));
    // Filtro global para captura y estandarización de errores
    app.useGlobalFilters(new _common1.GlobalHttpExceptionFilter());
    // Interceptor global para trazabilidad y auditoría de peticiones HTTP
    app.useGlobalInterceptors(new _common1.LoggingInterceptor());
    // Documentación OpenAPI / Swagger: solo fuera de producción, salvo SWAGGER_ENABLED=true
    if (!esProduccion || configService.get("SWAGGER_ENABLED") === "true") {
        (0, _config1.setupSwagger)(app);
    }
    // Habilitar apagado limpio (OnModuleDestroy) para cerrar conexiones de PostgreSQL, Redis y BullMQ
    app.enableShutdownHooks();
    const port = configService.get("PORT", 3000);
    await app.listen(port);
}
void bootstrap();

//# sourceMappingURL=main.js.map