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
    get separarCriterios () {
        return separarCriterios;
    },
    get separarVinetas () {
        return separarVinetas;
    }
});
const _formatoutil = require("./formato.util");
function recortar(caracteres) {
    let desde = 0;
    let hasta = caracteres.length;
    while(desde < hasta && !caracteres[desde].t.trim())desde++;
    while(hasta > desde && !caracteres[hasta - 1].t.trim())hasta--;
    return caracteres.slice(desde, hasta);
}
function separar(texto) {
    return (0, _formatoutil.leer)(texto).flatMap((linea)=>{
        const partes = [
            []
        ];
        for (const c of (0, _formatoutil.aCaracteres)([
            linea
        ])){
            if (c.t === "•") partes.push([]);
            else partes[partes.length - 1].push(c);
        }
        return partes.map(recortar).filter((p)=>p.length > 0).map((p)=>(0, _formatoutil.escribir)((0, _formatoutil.deCaracteres)(p)));
    });
}
const separarVinetas = (items)=>items.flatMap(separar);
function separarCriterios(criterios, descripciones) {
    const pares = criterios.flatMap((criterio, i)=>separarVinetas([
            criterio
        ]).map((c, k)=>({
                c,
                d: k === 0 ? descripciones[i] ?? "" : ""
            })));
    return {
        criterios: pares.map((x)=>x.c),
        criteriosDescripcion: pares.map((x)=>x.d)
    };
}

//# sourceMappingURL=vinetas.util.js.map