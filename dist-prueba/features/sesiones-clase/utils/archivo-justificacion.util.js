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
    get borrarArchivoJustificacion () {
        return borrarArchivoJustificacion;
    },
    get guardarArchivoJustificacion () {
        return guardarArchivoJustificacion;
    },
    get prepararArchivoJustificacion () {
        return prepararArchivoJustificacion;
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
/** Primeros bytes de cada formato permitido: no basta con la extensión ni el tipo que envía el navegador. */ const FORMATOS = [
    {
        extensiones: [
            ".pdf"
        ],
        firma: [
            0x25,
            0x50,
            0x44,
            0x46
        ]
    },
    {
        extensiones: [
            ".jpg",
            ".jpeg"
        ],
        firma: [
            0xff,
            0xd8,
            0xff
        ]
    },
    {
        extensiones: [
            ".png"
        ],
        firma: [
            0x89,
            0x50,
            0x4e,
            0x47
        ]
    },
    {
        extensiones: [
            ".doc"
        ],
        firma: [
            0xd0,
            0xcf,
            0x11,
            0xe0
        ]
    },
    {
        extensiones: [
            ".docx"
        ],
        firma: [
            0x50,
            0x4b,
            0x03,
            0x04
        ]
    }
];
function prepararArchivoJustificacion(archivo) {
    const extension = _nodepath.extname(archivo.originalname).toLowerCase();
    const formato = FORMATOS.find((f)=>f.extensiones.includes(extension));
    const coincide = formato?.firma.every((byte, i)=>archivo.buffer?.[i] === byte);
    if (!coincide || archivo.size >= _constants.JUSTIFICACION_ARCHIVO_MAX_BYTES) {
        throw new _common.BadRequestException(_constants.MENSAJES_SESION.JUSTIFICACION_ARCHIVO_INVALIDO);
    }
    const nombre = `${(0, _nodecrypto.randomUUID)()}${extension}`;
    return {
        url: `/uploads/${_constants.CARPETA_JUSTIFICACIONES}/${nombre}`,
        ruta: _nodepath.join(process.cwd(), "uploads", _constants.CARPETA_JUSTIFICACIONES, nombre),
        contenido: archivo.buffer
    };
}
async function guardarArchivoJustificacion(archivo) {
    try {
        await _nodefs.promises.mkdir(_nodepath.dirname(archivo.ruta), {
            recursive: true
        });
        await _nodefs.promises.writeFile(archivo.ruta, archivo.contenido);
    } catch  {
        throw new _common.InternalServerErrorException(_constants.MENSAJES_SESION.JUSTIFICACION_ARCHIVO_NO_GUARDADO);
    }
}
async function borrarArchivoJustificacion(archivo) {
    await _nodefs.promises.rm(archivo.ruta, {
        force: true
    });
}

//# sourceMappingURL=archivo-justificacion.util.js.map