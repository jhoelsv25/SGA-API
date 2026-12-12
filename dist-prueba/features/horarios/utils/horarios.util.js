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
    get calcularHorasPedagogicas () {
        return calcularHorasPedagogicas;
    },
    get construirAdvertenciaHorasPlan () {
        return construirAdvertenciaHorasPlan;
    },
    get construirMensajeCruceDocente () {
        return construirMensajeCruceDocente;
    },
    get convertirHoraAMinutos () {
        return convertirHoraAMinutos;
    },
    get minutosAHora () {
        return minutosAHora;
    },
    get normalizarHora () {
        return normalizarHora;
    },
    get obtenerNombreDiaSemana () {
        return obtenerNombreDiaSemana;
    }
});
const _common = require("@nestjs/common");
const _constants = require("../constants");
function convertirHoraAMinutos(hora) {
    if (!hora) return 0;
    const partes = hora.split(":");
    const horas = parseInt(partes[0], 10) || 0;
    const minutos = parseInt(partes[1], 10) || 0;
    return horas * 60 + minutos;
}
function minutosAHora(totalMinutos) {
    const horas = Math.floor(totalMinutos / 60);
    const minutos = totalMinutos % 60;
    return `${horas.toString().padStart(2, "0")}:${minutos.toString().padStart(2, "0")}`;
}
function normalizarHora(hora) {
    if (!hora) return "";
    const partes = hora.split(":");
    if (partes.length >= 2) {
        return `${partes[0].padStart(2, "0")}:${partes[1].padStart(2, "0")}`;
    }
    return hora;
}
function obtenerNombreDiaSemana(dia) {
    return _constants.DIAS_SEMANA_MAP[dia] ?? "lunes";
}
function construirMensajeCruceDocente(cruce, incluirNombreDocente = false) {
    const diaNombre = obtenerNombreDiaSemana(cruce.diaSemana);
    const inicio = normalizarHora(cruce.horaInicio);
    const fin = normalizarHora(cruce.horaFin);
    const prefijoDocente = incluirNombreDocente && cruce.docenteNombre ? `El docente ${cruce.docenteNombre}` : "El docente";
    return `${prefijoDocente} ya dicta en ${cruce.gradoNumero}.° ${cruce.seccionNombre} el ${diaNombre} de ${inicio} a ${fin}.`;
}
function construirAdvertenciaHorasPlan(cursoNombre, horasHorario, horasPlan) {
    return `${cursoNombre} tiene ${horasHorario} horas en el horario y ${horasPlan} en el plan de estudios.`;
}
function calcularHorasPedagogicas(horaInicio, horaFin, minutosHoraPedagogica) {
    if (!minutosHoraPedagogica || minutosHoraPedagogica <= 0) {
        throw new _common.InternalServerErrorException("Los minutos por hora pedagógica deben ser mayores a cero.");
    }
    const minutos = convertirHoraAMinutos(horaFin) - convertirHoraAMinutos(horaInicio);
    return Math.round(minutos / minutosHoraPedagogica);
}

//# sourceMappingURL=horarios.util.js.map