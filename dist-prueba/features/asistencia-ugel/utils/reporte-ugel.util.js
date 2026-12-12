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
    get aplicarTerceraTardanza () {
        return aplicarTerceraTardanza;
    },
    get evaluarDia () {
        return evaluarDia;
    },
    get horasYMinutos () {
        return horasYMinutos;
    },
    get totalizar () {
        return totalizar;
    }
});
const _marcacionreglasutil = require("../../marcaciones/utils/marcacion-reglas.util");
const _constants = require("../constants");
const dia = (codigo, extra = {})=>({
        codigo,
        minutosTardanza: 0,
        minutosPermisoSinGoce: 0,
        motivo: null,
        ...extra
    });
/** Minutos de tardanza de una entrada. Fuera de la ventana el reloj no los calculó: se calculan aquí. */ function minutosTarde(entrada, horario) {
    if (entrada.justificada) return 0;
    if (entrada.resultado === "tardanza") return entrada.minutosTardanza;
    if (entrada.resultado !== "fuera_de_turno") return 0;
    return Math.max(0, (0, _marcacionreglasutil.minutosDelDia)(entrada.hora) - (0, _marcacionreglasutil.minutosDelDia)(horario.horaEntrada) - horario.toleranciaMin);
}
const salioAntes = (salida, horario)=>!salida.justificada && (salida.resultado === "salida_anticipada" || salida.resultado === "fuera_de_turno" && (0, _marcacionreglasutil.minutosDelDia)(salida.hora) < (0, _marcacionreglasutil.minutosDelDia)(horario.horaSalida));
const esHoraDeSalida = (m, horario)=>(0, _marcacionreglasutil.minutosDelDia)(m.hora) >= (0, _marcacionreglasutil.minutosDelDia)(horario.horaSalida);
function evaluarDia(d) {
    if (!d.laborable) return dia("");
    const codigoNovedad = d.novedad ? _constants.TIPOS_NOVEDAD[d.novedad.tipo].codigo : null;
    if (codigoNovedad) {
        return dia(codigoNovedad, {
            minutosPermisoSinGoce: codigoNovedad === "P" ? d.novedad?.minutos ?? 0 : 0
        });
    }
    const omitida = d.novedad?.tipo === "omision_justificada" ? d.novedad.marcaOmitida : null;
    let { entrada, salida } = d;
    // Si olvidó el ingreso y marcó al irse, esa única marca quedó como entrada: es la salida.
    if (omitida === "ingreso" && entrada && !salida && esHoraDeSalida(entrada, d.horario)) {
        salida = entrada;
        entrada = null;
    }
    // Una omisión cubre una sola marca: sin ninguna, no se acredita el día.
    if (!entrada && !salida) return dia("I");
    if (d.incompletaEsInasistencia) {
        if (!entrada && omitida !== "ingreso") return dia("I", {
            motivo: "sin_ingreso"
        });
        if (omitida !== "salida") {
            if (!salida) return dia("I", {
                motivo: "sin_salida"
            });
            if (salioAntes(salida, d.horario)) return dia("I", {
                motivo: "salida_anticipada"
            });
        }
    }
    // Justificado el ingreso, la primera marca registrada no prueba a qué hora llegó.
    const tarde = entrada && omitida !== "ingreso" ? minutosTarde(entrada, d.horario) : 0;
    return tarde > 0 ? dia("T", {
        minutosTardanza: tarde
    }) : dia("A");
}
function aplicarTerceraTardanza(dias, numero) {
    if (numero <= 0) return dias;
    const totalGrupos = Math.floor(dias.filter((d)=>d.codigo === "T").length / numero);
    const enGrupos = totalGrupos * numero;
    let cuenta = 0;
    return dias.map((d)=>{
        if (d.codigo !== "T") return d;
        cuenta += 1;
        if (cuenta > enGrupos) return d;
        return cuenta % numero === 0 ? {
            ...d,
            codigo: "3T",
            minutosTardanza: 0
        } : {
            ...d,
            minutosTardanza: 0
        };
    });
}
function totalizar(dias) {
    const suma = (f)=>dias.reduce((a, d)=>a + f(d), 0);
    return {
        diasInasistencia: suma((d)=>d.codigo === "I" || d.codigo === "3T" ? 1 : 0),
        minutosTardanza: suma((d)=>d.minutosTardanza),
        minutosPermisoSinGoce: suma((d)=>d.minutosPermisoSinGoce),
        diasHuelga: suma((d)=>d.codigo === "H" ? 1 : 0)
    };
}
const horasYMinutos = (total)=>({
        horas: Math.floor(total / 60),
        minutos: total % 60
    });

//# sourceMappingURL=reporte-ugel.util.js.map