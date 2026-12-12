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
    get guardarFotosEnDisco () {
        return guardarFotosEnDisco;
    },
    get obtenerExtensionPorMime () {
        return obtenerExtensionPorMime;
    },
    get parsearMetadatosFotos () {
        return parsearMetadatosFotos;
    },
    get prepararEvidenciasParaGuardar () {
        return prepararEvidenciasParaGuardar;
    },
    get validarEvidenciasFotograficas () {
        return validarEvidenciasFotograficas;
    }
});
const _nodecrypto = require("node:crypto");
const _nodefs = /*#__PURE__*/ _interop_require_wildcard(require("node:fs"));
const _nodepath = /*#__PURE__*/ _interop_require_wildcard(require("node:path"));
const _common = require("@nestjs/common");
const _constants = require("../constants");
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
function obtenerExtensionPorMime(mimetype) {
    if (mimetype === "image/jpeg") {
        return ".jpg";
    }
    return ".png";
}
function validarEvidenciasFotograficas(fotos) {
    const listaFotos = fotos ?? [];
    for (const foto of listaFotos){
        const esMimeValido = _constants.FOTO_MIME_TYPES.includes(foto.mimetype);
        const esTamanoValido = foto.size <= _constants.FOTO_TAMANO_MAXIMO_BYTES;
        if (!esMimeValido || !esTamanoValido) {
            throw new _common.BadRequestException(_constants.MENSAJES_AUSENCIA.FOTO_INVALIDA);
        }
    }
}
function parsearMetadatosFotos(metadatosJson) {
    if (!metadatosJson) {
        return [];
    }
    try {
        const parsed = JSON.parse(metadatosJson);
        if (!Array.isArray(parsed)) {
            throw new _common.BadRequestException(_constants.MENSAJES_AUSENCIA.METADATOS_FOTOS_INVALIDOS);
        }
        return parsed;
    } catch (error) {
        if (error instanceof _common.BadRequestException) {
            throw error;
        }
        throw new _common.BadRequestException(_constants.MENSAJES_AUSENCIA.METADATOS_FOTOS_INVALIDOS);
    }
}
function prepararEvidenciasParaGuardar(fotos, metadatosJson) {
    validarEvidenciasFotograficas(fotos);
    const metadatosFotos = parsearMetadatosFotos(metadatosJson);
    const listaFotos = fotos ?? [];
    const evidencias = [];
    const nombresArchivos = [];
    for(let i = 0; i < listaFotos.length; i++){
        const foto = listaFotos[i];
        const idFoto = (0, _nodecrypto.randomUUID)();
        const extension = obtenerExtensionPorMime(foto.mimetype);
        const nombreArchivo = `${idFoto}${extension}`;
        nombresArchivos.push(nombreArchivo);
        const tomadaEn = metadatosFotos[i]?.tomadaEn ?? null;
        evidencias.push({
            archivoUrl: `/uploads/ausencias/${nombreArchivo}`,
            tomadaEn,
            orden: i + 1
        });
    }
    return {
        evidencias,
        nombresArchivos,
        listaFotos
    };
}
async function guardarFotosEnDisco(listaFotos, nombresArchivos) {
    if (listaFotos.length === 0) {
        return;
    }
    const carpeta = _nodepath.join(process.cwd(), "uploads", "ausencias");
    const archivosEscritos = [];
    try {
        let carpetaCreada = false;
        for(let i = 0; i < listaFotos.length; i++){
            const foto = listaFotos[i];
            if (foto.buffer && foto.buffer.length > 0) {
                if (!carpetaCreada) {
                    await _nodefs.promises.mkdir(carpeta, {
                        recursive: true
                    });
                    carpetaCreada = true;
                }
                const rutaCompleta = _nodepath.join(carpeta, nombresArchivos[i]);
                await _nodefs.promises.writeFile(rutaCompleta, foto.buffer);
                archivosEscritos.push(rutaCompleta);
            }
        }
    } catch  {
        await Promise.all(archivosEscritos.map(async (ruta)=>{
            try {
                await _nodefs.promises.unlink(ruta);
            } catch  {
            // Silenciar error al eliminar archivo durante cleanup
            }
        }));
        throw new _common.InternalServerErrorException("No se pudieron guardar las evidencias fotográficas en disco.");
    }
}

//# sourceMappingURL=evidencias-ausencia.util.js.map