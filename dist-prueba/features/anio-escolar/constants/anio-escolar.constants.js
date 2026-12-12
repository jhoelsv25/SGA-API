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
    get CRON_AVISO_FIN_BIMESTRE () {
        return CRON_AVISO_FIN_BIMESTRE;
    },
    get DIAS_AVISO_ANIO_SIGUIENTE () {
        return DIAS_AVISO_ANIO_SIGUIENTE;
    },
    get ESTADOS_ANIO () {
        return ESTADOS_ANIO;
    },
    get ESTADOS_BIMESTRE () {
        return ESTADOS_BIMESTRE;
    },
    get JOB_AVISO_FIN_BIMESTRE () {
        return JOB_AVISO_FIN_BIMESTRE;
    },
    get MENSAJES () {
        return MENSAJES;
    },
    get NOMBRES_BIMESTRE () {
        return NOMBRES_BIMESTRE;
    },
    get ZONA_HORARIA_COLEGIO () {
        return ZONA_HORARIA_COLEGIO;
    }
});
const ESTADOS_ANIO = [
    "planificado",
    "en_curso",
    "cerrado",
    "reabierto"
];
const ESTADOS_BIMESTRE = [
    "planificado",
    "en_curso",
    "cerrado"
];
const NOMBRES_BIMESTRE = [
    "I",
    "II",
    "III",
    "IV"
];
const ZONA_HORARIA_COLEGIO = "America/Lima";
const JOB_AVISO_FIN_BIMESTRE = "aviso-fin-bimestre";
const CRON_AVISO_FIN_BIMESTRE = "0 8 * * *"; // Todos los días a las 08:00 a. m. hora Lima
const DIAS_AVISO_ANIO_SIGUIENTE = [
    30,
    15,
    7,
    1
];
const MENSAJES = {
    anioRepetido: (anio)=>`Ya existe el año escolar ${anio}.`,
    fechasInvertidas: "La fecha de fin debe ser posterior a la fecha de inicio.",
    bimestreFuera: "Las fechas del bimestre deben estar dentro del año escolar.",
    bimestresSuperpuestos: "El bimestre no puede empezar antes de que termine el anterior.",
    bimestresIncompletos: "Complete las fechas de los 4 bimestres antes de iniciar el año.",
    otroAnioEnCurso: "Ya hay un año escolar en curso. Ciérrelo antes de iniciar otro.",
    bimestreFueraDeOrden: "Debe cerrar el bimestre anterior antes de iniciar este.",
    anioConBimestresAbiertos: "No se puede cerrar el año: hay bimestres sin cerrar.",
    reaperturaIncompleta: "Indique el motivo y la fecha límite de la reapertura."
};

//# sourceMappingURL=anio-escolar.constants.js.map