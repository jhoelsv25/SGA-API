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
    get calcularMinutosEntre () {
        return calcularMinutosEntre;
    },
    get formatearFechaDdMmYyyy () {
        return formatearFechaDdMmYyyy;
    },
    get mapearAAusenciaResponseDto () {
        return mapearAAusenciaResponseDto;
    },
    get tramoFueraDeFirmas () {
        return tramoFueraDeFirmas;
    }
});
const _constants = require("../constants");
function calcularMinutosEntre(horaDesde, horaHasta) {
    const [horaD, minD] = horaDesde.split(":").map(Number);
    const [horaH, minH] = horaHasta.split(":").map(Number);
    return horaH * 60 + minH - (horaD * 60 + minD);
}
function tramoFueraDeFirmas(sesion, horaDesde, horaHasta) {
    const hhmm = (hora)=>hora.slice(0, 5);
    const ingreso = sesion.horaInicioReal ? hhmm(sesion.horaInicioReal) : null;
    const salida = sesion.horaFinReal ? hhmm(sesion.horaFinReal) : null;
    const antesDelIngreso = ingreso !== null && hhmm(horaDesde) < ingreso;
    const despuesDeSalida = salida !== null && hhmm(horaHasta) > salida;
    if (!antesDelIngreso && !despuesDeSalida) return null;
    const inicio = hhmm(sesion.horaInicio);
    const fin = hhmm(sesion.horaFin);
    return {
        desde: ingreso && ingreso > inicio ? ingreso : inicio,
        hasta: salida && salida < fin ? salida : fin
    };
}
function formatearFechaDdMmYyyy(fecha) {
    const d = typeof fecha === "string" ? new Date(fecha) : fecha;
    const dia = String(d.getUTCDate()).padStart(2, "0");
    const mes = String(d.getUTCMonth() + 1).padStart(2, "0");
    const anio = String(d.getUTCFullYear());
    return `${dia}/${mes}/${anio}`;
}
function mapearAAusenciaResponseDto(ausencia, plazoDescargoDias = _constants.VALORES_DEFECTO_AUSENCIA.PLAZO_DESCARGO_DIAS, plazoCorreccionHoras = _constants.VALORES_DEFECTO_AUSENCIA.PLAZO_CORRECCION_HORAS) {
    const registradoEnFecha = new Date(ausencia.registradoEn);
    const tiempoRegistrado = registradoEnFecha.getTime();
    const fechaLimiteDescargoDate = new Date(tiempoRegistrado + plazoDescargoDias * 24 * 60 * 60 * 1000);
    const fechaLimiteDescargo = fechaLimiteDescargoDate.toISOString();
    const fechaLimiteDescargoFormateada = formatearFechaDdMmYyyy(fechaLimiteDescargoDate);
    const ahora = Date.now();
    const horasTranscurridas = (ahora - tiempoRegistrado) / (1000 * 60 * 60);
    const puedeDescargar = !ausencia.anulada && ausencia.vigente && ausencia.descargo === null && ahora <= fechaLimiteDescargoDate.getTime();
    const puedeCorregir = !ausencia.anulada && ausencia.vigente && ausencia.descargo === null && horasTranscurridas <= plazoCorreccionHoras;
    const puedeAnular = !ausencia.anulada && ausencia.vigente;
    return {
        id: ausencia.id,
        ausenciaRaizId: ausencia.ausenciaRaizId ?? ausencia.id,
        sesionClaseId: ausencia.sesionClaseId,
        sesion: {
            id: ausencia.sesion.id,
            fecha: ausencia.sesion.fecha,
            horaInicio: ausencia.sesion.horaInicio,
            horaFin: ausencia.sesion.horaFin,
            cursoNombre: ausencia.sesion.cursoNombre,
            seccionNombre: ausencia.sesion.seccionNombre,
            docenteId: ausencia.sesion.docenteId,
            docenteNombre: ausencia.sesion.docenteNombre
        },
        horaDesde: ausencia.horaDesde,
        horaHasta: ausencia.horaHasta,
        minutos: ausencia.minutos,
        motivo: ausencia.motivo,
        observacion: ausencia.observacion,
        version: ausencia.version,
        motivoCambio: ausencia.motivoCambio ?? null,
        vigente: ausencia.vigente,
        anulada: ausencia.anulada,
        anuladaEn: ausencia.anuladaEn,
        motivoAnulacion: ausencia.motivoAnulacion,
        descargo: ausencia.descargo,
        descargoEn: ausencia.descargoEn,
        fechaLimiteDescargo,
        fechaLimiteDescargoFormateada,
        puedeDescargar,
        puedeCorregir,
        puedeAnular,
        fotos: (ausencia.fotos ?? []).map((f)=>({
                id: f.id,
                archivoUrl: f.archivoUrl,
                tomadaEn: f.tomadaEn,
                orden: f.orden
            })),
        registradoPor: {
            id: ausencia.registradoPorId,
            nombreCompleto: ausencia.registradoPorNombre
        },
        registradoEn: ausencia.registradoEn
    };
}

//# sourceMappingURL=ausencias.util.js.map