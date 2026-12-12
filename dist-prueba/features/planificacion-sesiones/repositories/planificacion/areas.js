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
    get actualizarDesempeno () {
        return actualizarDesempeno;
    },
    get areas () {
        return areas;
    },
    get competenciaExiste () {
        return competenciaExiste;
    },
    get competencias () {
        return competencias;
    },
    get competenciasPorIds () {
        return competenciasPorIds;
    },
    get crearDesempeno () {
        return crearDesempeno;
    },
    get desempeno () {
        return desempeno;
    },
    get desempenos () {
        return desempenos;
    },
    get desempenosPorIds () {
        return desempenosPorIds;
    },
    get docenteDePersona () {
        return docenteDePersona;
    },
    get enfoques () {
        return enfoques;
    },
    get opciones () {
        return opciones;
    }
});
const _fechalimautil = require("../../../../common/utils/fecha-lima.util");
const _utils = require("../../../catalogos/utils");
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../../../core/database/schema");
function areas(deps) {
    return deps.db.select().from(_schema.areasCurriculares).orderBy((0, _drizzleorm.asc)(_schema.areasCurriculares.orden));
}
async function competencias(deps, areaCodigo) {
    const competencias = await deps.db.select({
        id: _schema.competenciasCurriculares.id,
        numero: _schema.competenciasCurriculares.numero,
        tipo: _schema.competenciasCurriculares.tipo,
        nombre: _schema.competenciasCurriculares.nombre,
        areaId: _schema.competenciasCurriculares.areaId,
        areaCodigo: _schema.areasCurriculares.codigo,
        activo: _schema.competenciasCurriculares.activo
    }).from(_schema.competenciasCurriculares).leftJoin(_schema.areasCurriculares, (0, _drizzleorm.eq)(_schema.areasCurriculares.id, _schema.competenciasCurriculares.areaId)).where(areaCodigo ? (0, _drizzleorm.eq)(_schema.areasCurriculares.codigo, areaCodigo) : undefined).orderBy((0, _drizzleorm.asc)(_schema.competenciasCurriculares.numero));
    if (competencias.length === 0) return [];
    const capacidades = await deps.db.select({
        id: _schema.capacidadesCurriculares.id,
        competenciaId: _schema.capacidadesCurriculares.competenciaId,
        nombre: _schema.capacidadesCurriculares.nombre,
        activo: _schema.capacidadesCurriculares.activo
    }).from(_schema.capacidadesCurriculares).where((0, _drizzleorm.inArray)(_schema.capacidadesCurriculares.competenciaId, competencias.map((c)=>c.id))).orderBy((0, _drizzleorm.asc)(_schema.capacidadesCurriculares.orden));
    // Van todas, también las de baja, para nombrar lo ya planificado; `capacidades` solo las activas
    return competencias.map((c)=>{
        const propias = capacidades.filter((x)=>x.competenciaId === c.id);
        return {
            ...c,
            capacidades: propias.filter((x)=>x.activo).map((x)=>x.nombre),
            todasLasCapacidades: propias.map(({ id, nombre, activo })=>({
                    id,
                    nombre,
                    activo
                }))
        };
    });
}
async function competenciasPorIds(deps, ids) {
    if (ids.length === 0) return [];
    return await deps.db.select({
        id: _schema.competenciasCurriculares.id,
        nombre: _schema.competenciasCurriculares.nombre,
        tipo: _schema.competenciasCurriculares.tipo,
        areaCodigo: _schema.areasCurriculares.codigo
    }).from(_schema.competenciasCurriculares).leftJoin(_schema.areasCurriculares, (0, _drizzleorm.eq)(_schema.areasCurriculares.id, _schema.competenciasCurriculares.areaId)).where((0, _drizzleorm.inArray)(_schema.competenciasCurriculares.id, ids));
}
function desempenos(deps, competenciaId, grado) {
    return deps.db.select({
        id: _schema.desempenosCurriculares.id,
        competenciaId: _schema.desempenosCurriculares.competenciaId,
        grado: _schema.desempenosCurriculares.grado,
        orden: _schema.desempenosCurriculares.orden,
        texto: _schema.desempenosCurriculares.texto
    }).from(_schema.desempenosCurriculares).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.desempenosCurriculares.competenciaId, competenciaId), grado ? (0, _drizzleorm.eq)(_schema.desempenosCurriculares.grado, grado) : undefined)).orderBy((0, _drizzleorm.asc)(_schema.desempenosCurriculares.grado), (0, _drizzleorm.asc)(_schema.desempenosCurriculares.orden));
}
async function desempenosPorIds(deps, ids) {
    if (ids.length === 0) return [];
    return await deps.db.select({
        id: _schema.desempenosCurriculares.id,
        competenciaId: _schema.desempenosCurriculares.competenciaId,
        texto: _schema.desempenosCurriculares.texto
    }).from(_schema.desempenosCurriculares).where((0, _drizzleorm.inArray)(_schema.desempenosCurriculares.id, ids));
}
async function desempeno(deps, id) {
    const [fila] = await deps.db.select().from(_schema.desempenosCurriculares).where((0, _drizzleorm.eq)(_schema.desempenosCurriculares.id, id)).limit(1);
    return fila ?? null;
}
async function crearDesempeno(deps, competenciaId, grado, texto) {
    const [{ siguiente }] = await deps.db.select({
        siguiente: (0, _drizzleorm.sql)`coalesce(max(${_schema.desempenosCurriculares.orden}), 0) + 1`
    }).from(_schema.desempenosCurriculares).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.desempenosCurriculares.competenciaId, competenciaId), (0, _drizzleorm.eq)(_schema.desempenosCurriculares.grado, grado)));
    const [fila] = await deps.db.insert(_schema.desempenosCurriculares).values({
        competenciaId,
        grado,
        orden: Number(siguiente),
        texto
    }).returning({
        id: _schema.desempenosCurriculares.id
    });
    return fila.id;
}
async function actualizarDesempeno(deps, id, texto) {
    await deps.db.update(_schema.desempenosCurriculares).set({
        texto
    }).where((0, _drizzleorm.eq)(_schema.desempenosCurriculares.id, id));
}
async function competenciaExiste(deps, id) {
    const [fila] = await deps.db.select({
        id: _schema.competenciasCurriculares.id
    }).from(_schema.competenciasCurriculares).where((0, _drizzleorm.eq)(_schema.competenciasCurriculares.id, id)).limit(1);
    return !!fila;
}
async function enfoques(deps) {
    const filas = await deps.db.select({
        enfoqueId: _schema.enfoquesTransversales.id,
        enfoque: _schema.enfoquesTransversales.nombre,
        enfoqueActivo: _schema.enfoquesTransversales.activo,
        valorId: _schema.enfoquesValores.id,
        valor: _schema.enfoquesValores.nombre,
        valorActivo: _schema.enfoquesValores.activo
    }).from(_schema.enfoquesTransversales).leftJoin(_schema.enfoquesValores, (0, _drizzleorm.eq)(_schema.enfoquesValores.enfoqueId, _schema.enfoquesTransversales.id)).orderBy((0, _drizzleorm.asc)(_schema.enfoquesTransversales.orden), (0, _drizzleorm.asc)(_schema.enfoquesValores.orden));
    const acciones = await deps.db.select({
        valorId: _schema.enfoquesAccionesObservables.valorId,
        texto: _schema.enfoquesAccionesObservables.texto
    }).from(_schema.enfoquesAccionesObservables).orderBy((0, _drizzleorm.asc)(_schema.enfoquesAccionesObservables.orden));
    const mapa = new Map();
    for (const f of filas){
        const e = mapa.get(f.enfoqueId) ?? {
            id: f.enfoqueId,
            nombre: f.enfoque,
            activo: f.enfoqueActivo,
            valores: []
        };
        if (f.valorId && f.valor) {
            e.valores.push({
                id: f.valorId,
                nombre: f.valor,
                activo: f.valorActivo ?? true,
                acciones: acciones.filter((a)=>a.valorId === f.valorId).map((a)=>a.texto)
            });
        }
        mapa.set(f.enfoqueId, e);
    }
    return [
        ...mapa.values()
    ];
}
async function opciones(deps, tipo) {
    const filas = await deps.db.select({
        tipo: _schema.catalogoSesionOpciones.tipo,
        codigo: _schema.catalogoSesionOpciones.codigo,
        nombre: _schema.catalogoSesionOpciones.nombre,
        activo: _schema.catalogoSesionOpciones.activo,
        vigenteDesde: _schema.catalogoSesionOpciones.vigenteDesde,
        vigenteHasta: _schema.catalogoSesionOpciones.vigenteHasta
    }).from(_schema.catalogoSesionOpciones).where(tipo ? (0, _drizzleorm.eq)(_schema.catalogoSesionOpciones.tipo, tipo) : undefined).orderBy((0, _drizzleorm.asc)(_schema.catalogoSesionOpciones.tipo), (0, _drizzleorm.asc)(_schema.catalogoSesionOpciones.orden));
    const hoy = (0, _fechalimautil.fechaHoyLima)();
    return filas.map(({ activo, vigenteDesde, vigenteHasta, ...opcion })=>({
            ...opcion,
            disponible: (0, _utils.estaDisponible)({
                activo,
                vigenteDesde,
                vigenteHasta
            }, hoy)
        }));
}
async function docenteDePersona(deps, personaId) {
    const [fila] = await deps.db.select({
        id: _schema.docentes.id,
        activo: (0, _drizzleorm.sql)`${_schema.docentes.estado} = 'activo' AND ${_schema.docentes.eliminadoEn} IS NULL`
    }).from(_schema.docentes).where((0, _drizzleorm.eq)(_schema.docentes.personaId, personaId)).limit(1);
    return fila ?? null;
}

//# sourceMappingURL=areas.js.map