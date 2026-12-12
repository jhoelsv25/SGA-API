/** RF-026: tablas del sistema. */ "use strict";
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
    get LARGO_CODIGO () {
        return LARGO_CODIGO;
    },
    get MENSAJES_TABLAS () {
        return MENSAJES_TABLAS;
    },
    get MENUS_TABLAS () {
        return MENUS_TABLAS;
    },
    get TABLAS_SISTEMA () {
        return TABLAS_SISTEMA;
    },
    get VARIABLE_ROLES_TABLAS () {
        return VARIABLE_ROLES_TABLAS;
    },
    get rutaDeTabla () {
        return rutaDeTabla;
    }
});
const VARIABLE_ROLES_TABLAS = "tablas.roles_administran";
const LARGO_CODIGO = 20;
const TABLAS_SISTEMA = [
    {
        clave: "motivo_justificacion",
        slug: "motivos-justificacion",
        nombre: "Motivos de justificación",
        dato: "Motivo",
        almacen: "valores",
        admiteNuevos: true,
        nota: "«Permiso personal» cuenta para el tope anual y «Otro» exige observación. Los motivos que piden documento se eligen en Variables del sistema."
    },
    {
        clave: "motivo_ausencia",
        slug: "motivos-ausencia",
        nombre: "Motivos de ausencia del aula",
        dato: "Motivo",
        almacen: "valores",
        admiteNuevos: true,
        nota: "«Otro» exige escribir una observación."
    },
    {
        clave: "tipo_evento",
        slug: "tipos-evento",
        nombre: "Tipos de evento",
        dato: "Tipo de evento",
        almacen: "valores",
        admiteNuevos: true,
        conSuspension: true
    },
    {
        clave: "tipo_observacion",
        slug: "tipos-observacion",
        nombre: "Tipos de observación",
        dato: "Tipo de observación",
        almacen: "valores",
        admiteNuevos: true
    },
    {
        clave: "gravedad_falta",
        slug: "gravedad-faltas",
        nombre: "Gravedad de las faltas",
        dato: "Gravedad",
        almacen: "valores",
        admiteNuevos: false,
        nota: "El resumen de conducta cuenta las faltas leves, graves y muy graves."
    },
    {
        clave: "parentesco",
        slug: "parentescos",
        nombre: "Parentescos",
        dato: "Parentesco",
        almacen: "valores",
        admiteNuevos: true
    },
    {
        clave: "grado_instruccion",
        slug: "grados-instruccion",
        nombre: "Grados de instrucción",
        dato: "Grado de instrucción",
        almacen: "valores",
        admiteNuevos: true
    },
    {
        clave: "condicion_docente",
        slug: "condicion-docente",
        nombre: "Condición del docente",
        dato: "Condición",
        almacen: "valores",
        admiteNuevos: false,
        nota: "El reporte de asistencia a la UGEL depende de la condición."
    },
    {
        clave: "nivel_logro",
        slug: "niveles-logro",
        nombre: "Niveles de logro",
        dato: "Nivel de logro",
        almacen: "sesion",
        admiteNuevos: false,
        nota: "Es la escala del Currículo Nacional."
    },
    {
        clave: "instrumento_evaluacion",
        slug: "instrumentos-evaluacion",
        nombre: "Instrumentos de evaluación",
        dato: "Instrumento",
        almacen: "sesion",
        admiteNuevos: true,
        nota: "La «Lista de cotejo» imprime el anexo de la sesión."
    },
    {
        clave: "momento_didactico",
        slug: "momentos-sesion",
        nombre: "Momentos de la sesión",
        dato: "Momento",
        almacen: "sesion",
        admiteNuevos: false,
        nota: "La planificación tiene Inicio, Desarrollo y Cierre."
    },
    {
        clave: "tipo_material",
        slug: "tipos-material",
        nombre: "Tipos de material",
        dato: "Tipo de material",
        almacen: "sesion",
        admiteNuevos: true
    },
    {
        clave: "referencia",
        slug: "referencias",
        nombre: "Referencias bibliográficas",
        dato: "Referencia",
        almacen: "sesion",
        admiteNuevos: true
    }
];
const rutaDeTabla = (slug)=>`/admin/tablas/${slug}`;
const MENUS_TABLAS = TABLAS_SISTEMA.map((t)=>rutaDeTabla(t.slug));
const MENSAJES_TABLAS = {
    CREADO: "Valor registrado.",
    ACTUALIZADO: "Valor actualizado.",
    NOMBRE_REPETIDO: "Ya existe un valor con ese nombre en esta tabla.",
    TABLA_CERRADA: "Esta tabla no admite valores nuevos.",
    VIGENCIA_INVERTIDA: "La fecha «hasta» debe ser igual o posterior a la fecha «desde».",
    ULTIMA_OPCION: "La tabla debe conservar al menos un valor disponible.",
    SIN_PERMISO: "Su rol no puede modificar las tablas del sistema.",
    SIN_OPCION: "Su rol no tiene acceso a esta opción.",
    TABLA_NO_ENCONTRADA: "La tabla no existe.",
    VALOR_NO_ENCONTRADO: "El valor no existe.",
    NOMBRE_OBLIGATORIO: "Indique el nombre.",
    NO_DISPONIBLE: (dato, nombres)=>`${dato} no válido. Valores permitidos: ${nombres.join(", ")}.`
};

//# sourceMappingURL=catalogos.constants.js.map