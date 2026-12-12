/**
 * Formato básico del texto de la sesión (negrita, cursiva y subrayado). Se guarda como texto con
 * las marcas `[b]`, `[i]` y `[u]`, que se cierran en la misma línea; la web usa las mismas reglas
 * en su editor (`utils/formato.ts`).
 */ "use strict";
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
    get PREFIJO_LISTA () {
        return PREFIJO_LISTA;
    },
    get aCaracteres () {
        return aCaracteres;
    },
    get deCaracteres () {
        return deCaracteres;
    },
    get elementoDeLista () {
        return elementoDeLista;
    },
    get escribir () {
        return escribir;
    },
    get leer () {
        return leer;
    },
    get textoPlano () {
        return textoPlano;
    },
    get tieneFormato () {
        return tieneFormato;
    }
});
const MARCAS = [
    "b",
    "i",
    "u"
];
const ETIQUETA = /\[(\/?)([biu])\]/g;
const PREFIJO_LISTA = /^(?:• |\d{1,3}\. )/;
const SIN_MARCAS = {
    b: false,
    i: false,
    u: false
};
function leerLinea(linea) {
    const etiquetas = [
        ...linea.matchAll(ETIQUETA)
    ];
    // Solo cuentan las que abren y cierran: un «[i]» suelto es texto
    const validas = new Set();
    const abiertas = [];
    etiquetas.forEach((x, n)=>{
        if (!x[1]) {
            abiertas.push(n);
            return;
        }
        for(let k = abiertas.length - 1; k >= 0; k--){
            if (etiquetas[abiertas[k]][2] === x[2]) {
                validas.add(abiertas[k]).add(n);
                abiertas.splice(k, 1);
                return;
            }
        }
    });
    const tramos = [];
    const activas = {
        b: 0,
        i: 0,
        u: 0
    };
    let desde = 0;
    const agregar = (hasta)=>{
        if (hasta > desde) {
            tramos.push({
                t: linea.slice(desde, hasta),
                b: activas.b > 0,
                i: activas.i > 0,
                u: activas.u > 0
            });
        }
    };
    etiquetas.forEach((x, n)=>{
        if (!validas.has(n)) return;
        agregar(x.index);
        activas[x[2]] += x[1] ? -1 : 1;
        desde = x.index + x[0].length;
    });
    agregar(linea.length);
    return tramos;
}
const leer = (texto)=>texto.replace(/\r/g, "").split("\n").map(leerLinea);
function unir(linea) {
    const salida = [];
    for (const tramo of linea){
        const previo = salida.at(-1);
        if (previo && MARCAS.every((m)=>previo[m] === tramo[m])) previo.t += tramo.t;
        else salida.push({
            ...tramo
        });
    }
    return salida;
}
function escribir(lineas) {
    return lineas.map((linea)=>unir(linea).map((x)=>x.t.trim() ? MARCAS.reduceRight((s, m)=>x[m] ? `[${m}]${s}[/${m}]` : s, x.t) : x.t).join("")).join("\n");
}
const planoDeLinea = (linea)=>linea.map((x)=>x.t).join("");
const textoPlano = (texto)=>leer(texto).map(planoDeLinea).join("\n");
const aCaracteres = (lineas)=>lineas.flatMap((linea, n)=>[
            ...n > 0 ? [
                {
                    t: "\n",
                    ...SIN_MARCAS
                }
            ] : [],
            ...linea.flatMap((x)=>x.t.split("").map((t)=>({
                        ...x,
                        t
                    })))
        ]);
function deCaracteres(caracteres) {
    const lineas = [
        []
    ];
    for (const c of caracteres){
        if (c.t === "\n") lineas.push([]);
        else lineas[lineas.length - 1].push(c);
    }
    return lineas.map(unir);
}
const tieneFormato = (texto)=>leer(texto).some((l)=>l.some((x)=>x.b || x.i || x.u));
const NUMERADO = /^\d{1,3}\. /;
function elementoDeLista(texto) {
    const plano = textoPlano(texto);
    if (plano.startsWith("• ")) {
        return {
            texto: escribir(deCaracteres(aCaracteres(leer(texto)).slice(2))),
            vineta: true
        };
    }
    return {
        texto,
        vineta: !NUMERADO.test(plano)
    };
}

//# sourceMappingURL=formato.util.js.map