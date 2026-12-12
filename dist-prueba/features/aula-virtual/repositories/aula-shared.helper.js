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
    get ROL_AUTOR_SQL () {
        return ROL_AUTOR_SQL;
    },
    get aEntrega () {
        return aEntrega;
    },
    get aMaterial () {
        return aMaterial;
    },
    get aTarea () {
        return aTarea;
    },
    get columnasEntrega () {
        return columnasEntrega;
    },
    get columnasMaterial () {
        return columnasMaterial;
    },
    get columnasTarea () {
        return columnasTarea;
    },
    get docentePersonaSql () {
        return docentePersonaSql;
    },
    get nombreSql () {
        return nombreSql;
    },
    get seccionNombreSql () {
        return seccionNombreSql;
    },
    get totalEstudiantesSeccionSql () {
        return totalEstudiantesSeccionSql;
    }
});
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../../core/database/schema");
const _instanteutcutil = require("../../../common/utils/instante-utc.util");
const nombreSql = (p)=>(0, _drizzleorm.sql)`TRIM(${p.apellidoPaterno} || CASE WHEN NULLIF(BTRIM(COALESCE(${p.apellidoMaterno}, '')), '') IS NULL THEN '' ELSE ' ' || BTRIM(${p.apellidoMaterno}) END || ', ' || ${p.nombres})`;
const seccionNombreSql = (0, _drizzleorm.sql)`${_schema.grados.numero} || '.° ' || ${_schema.secciones.nombre}`;
const docentePersonaSql = (0, _drizzleorm.sql)`(
  SELECT TRIM(${_schema.personas.apellidoPaterno} || CASE WHEN NULLIF(BTRIM(COALESCE(${_schema.personas.apellidoMaterno}, '')), '') IS NULL THEN '' ELSE ' ' || BTRIM(${_schema.personas.apellidoMaterno}) END || ', ' || ${_schema.personas.nombres})
  FROM ${_schema.docentes}
  JOIN ${_schema.personas} ON ${_schema.personas.id} = ${_schema.docentes.personaId}
  WHERE ${_schema.docentes.id} = cursos_seccion.docente_id
)`;
const totalEstudiantesSeccionSql = (0, _drizzleorm.sql)`(
  SELECT count(*)::int FROM ${_schema.matriculas} m2
  WHERE m2.seccion_id = ${_schema.secciones.id}
    AND m2.estado IN ('matriculado', 'vigente')
)`;
const ROL_AUTOR_SQL = (0, _drizzleorm.sql)`CASE WHEN EXISTS (
  SELECT 1 FROM usuario_roles ur
  JOIN roles r ON r.id = ur.rol_id
  WHERE ur.usuario_id = ${_schema.usuarios.id}
    AND ur.vigente
    AND LOWER(r.nombre) IN ('docente', 'director', 'subdirector', 'administrador')
) THEN 'docente' ELSE 'estudiante' END`;
const columnasMaterial = {
    id: _schema.materiales.id,
    unidadId: _schema.materiales.unidadId,
    cursoSeccionId: _schema.unidadesAprendizaje.cursoSeccionId,
    periodoId: _schema.unidadesAprendizaje.periodoId,
    docenteId: _schema.materiales.publicadoPorId,
    titulo: _schema.materiales.titulo,
    descripcion: _schema.materiales.descripcion,
    tipo: _schema.materiales.tipo,
    url: _schema.materiales.url,
    archivoNombre: _schema.materiales.archivoNombre,
    archivoTamanoBytes: _schema.materiales.archivoTamanoBytes,
    adjuntos: _schema.materiales.adjuntos,
    horarioId: _schema.materiales.horarioId,
    esPlanificado: _schema.materiales.esPlanificado,
    fechaCongelada: _schema.materiales.fechaCongelada,
    vigente: _schema.materiales.vigente,
    visible: _schema.materiales.visible,
    orden: _schema.materiales.orden,
    fechaProgramada: _schema.materiales.fechaProgramada,
    publicadoEn: _schema.materiales.publicadoEn,
    sesionClaseId: _schema.materiales.sesionClaseId
};
function aMaterial(fila) {
    return {
        ...fila,
        tipo: fila.tipo
    };
}
const columnasTarea = {
    id: _schema.tareas.id,
    cursoSeccionId: _schema.tareas.cursoSeccionId,
    periodoId: _schema.tareas.periodoId,
    unidadId: _schema.tareas.unidadId,
    sesionClaseId: _schema.tareas.sesionClaseId,
    titulo: _schema.tareas.titulo,
    instrucciones: _schema.tareas.instrucciones,
    adjuntos: _schema.tareas.adjuntos,
    tipo: _schema.tareas.tipo,
    puntajeMaximo: (0, _drizzleorm.sql)`${_schema.tareas.puntajeMaximo}::float`,
    publicadaEn: _schema.tareas.publicadaEn,
    fechaLimite: _schema.tareas.fechaLimite,
    permiteEntregaTardia: _schema.tareas.permiteEntregaTardia,
    intentosMaximos: (0, _drizzleorm.sql)`${_schema.tareas.intentosMaximos}::int`,
    limiteTiempoMinutos: _schema.tareas.limiteTiempoMinutos,
    calculoNotaIntentos: _schema.tareas.calculoNotaIntentos,
    revelarRespuestas: _schema.tareas.revelarRespuestas,
    tiposArchivo: _schema.tareas.tiposArchivo,
    estado: _schema.tareas.estado,
    creadoEn: _schema.tareas.creadoEn,
    actualizadoEn: _schema.tareas.actualizadoEn
};
function aTarea(fila) {
    return {
        id: String(fila.id),
        cursoSeccionId: String(fila.cursoSeccionId),
        periodoId: fila.periodoId ?? null,
        unidadId: fila.unidadId ?? null,
        sesionClaseId: fila.sesionClaseId ?? null,
        titulo: String(fila.titulo),
        instrucciones: fila.instrucciones ?? null,
        adjuntos: Array.isArray(fila.adjuntos) ? fila.adjuntos : [],
        tipo: fila.tipo || "trabajo",
        puntajeMaximo: Number(fila.puntajeMaximo) || 20,
        publicadaEn: (0, _instanteutcutil.isoDeInstanteUtcOpcional)(fila.publicadaEn),
        fechaLimite: (0, _instanteutcutil.isoDeInstanteUtc)(String(fila.fechaLimite)),
        permiteEntregaTardia: Boolean(fila.permiteEntregaTardia),
        intentosMaximos: Number(fila.intentosMaximos) || 1,
        limiteTiempoMinutos: fila.limiteTiempoMinutos !== null && fila.limiteTiempoMinutos !== undefined ? Number(fila.limiteTiempoMinutos) : null,
        calculoNotaIntentos: fila.calculoNotaIntentos || "mas_alta",
        revelarRespuestas: fila.revelarRespuestas || "al_terminar_intentos",
        tiposArchivo: fila.tiposArchivo ?? null,
        estado: fila.estado || "borrador",
        creadoEn: String(fila.creadoEn),
        actualizadoEn: String(fila.actualizadoEn)
    };
}
const columnasEntrega = {
    id: _schema.entregasTarea.id,
    tareaId: _schema.entregasTarea.tareaId,
    matriculaId: _schema.entregasTarea.matriculaId,
    intento: (0, _drizzleorm.sql)`${_schema.entregasTarea.intento}::int`,
    iniciadoEn: _schema.entregasTarea.iniciadoEn,
    entregadaEn: _schema.entregasTarea.entregadaEn,
    texto: _schema.entregasTarea.texto,
    archivoUrl: _schema.entregasTarea.archivoUrl,
    archivoNombre: _schema.entregasTarea.archivoNombre,
    archivoTamanoBytes: _schema.entregasTarea.archivoTamanoBytes,
    enlaceUrl: _schema.entregasTarea.enlaceUrl,
    respuestas: _schema.entregasTarea.respuestas,
    esTardia: _schema.entregasTarea.esTardia,
    estado: _schema.entregasTarea.estado,
    nota: (0, _drizzleorm.sql)`${_schema.entregasTarea.nota}::float`,
    retroalimentacion: _schema.entregasTarea.retroalimentacion,
    calificadaPorId: _schema.entregasTarea.calificadaPorId,
    calificadaEn: _schema.entregasTarea.calificadaEn
};
function aEntrega(fila) {
    return {
        id: String(fila.id),
        tareaId: String(fila.tareaId),
        matriculaId: String(fila.matriculaId),
        estudianteId: typeof fila.estudianteId === "string" ? fila.estudianteId : undefined,
        estudianteNombre: typeof fila.estudianteNombre === "string" ? fila.estudianteNombre : undefined,
        intento: Number(fila.intento) || 1,
        iniciadoEn: (0, _instanteutcutil.isoDeInstanteUtc)(String(fila.iniciadoEn)),
        entregadaEn: (0, _instanteutcutil.isoDeInstanteUtcOpcional)(fila.entregadaEn),
        texto: fila.texto ?? null,
        archivoUrl: fila.archivoUrl ?? null,
        archivoNombre: fila.archivoNombre ?? null,
        archivoTamanoBytes: fila.archivoTamanoBytes !== null && fila.archivoTamanoBytes !== undefined ? Number(fila.archivoTamanoBytes) : null,
        enlaceUrl: fila.enlaceUrl ?? null,
        respuestas: fila.respuestas ?? null,
        esTardia: Boolean(fila.esTardia),
        estado: fila.estado || "entregada",
        nota: fila.nota !== null && fila.nota !== undefined ? Number(fila.nota) : null,
        retroalimentacion: fila.retroalimentacion ?? null,
        calificadaPorId: fila.calificadaPorId ?? null,
        calificadaEn: (0, _instanteutcutil.isoDeInstanteUtcOpcional)(fila.calificadaEn)
    };
}

//# sourceMappingURL=aula-shared.helper.js.map