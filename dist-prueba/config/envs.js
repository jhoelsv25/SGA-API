"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "envConfig", {
    enumerable: true,
    get: function() {
        return envConfig;
    }
});
const envConfig = ()=>({
        port: parseInt(process.env.PORT ?? "3000", 10),
        frontendUrl: process.env.FRONTEND_URL ?? "http://localhost:3001",
        nodeEnv: process.env.NODE_ENV ?? "development",
        redisUrl: process.env.REDIS_URL ?? "redis://localhost:6379",
        databaseUrl: process.env.DATABASE_URL ?? "",
        jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? "1d"
    });

//# sourceMappingURL=envs.js.map