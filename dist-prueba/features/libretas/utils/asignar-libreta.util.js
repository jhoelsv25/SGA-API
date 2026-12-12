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
    get clasificarArchivo () {
        return clasificarArchivo;
    },
    get clasificarPorDatosOcr () {
        return clasificarPorDatosOcr;
    },
    get estaATiempo () {
        return estaATiempo;
    },
    get fechaEnLima () {
        return fechaEnLima;
    },
    get formatearFechaLimite () {
        return formatearFechaLimite;
    },
    get resumirClasificacion () {
        return resumirClasificacion;
    },
    get tokensDeNombre () {
        return tokensDeNombre;
    }
});
const _constants = require("../constants");
function formatearFechaLimite(iso) {
    const [anio, mes, dia] = iso.slice(0, 10).split("-");
    return `${dia}/${mes}/${anio}`;
}
function fechaEnLima(ahora = new Date()) {
    return new Intl.DateTimeFormat("en-CA", {
        timeZone: "America/Lima",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).format(ahora);
}
function estaATiempo(fechaLimite, ahora = new Date()) {
    return fechaEnLima(ahora) <= fechaLimite.slice(0, 10);
}
function tokensDeNombre(nombre) {
    return nombre.replace(/\.pdf$/i, "").split(/[^0-9A-Za-z]+/).filter((token)=>token.length >= 3);
}
function clasificarArchivo(nombreArchivo, candidatos) {
    const tokens = new Set(tokensDeNombre(nombreArchivo).map((token)=>token.toLowerCase()));
    const coincidencias = candidatos.filter((candidato)=>tokens.has(candidato.codigo.toLowerCase()));
    if (coincidencias.length !== 1) {
        return {
            tipo: "sin_reconocer",
            nombreArchivo,
            mensaje: _constants.MENSAJES_LIBRETAS.CODIGO_NO_RECONOCIDO
        };
    }
    const match = coincidencias[0];
    return construirClasificacionDesdeCandidato(nombreArchivo, match, match.codigo, "nombre");
}
function construirClasificacionDesdeCandidato(nombreArchivo, match, codigoLeido, metodoReconocimiento) {
    if (!match.enSeccion || !match.libretaId || !match.estado) {
        return {
            tipo: "otra_seccion",
            nombreArchivo,
            nombreEstudiante: match.nombreCompleto,
            mensaje: (0, _constants.mensajeOtraSeccion)(match.nombreCompleto)
        };
    }
    return {
        tipo: "asignada",
        nombreArchivo,
        matriculaId: match.matriculaId,
        nombreCompleto: match.nombreCompleto,
        libretaId: match.libretaId,
        estado: match.estado,
        asignacion: "automatica",
        metodoReconocimiento,
        codigoLeido,
        usuarioEstudianteId: match.usuarioEstudianteId,
        usuarioApoderadoId: match.usuarioApoderadoId
    };
}
function normalizarClave(valor) {
    return valor.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
}
function palabrasNombre(valor) {
    return normalizarClave(valor).split(/[^a-z0-9]+/).filter((palabra)=>palabra.length >= 2).sort();
}
function coincidenNombres(a, b) {
    const palabrasA = palabrasNombre(a);
    const palabrasB = palabrasNombre(b);
    if (palabrasA.length < 2 || palabrasA.length !== palabrasB.length) return false;
    return palabrasA.every((palabra, indice)=>palabra === palabrasB[indice]);
}
function clasificarPorDatosOcr(nombreArchivo, datos, candidatos) {
    const sinReconocer = {
        tipo: "sin_reconocer",
        nombreArchivo,
        mensaje: _constants.MENSAJES_LIBRETAS.CODIGO_NO_RECONOCIDO
    };
    if (!datos) return sinReconocer;
    const codigo = datos.codigoEstudiante?.trim();
    if (codigo && codigo.length >= 3) {
        const clave = codigo.toLowerCase();
        const porCodigo = candidatos.filter((c)=>c.codigo.toLowerCase() === clave);
        if (porCodigo.length === 1) {
            return construirClasificacionDesdeCandidato(nombreArchivo, porCodigo[0], porCodigo[0].codigo, "ocr");
        }
    }
    const dni = datos.dni?.replace(/\D/g, "");
    if (dni && dni.length >= 6) {
        const porDni = candidatos.filter((c)=>c.numeroDocumento && c.numeroDocumento.replace(/\D/g, "") === dni || c.codigo.replace(/\D/g, "") === dni);
        if (porDni.length === 1) {
            return construirClasificacionDesdeCandidato(nombreArchivo, porDni[0], dni, "ocr");
        }
    }
    const nombre = datos.nombreCompleto?.trim();
    if (nombre) {
        const porNombre = candidatos.filter((c)=>coincidenNombres(c.nombreCompleto, nombre));
        if (porNombre.length === 1) {
            return construirClasificacionDesdeCandidato(nombreArchivo, porNombre[0], porNombre[0].codigo, "ocr");
        }
    }
    return sinReconocer;
}
function resumirClasificacion(items) {
    const asignadas = [];
    const sinReconocer = [];
    const otraSeccion = [];
    for (const item of items){
        if (item.tipo === "asignada") asignadas.push(item);
        else if (item.tipo === "sin_reconocer") sinReconocer.push(item);
        else otraSeccion.push(item);
    }
    return {
        asignadas,
        sinReconocer,
        otraSeccion
    };
}

//# sourceMappingURL=asignar-libreta.util.js.map