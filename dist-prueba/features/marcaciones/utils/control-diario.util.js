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
    get estadoDelDia () {
        return estadoDelDia;
    },
    get fechasDelMes () {
        return fechasDelMes;
    }
});
function estadoDelDia(params) {
    const { esperado, tieneEntrada, tieneSalida, esHoy, aunEnPlazo = false } = params;
    if (tieneEntrada) {
        if (tieneSalida) return "completo";
        return esHoy ? "en_el_colegio" : "sin_salida";
    }
    if (tieneSalida) return "sin_entrada";
    if (!esperado) return "no_corresponde";
    return aunEnPlazo ? "por_llegar" : "sin_marca";
}
function fechasDelMes(mes, hoy) {
    const [anio, numero] = mes.split("-").map(Number);
    const dias = new Date(Date.UTC(anio, numero, 0)).getUTCDate();
    return Array.from({
        length: dias
    }, (_, i)=>`${mes}-${String(i + 1).padStart(2, "0")}`).filter((fecha)=>fecha <= hoy);
}

//# sourceMappingURL=control-diario.util.js.map