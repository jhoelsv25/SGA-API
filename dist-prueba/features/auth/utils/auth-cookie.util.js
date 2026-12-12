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
    get clearAuthCookie () {
        return clearAuthCookie;
    },
    get setAuthCookie () {
        return setAuthCookie;
    }
});
const UN_DIA_MS = 24 * 60 * 60 * 1000;
function construirOpcionesCookie(maxAge, isProduction) {
    return {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? "none" : "lax",
        maxAge,
        path: "/"
    };
}
function setAuthCookie({ res, token, refreshToken, rememberMe = false, isProduction = process.env.NODE_ENV === "production" }) {
    if (!token) return;
    const accessMaxAge = (rememberMe ? 30 : 1) * UN_DIA_MS;
    res.cookie("access_token", token, construirOpcionesCookie(accessMaxAge, isProduction));
    const refreshMaxAge = (rememberMe ? 30 : 7) * UN_DIA_MS;
    res.cookie("refresh_token", refreshToken ?? token, construirOpcionesCookie(refreshMaxAge, isProduction));
}
function clearAuthCookie(res, isProduction = process.env.NODE_ENV === "production") {
    // Debe coincidir con las opciones de setAuthCookie o el navegador no borra las cookies
    const opciones = {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? "none" : "lax",
        path: "/"
    };
    res.clearCookie("access_token", opciones);
    res.clearCookie("refresh_token", opciones);
}

//# sourceMappingURL=auth-cookie.util.js.map