"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "getCorsConfig", {
    enumerable: true,
    get: function() {
        return getCorsConfig;
    }
});
const _aniolectivo = require("../common/anio-lectivo");
const getCorsConfig = (configService)=>{
    const frontendUrl = configService.get("FRONTEND_URL", "http://localhost:3001");
    const isProduction = configService.get("NODE_ENV") === "production";
    // Los orígenes locales solo se permiten fuera de producción
    const allowedOrigins = isProduction ? [
        frontendUrl
    ] : [
        frontendUrl,
        "http://localhost:3000",
        "http://localhost:3001"
    ];
    return {
        origin: allowedOrigins,
        credentials: true,
        methods: [
            "GET",
            "POST",
            "PUT",
            "PATCH",
            "DELETE",
            "OPTIONS"
        ],
        allowedHeaders: [
            "Content-Type",
            "Authorization",
            "Accept",
            "X-Requested-With",
            "x-csrf-token",
            _aniolectivo.HEADER_ANIO_ACADEMICO,
            // RF-004/RF-010: el kiosko firma sus pedidos con la llave de su navegador
            "x-kiosk-key",
            "x-kiosk-timestamp",
            "x-kiosk-nonce",
            "x-kiosk-signature"
        ],
        exposedHeaders: [
            "x-csrf-token"
        ]
    };
};

//# sourceMappingURL=cors.config.js.map