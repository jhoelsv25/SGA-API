"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AulaTareasRepository", {
    enumerable: true,
    get: function() {
        return AulaTareasRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _instanteutcutil = require("../../../common/utils/instante-utc.util");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
const _aulasharedhelper = require("./aula-shared.helper");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}
function _ts_param(paramIndex, decorator) {
    return function(target, key) {
        decorator(target, key, paramIndex);
    };
}
let AulaTareasRepository = class AulaTareasRepository {
    async listarTareas(cursoSeccionId, opciones) {
        const condiciones = [
            (0, _drizzleorm.eq)(_schema.tareas.cursoSeccionId, cursoSeccionId)
        ];
        if (opciones.soloPublicadas) {
            condiciones.push((0, _drizzleorm.inArray)(_schema.tareas.estado, [
                "publicada",
                "cerrada"
            ]));
        }
        if (opciones.unidadId) condiciones.push((0, _drizzleorm.eq)(_schema.tareas.unidadId, opciones.unidadId));
        if (opciones.periodoId) condiciones.push((0, _drizzleorm.eq)(_schema.tareas.periodoId, opciones.periodoId));
        const filas = await this.db.select(_aulasharedhelper.columnasTarea).from(_schema.tareas).where((0, _drizzleorm.and)(...condiciones)).orderBy((0, _drizzleorm.asc)(_schema.tareas.fechaLimite), (0, _drizzleorm.asc)(_schema.tareas.creadoEn));
        return filas.map(_aulasharedhelper.aTarea);
    }
    async findTarea(tareaId) {
        const [fila] = await this.db.select(_aulasharedhelper.columnasTarea).from(_schema.tareas).where((0, _drizzleorm.eq)(_schema.tareas.id, tareaId)).limit(1);
        if (!fila) return null;
        const tareaBase = (0, _aulasharedhelper.aTarea)(fila);
        const filasPreguntas = await this.db.select({
            id: _schema.preguntasTarea.id,
            tareaId: _schema.preguntasTarea.tareaId,
            enunciado: _schema.preguntasTarea.enunciado,
            tipo: _schema.preguntasTarea.tipo,
            puntaje: (0, _drizzleorm.sql)`${_schema.preguntasTarea.puntaje}::float`,
            orden: _schema.preguntasTarea.orden
        }).from(_schema.preguntasTarea).where((0, _drizzleorm.eq)(_schema.preguntasTarea.tareaId, tareaId)).orderBy((0, _drizzleorm.asc)(_schema.preguntasTarea.orden));
        const preguntasIds = filasPreguntas.map((p)=>p.id);
        const filasOpciones = preguntasIds.length > 0 ? await this.db.select({
            id: _schema.opcionesPregunta.id,
            preguntaId: _schema.opcionesPregunta.preguntaId,
            texto: _schema.opcionesPregunta.texto,
            esCorrecta: _schema.opcionesPregunta.esCorrecta,
            orden: _schema.opcionesPregunta.orden
        }).from(_schema.opcionesPregunta).where((0, _drizzleorm.inArray)(_schema.opcionesPregunta.preguntaId, preguntasIds)).orderBy((0, _drizzleorm.asc)(_schema.opcionesPregunta.orden)) : [];
        const opcionesPorPregunta = new Map();
        for (const o of filasOpciones){
            const arr = opcionesPorPregunta.get(o.preguntaId) || [];
            arr.push({
                id: o.id,
                texto: o.texto,
                esCorrecta: o.esCorrecta,
                orden: o.orden
            });
            opcionesPorPregunta.set(o.preguntaId, arr);
        }
        const preguntas = filasPreguntas.map((p)=>({
                id: p.id,
                tareaId: p.tareaId,
                enunciado: p.enunciado,
                tipo: p.tipo,
                puntaje: Number(p.puntaje) || 1,
                orden: p.orden,
                opciones: opcionesPorPregunta.get(p.id) || []
            }));
        return {
            ...tareaBase,
            preguntas
        };
    }
    async crearTarea(datos) {
        const [creada] = await this.db.insert(_schema.tareas).values({
            cursoSeccionId: datos.cursoSeccionId,
            periodoId: datos.periodoId ?? null,
            unidadId: datos.unidadId ?? null,
            sesionClaseId: datos.sesionClaseId ?? null,
            titulo: datos.titulo,
            instrucciones: datos.instrucciones ?? null,
            adjuntos: datos.adjuntos ?? [],
            tipo: datos.tipo,
            fechaLimite: (0, _instanteutcutil.isoDeInstanteUtc)(datos.fechaLimite),
            permiteEntregaTardia: datos.permiteEntregaTardia ?? false,
            intentosMaximos: datos.intentosMaximos ?? 1,
            limiteTiempoMinutos: datos.limiteTiempoMinutos ?? null,
            calculoNotaIntentos: datos.calculoNotaIntentos ?? "mas_alta",
            revelarRespuestas: datos.revelarRespuestas ?? "al_terminar_intentos",
            tiposArchivo: datos.tiposArchivo ?? null,
            estado: datos.estado ?? "borrador",
            publicadaEn: datos.estado === "publicada" ? (0, _drizzleorm.sql)`CURRENT_TIMESTAMP` : null
        }).returning(_aulasharedhelper.columnasTarea);
        return (0, _aulasharedhelper.aTarea)(creada);
    }
    async actualizarTarea(tareaId, datos) {
        const updates = {
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        };
        if (datos.titulo !== undefined) updates.titulo = datos.titulo;
        if (datos.instrucciones !== undefined) updates.instrucciones = datos.instrucciones;
        if (datos.adjuntos !== undefined) updates.adjuntos = datos.adjuntos;
        if (datos.tipo !== undefined) updates.tipo = datos.tipo;
        if (datos.fechaLimite !== undefined) {
            updates.fechaLimite = (0, _instanteutcutil.isoDeInstanteUtc)(datos.fechaLimite);
        }
        if (datos.permiteEntregaTardia !== undefined) {
            updates.permiteEntregaTardia = datos.permiteEntregaTardia;
        }
        if (datos.intentosMaximos !== undefined) updates.intentosMaximos = datos.intentosMaximos;
        if (datos.limiteTiempoMinutos !== undefined) {
            updates.limiteTiempoMinutos = datos.limiteTiempoMinutos;
        }
        if (datos.calculoNotaIntentos !== undefined) {
            updates.calculoNotaIntentos = datos.calculoNotaIntentos;
        }
        if (datos.revelarRespuestas !== undefined) updates.revelarRespuestas = datos.revelarRespuestas;
        if (datos.tiposArchivo !== undefined) updates.tiposArchivo = datos.tiposArchivo;
        if (datos.periodoId !== undefined) updates.periodoId = datos.periodoId;
        if (datos.unidadId !== undefined) updates.unidadId = datos.unidadId;
        const [actualizada] = await this.db.update(_schema.tareas).set(updates).where((0, _drizzleorm.eq)(_schema.tareas.id, tareaId)).returning(_aulasharedhelper.columnasTarea);
        return (0, _aulasharedhelper.aTarea)(actualizada);
    }
    async publicarTarea(tareaId, publicadaEn) {
        const [publicada] = await this.db.update(_schema.tareas).set({
            estado: "publicada",
            publicadaEn,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.tareas.id, tareaId)).returning(_aulasharedhelper.columnasTarea);
        return (0, _aulasharedhelper.aTarea)(publicada);
    }
    async cerrarTarea(tareaId, _cerradaEn) {
        const [cerrada] = await this.db.update(_schema.tareas).set({
            estado: "cerrada",
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.eq)(_schema.tareas.id, tareaId)).returning(_aulasharedhelper.columnasTarea);
        return (0, _aulasharedhelper.aTarea)(cerrada);
    }
    async eliminarTarea(tareaId) {
        await this.db.delete(_schema.tareas).where((0, _drizzleorm.eq)(_schema.tareas.id, tareaId));
    }
    async guardarPreguntasTarea(tareaId, preguntas) {
        await this.db.delete(_schema.preguntasTarea).where((0, _drizzleorm.eq)(_schema.preguntasTarea.tareaId, tareaId));
        for (const p of preguntas){
            const [insertada] = await this.db.insert(_schema.preguntasTarea).values({
                tareaId,
                enunciado: p.enunciado,
                tipo: p.tipo,
                puntaje: String(p.puntaje),
                orden: p.orden
            }).returning({
                id: _schema.preguntasTarea.id
            });
            if (p.opciones && p.opciones.length > 0) {
                await this.db.insert(_schema.opcionesPregunta).values(p.opciones.map((o)=>({
                        preguntaId: insertada.id,
                        texto: o.texto,
                        esCorrecta: o.esCorrecta,
                        orden: o.orden
                    })));
            }
        }
    }
    async findTareasParaVentana(desde, hasta) {
        const filas = await this.db.select({
            id: _schema.tareas.id,
            titulo: _schema.tareas.titulo,
            tipo: _schema.tareas.tipo,
            fechaLimite: _schema.tareas.fechaLimite,
            permiteEntregaTardia: _schema.tareas.permiteEntregaTardia,
            cursoSeccionId: _schema.cursosSeccion.id,
            cursoNombre: _schema.cursos.nombre,
            seccionNombre: (0, _drizzleorm.sql)`CONCAT(${_schema.grados.nombre}, ' ', ${_schema.secciones.nombre})`,
            seccionId: _schema.cursosSeccion.seccionId,
            anioAcademicoId: _schema.secciones.anioAcademicoId
        }).from(_schema.tareas).innerJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.cursosSeccion.id, _schema.tareas.cursoSeccionId)).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursos.id, _schema.cursosSeccion.cursoId)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.cursosSeccion.seccionId)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.grados.id, _schema.secciones.gradoId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.tareas.estado, "publicada"), (0, _drizzleorm.sql)`${_schema.tareas.fechaLimite} >= ${desde}::timestamp`, (0, _drizzleorm.sql)`${_schema.tareas.fechaLimite} <= ${hasta}::timestamp`));
        return filas.map((f)=>({
                ...f,
                tipo: f.tipo,
                fechaLimite: (0, _instanteutcutil.isoDeInstanteUtc)(f.fechaLimite)
            }));
    }
    async yaSeNotifico(usuarioId, enlaceUrl) {
        const [fila] = await this.db.select({
            id: _schema.notificaciones.id
        }).from(_schema.notificaciones).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.notificaciones.usuarioId, usuarioId), (0, _drizzleorm.eq)(_schema.notificaciones.enlaceUrl, enlaceUrl))).limit(1);
        return Boolean(fila);
    }
    constructor(db){
        this.db = db;
    }
};
AulaTareasRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], AulaTareasRepository);

//# sourceMappingURL=aula-tareas.repository.js.map