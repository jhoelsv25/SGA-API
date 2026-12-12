"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
const _fs = /*#__PURE__*/ _interop_require_wildcard(require("fs"));
const _path = /*#__PURE__*/ _interop_require_wildcard(require("path"));
const _pg = require("pg");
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
// Cargar variables de entorno desde .env si existe
if (typeof process.loadEnvFile === "function") {
    try {
        process.loadEnvFile();
    } catch  {
    // Si no existe .env en local o ya están cargadas en el entorno
    }
}
const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
    console.error("❌ Error: DATABASE_URL no están definidos en las variables de entorno.");
    process.exit(1);
}
const PROCEDURES_DIR = _path.join(__dirname, "procedures");
/**
 * Busca recursivamente todos los archivos .sql en un directorio
 */ function findSqlFiles(dir) {
    if (!_fs.existsSync(dir)) {
        return [];
    }
    const entries = _fs.readdirSync(dir, {
        withFileTypes: true
    });
    const files = [];
    for (const entry of entries){
        const fullPath = _path.join(dir, entry.name);
        if (entry.isDirectory()) {
            files.push(...findSqlFiles(fullPath));
        } else if (entry.isFile() && entry.name.endsWith(".sql")) {
            files.push(fullPath);
        }
    }
    return files.sort();
}
async function applyProcedures() {
    console.log("🚀 Iniciando aplicación de funciones y procedimientos SQL...");
    const sqlFiles = findSqlFiles(PROCEDURES_DIR);
    if (sqlFiles.length === 0) {
        console.log("⚠️ No se encontraron archivos .sql en", PROCEDURES_DIR);
        return;
    }
    console.log(`📁 Encontrados ${sqlFiles.length} archivo(s) SQL para ejecutar.\n`);
    const pool = new _pg.Pool({
        connectionString,
        ssl: connectionString?.includes("supabase") || connectionString?.includes("sslmode=require") ? {
            rejectUnauthorized: false
        } : undefined
    });
    const client = await pool.connect();
    try {
        for (const filePath of sqlFiles){
            const relativePath = _path.relative(__dirname, filePath);
            const sqlContent = _fs.readFileSync(filePath, "utf-8");
            process.stdout.write(`⏳ Ejecutando ${relativePath}... `);
            await client.query(sqlContent);
            console.log("✅ OK");
        }
        console.log(`\n✨ Éxito: Se aplicaron todos los procedimientos SQL correctamente.`);
    } catch (error) {
        console.error("\n❌ Error al ejecutar procedimiento SQL:", error);
        process.exit(1);
    } finally{
        client.release();
        await pool.end();
    }
}
void applyProcedures();

//# sourceMappingURL=apply-procedures.js.map