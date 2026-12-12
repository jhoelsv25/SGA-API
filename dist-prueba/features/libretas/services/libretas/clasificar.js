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
    get candidatos () {
        return candidatos;
    },
    get clasificar () {
        return clasificar;
    },
    get clasificarArchivoConOcr () {
        return clasificarArchivoConOcr;
    },
    get validarArchivos () {
        return validarArchivos;
    }
});
const _common = require("@nestjs/common");
const _constants = require("../../constants");
const _utils = require("../../utils");
const logger = new _common.Logger("LibretasClasificar");
async function clasificarArchivoConOcr(deps, archivo, candidatosLista, clasificacionPrevia) {
    const previa = clasificacionPrevia ?? (0, _utils.clasificarArchivo)(archivo.nombre, candidatosLista);
    if (previa.tipo !== "sin_reconocer") return previa;
    if (!deps.ocrService?.estaHabilitado()) return previa;
    try {
        const respuesta = await deps.ocrService.extraerDatos({
            archivo: {
                contenido: archivo.buffer,
                mimeType: "application/pdf"
            },
            instruccion: _constants.INSTRUCCION_OCR_LIBRETA
        });
        return (0, _utils.clasificarPorDatosOcr)(archivo.nombre, respuesta.datos, candidatosLista);
    } catch (error) {
        const detalle = error instanceof Error ? error.message : String(error);
        logger.warn(`Respaldo OCR omitido para libreta "${archivo.nombre}": ${detalle}`);
        return previa;
    }
}
async function clasificar(deps, calls, seccionId, periodoId, anioId, archivos) {
    const deSeccion = await deps.repository.listarDeSeccion(seccionId, periodoId);
    const otras = await deps.repository.listarCodigosOtrasSecciones(anioId, seccionId);
    const candidatosLista = calls.candidatos(deSeccion, otras);
    const resultados = archivos.map((archivo)=>(0, _utils.clasificarArchivo)(archivo.nombre, candidatosLista));
    if (!deps.ocrService?.estaHabilitado()) {
        return resultados;
    }
    const pendientesOcr = [];
    for(let i = 0; i < resultados.length; i++){
        if (resultados[i].tipo === "sin_reconocer") pendientesOcr.push(i);
    }
    for(let i = 0; i < pendientesOcr.length; i += _constants.CONCURRENCIA_OCR_LIBRETAS){
        const lote = pendientesOcr.slice(i, i + _constants.CONCURRENCIA_OCR_LIBRETAS);
        const resueltos = await Promise.all(lote.map((indice)=>clasificarArchivoConOcr(deps, archivos[indice], candidatosLista, resultados[indice])));
        lote.forEach((indice, posicion)=>{
            resultados[indice] = resueltos[posicion];
        });
    }
    return resultados;
}
function candidatos(deSeccion, otras) {
    return [
        ...deSeccion.map((item)=>({
                matriculaId: item.matriculaId,
                codigo: item.codigo,
                numeroDocumento: item.numeroDocumento ?? null,
                nombreCompleto: item.nombreCompleto,
                enSeccion: true,
                libretaId: item.libretaId,
                estado: item.estado,
                usuarioEstudianteId: item.usuarioEstudianteId,
                usuarioApoderadoId: item.usuarioApoderadoId
            })),
        ...otras.map((item)=>({
                matriculaId: item.matriculaId,
                codigo: item.codigo,
                numeroDocumento: item.numeroDocumento ?? null,
                nombreCompleto: item.nombreCompleto,
                enSeccion: false,
                libretaId: null,
                estado: null,
                usuarioEstudianteId: null,
                usuarioApoderadoId: null
            }))
    ];
}
function tieneFirmaPdf(buffer) {
    return buffer.byteLength >= 5 && buffer.subarray(0, 5).toString("ascii") === "%PDF-";
}
function validarArchivos(archivos) {
    if (archivos.length === 0) {
        throw new _common.BadRequestException(_constants.MENSAJES_LIBRETAS.SIN_ARCHIVOS);
    }
    if (archivos.length > _constants.MAX_ARCHIVOS_POR_CARGA) {
        throw new _common.BadRequestException(_constants.MENSAJES_LIBRETAS.DEMASIADOS_ARCHIVOS);
    }
    const invalido = archivos.some((archivo)=>archivo.mime !== "application/pdf" || !archivo.nombre.toLowerCase().endsWith(".pdf") || archivo.tamanoBytes > _constants.MAX_BYTES_PDF || archivo.tamanoBytes <= 0 || !tieneFirmaPdf(archivo.buffer));
    if (invalido) {
        throw new _common.BadRequestException(_constants.MENSAJES_LIBRETAS.ARCHIVO_INVALIDO);
    }
}

//# sourceMappingURL=clasificar.js.map