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
    get ahoraEnColegio () {
        return ahoraEnColegio;
    },
    get decidirMarca () {
        return decidirMarca;
    },
    get diaIsoDeFecha () {
        return diaIsoDeFecha;
    },
    get equipoPermite () {
        return equipoPermite;
    },
    get esDiaLaborable () {
        return esDiaLaborable;
    },
    get esHoraValida () {
        return esHoraValida;
    },
    get esViolacionUnica () {
        return esViolacionUnica;
    },
    get evaluarEntrada () {
        return evaluarEntrada;
    },
    get evaluarMarcacion () {
        return evaluarMarcacion;
    },
    get evaluarSalida () {
        return evaluarSalida;
    },
    get fechaEnColegio () {
        return fechaEnColegio;
    },
    get horaCorta () {
        return horaCorta;
    },
    get horaDeFechaHora () {
        return horaDeFechaHora;
    },
    get lecturaRepetidaEnKiosko () {
        return lecturaRepetidaEnKiosko;
    },
    get minutosDelDia () {
        return minutosDelDia;
    },
    get minutosEntre () {
        return minutosEntre;
    },
    get personaDeTipo () {
        return personaDeTipo;
    },
    get siguienteTipo () {
        return siguienteTipo;
    }
});
const _dayjs = /*#__PURE__*/ _interop_require_default(require("dayjs"));
const _timezone = /*#__PURE__*/ _interop_require_default(require("dayjs/plugin/timezone"));
const _utc = /*#__PURE__*/ _interop_require_default(require("dayjs/plugin/utc"));
const _constants = require("../../calendario/constants");
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
_dayjs.default.extend(_utc.default);
_dayjs.default.extend(_timezone.default);
function minutosDelDia(hora) {
    const [h, m] = hora.trim().split(":").map(Number);
    return h * 60 + m;
}
function esHoraValida(hora) {
    return /^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d)?$/.test(hora.trim());
}
function diaIsoDeFecha(fecha) {
    const dia = _dayjs.default.utc(fecha).day();
    return dia === 0 ? 7 : dia;
}
function esDiaLaborable(fecha, diasLaborables) {
    const dias = diasLaborables.split(",").map((d)=>Number(d.trim()));
    return dias.includes(diaIsoDeFecha(fecha));
}
function evaluarEntrada(turno, hora, diaConClases) {
    const minutos = minutosDelDia(hora);
    const fueraDeVentana = minutos < minutosDelDia(turno.ventanaEntradaInicio) || minutos > minutosDelDia(turno.ventanaEntradaFin);
    if (!diaConClases || fueraDeVentana) {
        return {
            resultado: "fuera_de_turno",
            minutosTardanza: 0
        };
    }
    const limite = minutosDelDia(turno.horaEntrada) + turno.toleranciaMin;
    if (minutos <= limite) {
        return {
            resultado: "puntual",
            minutosTardanza: 0
        };
    }
    return {
        resultado: "tardanza",
        minutosTardanza: minutos - limite
    };
}
function evaluarSalida(turno, hora, diaConClases) {
    const minutos = minutosDelDia(hora);
    const fueraDeVentana = minutos < minutosDelDia(turno.ventanaSalidaInicio) || minutos > minutosDelDia(turno.ventanaSalidaFin);
    if (!diaConClases || fueraDeVentana) {
        return {
            resultado: "fuera_de_turno",
            minutosTardanza: 0
        };
    }
    if (minutos >= minutosDelDia(turno.horaSalida)) {
        return {
            resultado: "puntual",
            minutosTardanza: 0
        };
    }
    return {
        resultado: "salida_anticipada",
        minutosTardanza: 0
    };
}
function evaluarMarcacion(tipo, turno, hora, diaConClases) {
    // RF-004: con el turno pausado se marca sin calcular tardanza ni salida anticipada
    if (turno.activo === false && diaConClases) {
        return {
            resultado: "puntual",
            minutosTardanza: 0
        };
    }
    if (turno.activo === false) return {
        resultado: "fuera_de_turno",
        minutosTardanza: 0
    };
    return tipo === "entrada" ? evaluarEntrada(turno, hora, diaConClases) : evaluarSalida(turno, hora, diaConClases);
}
function siguienteTipo(esEstudiante, tiposYaMarcados) {
    if (!tiposYaMarcados.includes("entrada")) return "entrada";
    if (esEstudiante) return null;
    return tiposYaMarcados.includes("salida") ? null : "salida";
}
function decidirMarca(params) {
    const { esEstudiante, previas, fechaHora, origen, minutosEntreVias } = params;
    if (minutosEntreVias > 0) {
        const cercana = previas.find((m)=>m.origen !== origen && Math.abs(minutosEntre(m.fechaHora, fechaHora)) < minutosEntreVias);
        if (cercana) return {
            accion: "ignorar",
            razon: "duplicada_entre_vias",
            con: cercana
        };
    }
    const entrada = previas.find((m)=>m.tipo === "entrada");
    if (esEstudiante) {
        return entrada ? {
            accion: "ignorar",
            razon: "jornada_completa"
        } : {
            accion: "registrar",
            tipo: "entrada"
        };
    }
    const salida = previas.find((m)=>m.tipo === "salida");
    if (!entrada) {
        if (!salida || fechaHora < salida.fechaHora) return {
            accion: "registrar",
            tipo: "entrada"
        };
        return {
            accion: "ignorar",
            razon: "salida_fija"
        };
    }
    if (fechaHora < entrada.fechaHora) {
        // Sin salida, la entrada guardada pasa a ser la salida; con salida, queda como marca intermedia.
        return salida ? {
            accion: "reemplazar",
            tipo: "entrada",
            marca: entrada
        } : {
            accion: "registrar",
            tipo: "entrada",
            reetiquetar: {
                ...entrada,
                tipo: "entrada"
            }
        };
    }
    if (!salida) return {
        accion: "registrar",
        tipo: "salida"
    };
    return {
        accion: "ignorar",
        razon: fechaHora > salida.fechaHora ? "salida_fija" : "intermedia"
    };
}
function ahoraEnColegio() {
    const ahora = (0, _dayjs.default)().tz(_constants.ZONA_HORARIA_COLEGIO);
    return {
        fecha: ahora.format("YYYY-MM-DD"),
        hora: ahora.format("HH:mm:ss"),
        fechaHora: ahora.format("YYYY-MM-DD HH:mm:ss")
    };
}
function fechaEnColegio(instante = Date.now()) {
    return (0, _dayjs.default)(instante).tz(_constants.ZONA_HORARIA_COLEGIO).format("YYYY-MM-DD");
}
function horaCorta(hora) {
    return hora.slice(0, 5);
}
function horaDeFechaHora(fechaHora) {
    return fechaHora.slice(11, 16);
}
function minutosEntre(a, b) {
    return Math.round((_dayjs.default.utc(b.replace(" ", "T")).valueOf() - _dayjs.default.utc(a.replace(" ", "T")).valueOf()) / 60000);
}
function lecturaRepetidaEnKiosko(previas, fechaHora, segundos) {
    if (segundos <= 0) return undefined;
    const instante = (t)=>_dayjs.default.utc(t.replace(" ", "T")).valueOf();
    return previas.find((m)=>m.origen === "kiosko" && Math.abs(instante(fechaHora) - instante(m.fechaHora)) < segundos * 1000);
}
function esViolacionUnica(error) {
    const e = error;
    return e?.code === "23505" || e?.cause?.code === "23505";
}
function personaDeTipo(tipoPersona) {
    if (tipoPersona === "estudiante") return "estudiantes";
    if (tipoPersona === "docente") return "docentes";
    return "administrativos";
}
function equipoPermite(usuariosPermitidos, aplicaA) {
    return usuariosPermitidos.split(",").map((u)=>u.trim().toLowerCase()).includes(aplicaA);
}

//# sourceMappingURL=marcacion-reglas.util.js.map