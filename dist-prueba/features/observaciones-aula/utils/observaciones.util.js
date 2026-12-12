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
    get aMinutos () {
        return aMinutos;
    },
    get contenidoInstrumentoCompleto () {
        return contenidoInstrumentoCompleto;
    },
    get diaSemanaIso () {
        return diaSemanaIso;
    },
    get diasEntre () {
        return diasEntre;
    },
    get duracionFueraDeRango () {
        return duracionFueraDeRango;
    },
    get evolucionDeNivel () {
        return evolucionDeNivel;
    },
    get intervalosSeCruzan () {
        return intervalosSeCruzan;
    },
    get minutosEntre () {
        return minutosEntre;
    },
    get nombreCompleto () {
        return nombreCompleto;
    },
    get normalizarContenido () {
        return normalizarContenido;
    },
    get notaEsValida () {
        return notaEsValida;
    },
    get sumarDias () {
        return sumarDias;
    }
});
const _constants = require("../constants");
function aMinutos(hora) {
    const [h, m] = hora.split(":").map(Number);
    return h * 60 + m;
}
function minutosEntre(inicio, fin) {
    return aMinutos(fin) - aMinutos(inicio);
}
function duracionFueraDeRango(minutos) {
    return minutos < _constants.DURACION_HABITUAL_MIN || minutos > _constants.DURACION_HABITUAL_MAX;
}
function intervalosSeCruzan(ai, af, bi, bf) {
    return aMinutos(ai) < aMinutos(bf) && aMinutos(bi) < aMinutos(af);
}
function diasEntre(desde, hasta) {
    const a = Date.parse(`${desde}T00:00:00Z`);
    const b = Date.parse(`${hasta}T00:00:00Z`);
    return Math.round((b - a) / 86_400_000);
}
function sumarDias(fecha, dias) {
    const t = Date.parse(`${fecha}T00:00:00Z`) + dias * 86_400_000;
    return new Date(t).toISOString().slice(0, 10);
}
function diaSemanaIso(fecha) {
    const d = new Date(`${fecha}T00:00:00Z`).getUTCDay();
    return d === 0 ? 7 : d;
}
function notaEsValida(texto) {
    const limpio = (texto ?? "").trim();
    if (!limpio) return false;
    return !/\bnivel(?:es)?\s+(i{1,3}|iv|[1-4])\b/i.test(limpio);
}
function contenidoInstrumentoCompleto(contenido) {
    const desempenos = contenido?.desempenos;
    if (!Array.isArray(desempenos) || desempenos.length !== _constants.CANTIDAD_DESEMPENOS) return false;
    const numeros = new Set(desempenos.map((d)=>d.numero));
    if (numeros.size !== _constants.CANTIDAD_DESEMPENOS) return false;
    for(let n = 1; n <= _constants.CANTIDAD_DESEMPENOS; n++)if (!numeros.has(n)) return false;
    return desempenos.every((d)=>typeof d.nombre === "string" && d.nombre.trim() !== "" && Array.isArray(d.aspectos) && Array.isArray(d.niveles) && _constants.NIVELES.every((nivel)=>{
            const fila = d.niveles.find((x)=>x.nivel === nivel);
            return Boolean(fila && typeof fila.descripcion === "string" && fila.descripcion.trim());
        }));
}
function normalizarContenido(contenido) {
    return {
        desempenos: contenido.desempenos.map((d)=>({
                numero: d.numero,
                nombre: d.nombre.trim(),
                aspectos: d.aspectos.map((a)=>a.trim()).filter(Boolean),
                niveles: _constants.NIVELES.map((nivel)=>{
                    const origen = d.niveles.find((x)=>x.nivel === nivel);
                    return {
                        nivel,
                        nombre: _constants.NIVEL_NOMBRE[nivel],
                        grupo: (0, _constants.nivelGrupo)(nivel),
                        descripcion: (origen?.descripcion ?? "").trim()
                    };
                })
            }))
    };
}
function evolucionDeNivel(anterior, actual) {
    if (actual > anterior) return "sube";
    if (actual < anterior) return "baja";
    return "igual";
}
function nombreCompleto(nombres, paterno, materno) {
    return [
        nombres,
        paterno,
        materno
    ].filter(Boolean).join(" ");
}

//# sourceMappingURL=observaciones.util.js.map