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
    get anchosListaCotejo () {
        return anchosListaCotejo;
    },
    get filasInformativas () {
        return filasInformativas;
    },
    get filasListaCotejo () {
        return filasListaCotejo;
    },
    get lineasDe () {
        return lineasDe;
    },
    get numeroSesion () {
        return numeroSesion;
    },
    get rangoFechas () {
        return rangoFechas;
    }
});
const _sesiondocumentoconstants = require("../constants/sesion-documento.constants");
const lineasDe = (texto)=>(texto ?? "").split("\n").map((l)=>l.trim()).filter(Boolean);
const numeroSesion = (n)=>n === null ? _sesiondocumentoconstants.DOCUMENTO_SESION.vacio : String(n).padStart(2, "0");
const rangoFechas = (d)=>d.fechaInicio === d.fechaFin ? (0, _sesiondocumentoconstants.fechaDocumento)(d.fechaInicio) : `${(0, _sesiondocumentoconstants.fechaDocumento)(d.fechaInicio)} - ${(0, _sesiondocumentoconstants.fechaDocumento)(d.fechaFin)}`;
function filasInformativas(d) {
    const F = _sesiondocumentoconstants.DOCUMENTO_SESION.datosInformativos.filas;
    const bimestre = [
        d.bimestre,
        d.unidad
    ].filter(Boolean).join(" / ").toUpperCase();
    return [
        [
            F.docente,
            d.docente,
            F.area,
            d.area
        ],
        [
            F.coordinador,
            d.coordinador ?? _sesiondocumentoconstants.DOCUMENTO_SESION.vacio,
            F.bimestre,
            bimestre || _sesiondocumentoconstants.DOCUMENTO_SESION.vacio
        ],
        [
            F.nivelGrado,
            d.nivelGrado,
            F.fecha,
            rangoFechas(d)
        ],
        [
            F.secciones,
            d.secciones.join(", "),
            F.duracion,
            `${d.duracionMin} minutos`
        ]
    ];
}
function filasListaCotejo(d, seccion) {
    const F = _sesiondocumentoconstants.DOCUMENTO_SESION.listaCotejo.filas;
    return [
        [
            F.institucion,
            d.institucion,
            F.area,
            d.area
        ],
        [
            F.docente,
            d.docente,
            F.nivelGrado,
            d.nivelGrado
        ],
        [
            F.fecha,
            rangoFechas(d),
            F.numero,
            numeroSesion(d.numero)
        ],
        [
            F.seccion,
            seccion,
            F.producto,
            d.producto ?? d.evidencia ?? _sesiondocumentoconstants.DOCUMENTO_SESION.vacio
        ]
    ];
}
function anchosListaCotejo(criterios) {
    const { anchoNumero, anchoNombre } = _sesiondocumentoconstants.DOCUMENTO_SESION.listaCotejo;
    const resto = (100 - anchoNumero - anchoNombre) / criterios;
    return [
        anchoNumero,
        anchoNombre,
        ...Array(criterios).fill(resto)
    ];
}

//# sourceMappingURL=sesion-documento.util.js.map