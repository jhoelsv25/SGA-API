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
    get armarPublicacion () {
        return armarPublicacion;
    },
    get resolverElegido () {
        return resolverElegido;
    }
});
const _common = require("@nestjs/common");
const _constants = require("../../constants");
const _utils = require("../../utils");
const _clasificar = require("./clasificar");
async function armarPublicacion(deps, calls, archivos, candidatos, porMatricula, otras, manualPorNombre) {
    const lista = [];
    const estadoEnLote = new Map();
    for (const archivo of archivos){
        let clasificado = (0, _utils.clasificarArchivo)(archivo.nombre, candidatos);
        if (clasificado.tipo === "sin_reconocer" && !manualPorNombre.has(archivo.nombre)) {
            clasificado = await (0, _clasificar.clasificarArchivoConOcr)(deps, archivo, candidatos, clasificado);
        }
        const elegido = calls.resolverElegido(clasificado, manualPorNombre, porMatricula, otras, archivo.nombre);
        if (!elegido) continue;
        const estadoPrevio = estadoEnLote.get(elegido.matriculaId) ?? elegido.estado;
        const esReemplazo = estadoPrevio !== "pendiente";
        const motivo = (manualPorNombre.get(archivo.nombre)?.motivo ?? "").trim();
        if (esReemplazo && !motivo) {
            throw new _common.BadRequestException(_constants.MENSAJES_LIBRETAS.REEMPLAZO_SIN_MOTIVO);
        }
        const fila = porMatricula.get(elegido.matriculaId);
        const estado = esReemplazo ? estadoPrevio : (0, _utils.estaATiempo)(fila?.fechaLimite ?? "1970-01-01") ? "a_tiempo" : "fuera_de_plazo";
        estadoEnLote.set(elegido.matriculaId, estado);
        lista.push({
            item: {
                ...elegido,
                estado
            },
            buffer: archivo.buffer,
            tamanoBytes: archivo.tamanoBytes,
            motivo: esReemplazo ? motivo : null,
            esReemplazo,
            estado
        });
    }
    return lista;
}
function resolverElegido(clasificado, manualPorNombre, porMatricula, otras, nombreArchivo) {
    if (clasificado.tipo === "asignada") return clasificado;
    if (clasificado.tipo !== "sin_reconocer") return null;
    const manual = manualPorNombre.get(nombreArchivo);
    if (!manual) return null;
    const estudiante = porMatricula.get(manual.matriculaId);
    if (!estudiante?.libretaId || !estudiante.estado) {
        const nombre = otras.find((item)=>item.matriculaId === manual.matriculaId)?.nombreCompleto;
        throw new _common.BadRequestException(nombre ? (0, _constants.mensajeOtraSeccion)(nombre) : _constants.MENSAJES_LIBRETAS.ASIGNACION_INVALIDA);
    }
    const esOcr = manual.origen === "ocr";
    return {
        nombreArchivo,
        matriculaId: estudiante.matriculaId,
        nombreCompleto: estudiante.nombreCompleto,
        libretaId: estudiante.libretaId,
        estado: estudiante.estado,
        asignacion: esOcr ? "automatica" : "manual",
        metodoReconocimiento: esOcr ? "ocr" : undefined,
        codigoLeido: esOcr ? estudiante.codigo : null,
        usuarioEstudianteId: estudiante.usuarioEstudianteId,
        usuarioApoderadoId: estudiante.usuarioApoderadoId
    };
}

//# sourceMappingURL=armar-publicacion.js.map