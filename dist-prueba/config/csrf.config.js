"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: Object.getOwnPropertyDescriptor(all, name).get
    });
}
_export(exports, {
    get crearCsrfUtils () {
        return crearCsrfUtils;
    },
    get debeOmitirCsrf () {
        return debeOmitirCsrf;
    }
});
const _csrfcsrf = require("csrf-csrf");
const RUTAS_KIOSKO_CSRF = [
    "/api/marcaciones/kiosko",
    "/api/sesiones-clase/kiosko",
    "/api/equipos/validar-kiosko",
    "/api/solicitudes-kiosko"
];
const RUTAS_BIOMETRICO_CSRF = [
    "/api/biometrico",
    "/api/marcaciones/biometrico"
];
function coincideConPrefijo(ruta, prefijos) {
    return prefijos.some((prefijo)=>ruta === prefijo || ruta.startsWith(`${prefijo}/`));
}
function debeOmitirCsrf(req) {
    const ruta = (req.originalUrl ?? req.url ?? "").split("?")[0];
    const esAuthPublica = ruta === "/api/auth/login" || ruta === "/api/auth/register" || ruta === "/api/auth/logout";
    if (esAuthPublica) return true;
    const cookies = req.cookies;
    const tieneCookieSesion = Boolean(cookies?.access_token || cookies?.refresh_token);
    const usaBearer = req.headers.authorization?.startsWith("Bearer ");
    const esKiosko = Boolean(req.headers["x-kiosk-signature"]) && coincideConPrefijo(ruta, RUTAS_KIOSKO_CSRF);
    const esBiometrico = Boolean(req.headers["x-biometric-token"] || req.headers["x-biometrico-key"]) && coincideConPrefijo(ruta, RUTAS_BIOMETRICO_CSRF);
    return !tieneCookieSesion || Boolean(usaBearer) || esKiosko || esBiometrico;
}
function crearCsrfUtils(configService) {
    const esProduccion = (configService?.get("NODE_ENV") ?? process.env.NODE_ENV) === "production";
    const secretoConfigurado = configService?.get("CSRF_SECRET")?.trim() || configService?.get("JWT_SECRET")?.trim() || process.env.CSRF_SECRET?.trim() || process.env.JWT_SECRET?.trim();
    if (esProduccion && !secretoConfigurado) {
        throw new Error("En producción debe configurar CSRF_SECRET o JWT_SECRET.");
    }
    const secreto = secretoConfigurado || "sga-csrf-dev-secret";
    return (0, _csrfcsrf.doubleCsrf)({
        getSecret: ()=>secreto,
        getSessionIdentifier: (req)=>{
            const cookies = req.cookies;
            return cookies?.access_token ?? cookies?.refresh_token ?? "anon";
        },
        cookieName: "sga_csrf_token",
        cookieOptions: {
            httpOnly: true,
            sameSite: esProduccion ? "none" : "lax",
            secure: esProduccion,
            path: "/"
        },
        getCsrfTokenFromRequest: (req)=>{
            const header = req.headers["x-csrf-token"];
            if (typeof header === "string") return header;
            if (Array.isArray(header) && typeof header[0] === "string") return header[0];
            return undefined;
        },
        skipCsrfProtection: debeOmitirCsrf
    });
}

//# sourceMappingURL=csrf.config.js.map