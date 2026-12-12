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
    get CRON_LIMPIEZA_COLAS () {
        return CRON_LIMPIEZA_COLAS;
    },
    get DIRECTORIOS_TEMPORALES_UPLOADS () {
        return DIRECTORIOS_TEMPORALES_UPLOADS;
    },
    get GRACIA_LIMPIEZA_COMPLETADOS_MS () {
        return GRACIA_LIMPIEZA_COMPLETADOS_MS;
    },
    get GRACIA_LIMPIEZA_FALLIDOS_MS () {
        return GRACIA_LIMPIEZA_FALLIDOS_MS;
    },
    get JOB_LIMPIAR_COLAS () {
        return JOB_LIMPIAR_COLAS;
    },
    get LIMITE_POR_BARRIDO_LIMPIEZA () {
        return LIMITE_POR_BARRIDO_LIMPIEZA;
    },
    get QUEUES () {
        return QUEUES;
    },
    get RETENCION_ARCHIVOS_TEMP_MS () {
        return RETENCION_ARCHIVOS_TEMP_MS;
    },
    get RETENCION_COMPLETADOS_DEFECTO () {
        return RETENCION_COMPLETADOS_DEFECTO;
    },
    get RETENCION_FALLIDOS_DEFECTO () {
        return RETENCION_FALLIDOS_DEFECTO;
    },
    get RETENCION_JOBS_CONSULTABLES () {
        return RETENCION_JOBS_CONSULTABLES;
    },
    get RETENCION_SESIONES_EXPIRADAS_MS () {
        return RETENCION_SESIONES_EXPIRADAS_MS;
    },
    get ZONA_HORARIA_LIMPIEZA () {
        return ZONA_HORARIA_LIMPIEZA;
    }
});
const QUEUES = {
    AUDIT: "audit-queue",
    REPORTS: "reports-queue",
    EMAILS: "emails-queue",
    NOTIFICATIONS: "notifications-queue",
    ANIO_ESCOLAR: "anio-escolar-queue",
    IMPORTACION: "importacion-queue",
    SESIONES_CLASE: "sesiones-clase-queue",
    AULA_VIRTUAL: "aula-virtual-queue",
    CONSOLIDADO_DOCENTE: "consolidado-docente-queue",
    OBSERVACIONES_AULA: "observaciones-aula-queue",
    MANTENIMIENTO: "mantenimiento-queue"
};
const RETENCION_COMPLETADOS_DEFECTO = {
    age: 3600,
    count: 100
};
const RETENCION_FALLIDOS_DEFECTO = {
    age: 86400,
    count: 200
};
const RETENCION_JOBS_CONSULTABLES = {
    age: 7200,
    count: 100
};
const CRON_LIMPIEZA_COLAS = "0 3 * * *";
const ZONA_HORARIA_LIMPIEZA = "America/Lima";
const JOB_LIMPIAR_COLAS = "limpiar-colas-redis";
const GRACIA_LIMPIEZA_COMPLETADOS_MS = 24 * 60 * 60 * 1000;
const GRACIA_LIMPIEZA_FALLIDOS_MS = 7 * 24 * 60 * 60 * 1000;
const LIMITE_POR_BARRIDO_LIMPIEZA = 1000;
const RETENCION_ARCHIVOS_TEMP_MS = 24 * 60 * 60 * 1000;
const DIRECTORIOS_TEMPORALES_UPLOADS = [
    "reportes-temp",
    "temp-fotos"
];
const RETENCION_SESIONES_EXPIRADAS_MS = 30 * 24 * 60 * 60 * 1000;

//# sourceMappingURL=queues.constants.js.map