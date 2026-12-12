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
    get normalizarArchivosSubidos () {
        return normalizarArchivosSubidos;
    },
    get obtenerAdjuntosDePublicacion () {
        return obtenerAdjuntosDePublicacion;
    },
    get parsearAdjuntosConservados () {
        return parsearAdjuntosConservados;
    },
    get parsearEnlacesAdjuntos () {
        return parsearEnlacesAdjuntos;
    },
    get validarArchivoInteraccion () {
        return validarArchivoInteraccion;
    },
    get validarLimitesAdjuntosMuro () {
        return validarLimitesAdjuntosMuro;
    }
});
const _common = require("@nestjs/common");
const _constants = require("../constants");
const _interaccionreglasutil = require("./interaccion-reglas.util");
const _materialreglasutil = require("./material-reglas.util");
function normalizarArchivosSubidos(archivoOArchivos) {
    if (!archivoOArchivos) return [];
    return Array.isArray(archivoOArchivos) ? archivoOArchivos.filter(Boolean) : [
        archivoOArchivos
    ];
}
function obtenerAdjuntosDePublicacion(pub) {
    if (Array.isArray(pub.adjuntos) && pub.adjuntos.length > 0) {
        return pub.adjuntos;
    }
    if (pub.adjuntoUrl) {
        return [
            {
                tipo: /^https?:\/\//i.test(pub.adjuntoUrl) ? "enlace" : "archivo",
                url: pub.adjuntoUrl
            }
        ];
    }
    return [];
}
function parsearEnlacesAdjuntos(enlacesJson, enlaceUnico) {
    const lista = [];
    if (enlacesJson?.trim()) {
        let parseado;
        try {
            parseado = JSON.parse(enlacesJson);
        } catch  {
            throw new _common.BadRequestException("La lista de enlaces adjuntos no tiene un formato válido.");
        }
        if (!Array.isArray(parseado)) {
            throw new _common.BadRequestException("La lista de enlaces adjuntos debe ser un arreglo.");
        }
        for (const item of parseado){
            if (typeof item === "string" && item.trim()) {
                lista.push(item.trim());
            }
        }
    }
    if (enlaceUnico?.trim()) {
        lista.push(enlaceUnico.trim());
    }
    const unicos = Array.from(new Set(lista));
    for (const url of unicos){
        if (!(0, _materialreglasutil.esEnlaceValido)(url)) {
            throw new _common.BadRequestException(_constants.MENSAJES_AULA_VIRTUAL.ENLACE_INVALIDO);
        }
    }
    return unicos;
}
function parsearAdjuntosConservados(raw, existentes) {
    let parseado;
    try {
        parseado = JSON.parse(raw);
    } catch  {
        throw new _common.BadRequestException("Los adjuntos conservados no tienen un formato válido.");
    }
    if (!Array.isArray(parseado)) {
        throw new _common.BadRequestException("Los adjuntos conservados deben ser un arreglo.");
    }
    const mapaExistentes = new Map(existentes.map((a)=>[
            a.url,
            a
        ]));
    const resultado = [];
    const vistos = new Set();
    for (const item of parseado){
        if (item && typeof item === "object" && "url" in item) {
            const rawUrl = item.url;
            if (typeof rawUrl !== "string") continue;
            const url = rawUrl.trim();
            const existente = mapaExistentes.get(url);
            if (existente && !vistos.has(url)) {
                vistos.add(url);
                resultado.push(existente);
            }
        }
    }
    return resultado;
}
function validarLimitesAdjuntosMuro(cantidadArchivos, totalAdjuntos) {
    if (cantidadArchivos > _constants.MAX_ARCHIVOS_PUBLICACION_MURO) {
        throw new _common.BadRequestException(`Solo se pueden subir hasta ${_constants.MAX_ARCHIVOS_PUBLICACION_MURO} archivos por publicación.`);
    }
    if (totalAdjuntos > _constants.MAX_ADJUNTOS_PUBLICACION_MURO) {
        throw new _common.BadRequestException(`Una publicación admite como máximo ${_constants.MAX_ADJUNTOS_PUBLICACION_MURO} adjuntos entre archivos y enlaces.`);
    }
}
function validarArchivoInteraccion(archivo) {
    const validacionTamano = (0, _interaccionreglasutil.validarTamanoAdjunto)(archivo.size);
    if (!validacionTamano.valido) throw new _common.BadRequestException(validacionTamano.mensaje);
    const validacionFormato = (0, _interaccionreglasutil.validarFormatoAdjuntoInteraccion)(archivo.originalname);
    if (!validacionFormato.valido) throw new _common.BadRequestException(validacionFormato.mensaje);
}

//# sourceMappingURL=interaccion-adjuntos.util.js.map