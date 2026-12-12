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
    get ENCABEZADO_NORMA () {
        return ENCABEZADO_NORMA;
    },
    get NOTA_ANEXO_04 () {
        return NOTA_ANEXO_04;
    },
    get TITULO_ANEXO_03 () {
        return TITULO_ANEXO_03;
    },
    get TITULO_ANEXO_04 () {
        return TITULO_ANEXO_04;
    },
    get lugarYFecha () {
        return lugarYFecha;
    }
});
const ENCABEZADO_NORMA = "NORMAS PARA EL REGISTRO Y CONTROL DE ASISTENCIA Y SU APLICACIÓN EN LA PLANILLA ÚNICA DE PAGOS DE LOS PROFESORES Y AUXILIARES DE EDUCACIÓN, EN EL MARCO DE LA LEY DE REFORMA MAGISTERIAL Y SU REGLAMENTO";
const TITULO_ANEXO_03 = "ANEXO 03\nFORMATO 01: REPORTE DE ASISTENCIA DETALLADO";
const TITULO_ANEXO_04 = "ANEXO 04\nFORMATO 02: REPORTE CONSOLIDADO DE INASISTENCIAS, TARDANZAS Y PERMISOS SIN GOCE DE REMUNERACIONES";
const lugarYFecha = (lugar)=>`Lugar y Fecha: ${lugar ? `${lugar}, ` : ""}______________`;
const NOTA_ANEXO_04 = "(*) Hora y minuto cronológico";

//# sourceMappingURL=anexos-textos.js.map