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
    get CUENTA_SERVICIO_BIOMETRICO () {
        return CUENTA_SERVICIO_BIOMETRICO;
    },
    get asegurarCuentaServicioBiometrico () {
        return asegurarCuentaServicioBiometrico;
    }
});
const _bcryptjs = /*#__PURE__*/ _interop_require_wildcard(require("bcryptjs"));
const _crypto = require("crypto");
function _getRequireWildcardCache(nodeInterop) {
    if (typeof WeakMap !== "function") return null;
    var cacheBabelInterop = new WeakMap();
    var cacheNodeInterop = new WeakMap();
    return (_getRequireWildcardCache = function(nodeInterop) {
        return nodeInterop ? cacheNodeInterop : cacheBabelInterop;
    })(nodeInterop);
}
function _interop_require_wildcard(obj, nodeInterop) {
    if (!nodeInterop && obj && obj.__esModule) return obj;
    if (obj === null || typeof obj !== "object" && typeof obj !== "function") return {
        default: obj
    };
    var cache = _getRequireWildcardCache(nodeInterop);
    if (cache && cache.has(obj)) return cache.get(obj);
    var newObj = {
        __proto__: null
    };
    var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor;
    for(var key in obj){
        if (key !== "default" && Object.prototype.hasOwnProperty.call(obj, key)) {
            var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null;
            if (desc && (desc.get || desc.set)) Object.defineProperty(newObj, key, desc);
            else newObj[key] = obj[key];
        }
    }
    newObj.default = obj;
    if (cache) cache.set(obj, newObj);
    return newObj;
}
const CUENTA_SERVICIO_BIOMETRICO = "biometrico";
const ROL_SERVICIO_BIOMETRICO = "Servicio Biométrico";
const DOCUMENTO_SERVICIO_BIOMETRICO = "SERV-BIOMETRICO";
async function asegurarCuentaServicioBiometrico(pool) {
    await pool.query(`INSERT INTO roles (nombre, descripcion, es_sistema, activo)
     VALUES ($1, 'Cuenta de servicio del programa del reloj biométrico. Sin acceso a pantallas.', true, true)
     ON CONFLICT (nombre) DO UPDATE SET activo = true;`, [
        ROL_SERVICIO_BIOMETRICO
    ]);
    const rol = await pool.query(`SELECT id FROM roles WHERE nombre = $1`, [
        ROL_SERVICIO_BIOMETRICO
    ]);
    const rolId = rol.rows[0].id;
    const existente = await pool.query(`SELECT id FROM usuarios WHERE nombre_usuario = $1 AND eliminado_en IS NULL`, [
        CUENTA_SERVICIO_BIOMETRICO
    ]);
    if (existente.rows.length > 0) {
        await pool.query(`UPDATE usuarios SET estado = 'activo', rol_id = $2 WHERE id = $1`, [
            existente.rows[0].id,
            rolId
        ]);
        console.log("✔ Cuenta de servicio 'biometrico' ya existía: verificada.");
        return;
    }
    let persona = await pool.query(`SELECT id FROM personas
     WHERE tipo_documento = 'pasaporte' AND numero_documento = $1 AND eliminado_en IS NULL`, [
        DOCUMENTO_SERVICIO_BIOMETRICO
    ]);
    if (persona.rows.length === 0) {
        persona = await pool.query(`INSERT INTO personas (tipo_documento, numero_documento, nombres, apellido_paterno, sexo)
       VALUES ('pasaporte', $1, 'Servicio', 'Biométrico', 'M') RETURNING id;`, [
            DOCUMENTO_SERVICIO_BIOMETRICO
        ]);
    }
    const claveDescartada = await _bcryptjs.hash((0, _crypto.randomBytes)(32).toString("hex"), 10);
    await pool.query(`INSERT INTO usuarios (persona_id, rol_id, nombre_usuario, contrasena_hash, debe_cambiar_contrasena, estado, intentos_fallidos)
     VALUES ($1, $2, $3, $4, false, 'activo', 0)`, [
        persona.rows[0].id,
        rolId,
        CUENTA_SERVICIO_BIOMETRICO,
        claveDescartada
    ]);
    console.log("✔ Cuenta de servicio 'biometrico' creada (sin contraseña conocida, sin acceso a pantallas).");
}

//# sourceMappingURL=seed-cuenta-biometrico.js.map