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
    get PlanificacionSesionesService () {
        return PlanificacionSesionesService;
    },
    get rangoDe () {
        return rangoDe;
    }
});
const _catalogosservice = require("../../catalogos/catalogos.service");
const _common = require("@nestjs/common");
const _constants = require("../../../common/constants");
const _auditservice = require("../../../common/services/audit.service");
const _institucionservice = require("../../institucion/institucion.service");
const _notificacionesservice = require("../../notificaciones/notificaciones.service");
const _constants1 = require("../constants");
const _marcacionreglasutil = require("../../marcaciones/utils/marcacion-reglas.util");
const _repositories = require("../repositories");
const _vinetasutil = require("../utils/vinetas.util");
const _utils = require("../utils");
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
/** Campos cuyo cambio se registra al editar una planificación ya publicada. */ const CAMPOS_AUDITADOS = [
    "numero",
    "unidad",
    "titulo",
    "proposito",
    "evidencia",
    "criterios",
    "criteriosDescripcion",
    "finalidad",
    "instrumentoCodigo",
    "competenciasTransversales",
    "enfoques",
    "materiales",
    "referencias",
    "producto",
    "coordinador",
    "acuerdos",
    "mapaVisual",
    "mapaVisualTitulo",
    "seccionesAdicionales",
    "competencias",
    "momentos"
];
let PlanificacionSesionesService = class PlanificacionSesionesService {
    async docenteDe(actor) {
        const docente = await this.repository.docenteDePersona(actor.personaId);
        if (!docente?.activo) throw new _common.ForbiddenException(_constants1.MENSAJES_PLANIFICACION.NO_ES_DOCENTE);
        return docente.id;
    }
    /** La sesión termina a la hora de fin de su bloque; desde ahí el docente ya no la modifica. */ exigirSesionNoTerminada(fecha, horaFin) {
        const ahora = (0, _marcacionreglasutil.ahoraEnColegio)();
        if (fecha < ahora.fecha || fecha === ahora.fecha && ahora.hora > horaFin) {
            throw new _common.ConflictException(_constants1.MENSAJES_PLANIFICACION.SESION_TERMINADA);
        }
    }
    /**
   * Edición de una sesión ya publicada o firmada: la bitácora guarda, solo de lo que cambió, el valor anterior
   * y el nuevo. Sin cambios no se registra nada (así el autoguardado no llena la bitácora).
   */ async auditarEdicionPublicada(actor, id, antes) {
        const despues = await this.completar(await this.cargar(id));
        const anterior = {};
        const nuevo = {};
        for (const campo of CAMPOS_AUDITADOS){
            if (JSON.stringify(antes[campo]) !== JSON.stringify(despues[campo])) {
                anterior[campo] = antes[campo];
                nuevo[campo] = despues[campo];
            }
        }
        if (Object.keys(nuevo).length === 0) return;
        await this.auditService.log({
            usuarioId: actor.id,
            accion: "actualizar",
            tabla: "planificaciones_sesion",
            registroId: id,
            valorAnterior: {
                ...anterior,
                estado: antes.estado
            },
            valorNuevo: {
                ...nuevo,
                estado: despues.estado,
                edicionDePublicada: true
            }
        });
    }
    async auditar(actor, accion, id, valor) {
        await this.auditService.log({
            usuarioId: actor.id,
            accion,
            tabla: "planificaciones_sesion",
            registroId: id,
            valorNuevo: valor,
            valorAnterior: null
        });
    }
    /** Bloques del docente de lunes a viernes de la semana con el estado de cada planificación. */ async semana(actor, fechaRef) {
        const docenteId = await this.docenteDe(actor);
        const lunes = (0, _utils.lunesDe)(fechaRef);
        const viernes = (0, _utils.sumarDiasFecha)(lunes, 4);
        const [bloques, planes] = await Promise.all([
            this.repository.bloquesDeDocente(docenteId),
            this.repository.planificacionesDeDocente(docenteId, lunes, viernes)
        ]);
        const dias = bloques.filter((b)=>b.diaSemana >= 1 && b.diaSemana <= 5).map((b)=>{
            const fecha = (0, _utils.sumarDiasFecha)(lunes, b.diaSemana - 1);
            const plan = planes.find((p)=>p.horarioId === b.horarioId && p.fecha === fecha);
            return {
                fecha,
                bloque: b,
                planificacionId: plan?.id ?? null,
                titulo: plan?.titulo ?? null,
                estado: plan?.estado ?? "sin_planificar"
            };
        }).sort((a, b)=>a.fecha.localeCompare(b.fecha) || a.bloque.horaInicio.localeCompare(b.bloque.horaInicio));
        return {
            desde: lunes,
            hasta: viernes,
            bloques: dias
        };
    }
    /** Lo que se propone en una sesión nueva: datos de la anterior y el número que sigue. */ async predeterminados(actor, horarioId) {
        const docenteId = await this.docenteDe(actor);
        const ultimos = await this.repository.ultimosDatosDeDocente(docenteId);
        const bloque = horarioId ? await this.repository.bloque(horarioId) : null;
        // La numeración es por curso y grado del docente en el año
        const numero = bloque?.docenteId === docenteId ? await this.repository.ultimoNumero(docenteId, bloque.horarioId) + 1 : null;
        return {
            ...ultimos ?? {
                coordinador: null,
                unidad: null,
                acuerdos: []
            },
            numero
        };
    }
    /** Lo que pone el sistema en la cabecera, sin esperar a que la sesión se guarde. */ async cabecera(actor, fecha) {
        const docenteId = await this.docenteDe(actor);
        const [colegio, lema, periodo, docente] = await Promise.all([
            this.institucion.get().catch(()=>null),
            this.repository.lemaAnual(),
            this.repository.periodoDeFecha(fecha),
            this.repository.nombreDeDocente(docenteId)
        ]);
        return {
            lema,
            institucion: colegio?.nombre ?? "I.E.",
            docente,
            bimestre: periodo ? nombreBimestre(periodo.nombre) : null
        };
    }
    /** Matriculados de cada sección de la sesión, para ver la lista de cotejo al escribirla. */ async estudiantes(actor, horarioId, adicionales) {
        const docenteId = await this.docenteDe(actor);
        const bloque = await this.repository.bloque(horarioId);
        if (bloque?.docenteId !== docenteId) throw new _common.ForbiddenException(_constants1.MENSAJES_PLANIFICACION.OTRO_DOCENTE);
        const validas = await this.validarSecciones(adicionales, docenteId, bloque);
        const propios = await this.repository.bloquesDeDocente(docenteId);
        const secciones = [
            bloque.cursoSeccionId,
            ...validas
        ].map((id)=>({
                id,
                seccion: propios.find((b)=>b.cursoSeccionId === id)?.seccionNombre ?? bloque.seccionNombre
            }));
        const alumnos = await this.repository.estudiantesDeCursosSeccion(secciones.map((x)=>x.id));
        return secciones.sort((a, b)=>a.seccion.localeCompare(b.seccion)).map(({ id, seccion })=>({
                seccion,
                estudiantes: alumnos.filter((a)=>a.cursoSeccionId === id).map((a)=>a.nombre)
            }));
    }
    /** Todas mis planificaciones, pasadas y futuras, en un rango de fechas. */ async historial(actor, query) {
        const docenteId = await this.docenteDe(actor);
        return await this.repository.historial({
            ...rangoDe(query),
            docenteId,
            estado: query.estado
        });
    }
    async obtener(id, actor) {
        const docenteId = await this.docenteDe(actor);
        const fila = await this.cargar(id);
        if (fila.docenteId !== docenteId) throw new _common.ForbiddenException(_constants1.MENSAJES_PLANIFICACION.OTRO_DOCENTE);
        return await this.completar(fila);
    }
    /** Detalle completo; lo usan el docente y el supervisor (solo lectura). */ async completar(fila) {
        const [bloque, competencias, momentos, comentarios] = await Promise.all([
            this.repository.bloque(fila.horarioId),
            this.repository.competenciasDe(fila.id),
            this.repository.momentosDe(fila.id),
            this.repository.comentariosDe(fila.id)
        ]);
        if (!bloque) throw new _common.NotFoundException(_constants1.MENSAJES_PLANIFICACION.BLOQUE_NO_ENCONTRADO);
        return {
            ...fila,
            bloque,
            competencias,
            momentos,
            comentarios
        };
    }
    async cargar(id) {
        const fila = await this.repository.planificacion(id);
        if (!fila) throw new _common.NotFoundException(_constants1.MENSAJES_PLANIFICACION.NO_ENCONTRADA);
        return fila;
    }
    /** Crea o actualiza la planificación del bloque; siempre queda como `borrador`. */ async guardar(dto, actor) {
        const docenteId = await this.docenteDe(actor);
        const bloque = await this.bloqueDelDocente(dto.horarioId, docenteId, dto.fecha);
        await this.exigirBimestreAbierto(dto.fecha);
        const existente = await this.repository.planificacionDeBloque(dto.horarioId, dto.fecha);
        if (existente && existente.docenteId !== docenteId) {
            throw new _common.ForbiddenException(_constants1.MENSAJES_PLANIFICACION.OTRO_DOCENTE);
        }
        // Publicada o ya firmada se sigue editando, con rastro, hasta que termina la sesión.
        this.exigirSesionNoTerminada(dto.fecha, bloque.horaFin);
        if (dto.instrumentoCodigo) {
            await this.catalogos.exigirDisponible("instrumento_evaluacion", dto.instrumentoCodigo, existente?.instrumentoCodigo);
        }
        // Una publicada (o ya firmada) conserva su estado al editarla; no vuelve a borrador.
        const estado = existente?.estado ?? "borrador";
        const antes = existente && existente.estado !== "borrador" ? await this.completar(existente) : null;
        const datos = await this.armarDatos(dto, docenteId, bloque, estado, existente?.copiadaDeId ?? null);
        const id = await this.repository.guardar(datos, existente?.id ?? null);
        if (antes) {
            await this.auditarEdicionPublicada(actor, id, antes);
        } else {
            await this.auditar(actor, existente ? "actualizar" : "crear", id, {
                horarioId: dto.horarioId,
                fecha: dto.fecha,
                estado
            });
        }
        return {
            mensaje: _constants1.MENSAJES_PLANIFICACION.GUARDADA,
            planificacion: await this.completar(await this.cargar(id))
        };
    }
    async marcarLista(id, actor) {
        const docenteId = await this.docenteDe(actor);
        const fila = await this.cargar(id);
        if (fila.docenteId !== docenteId) throw new _common.ForbiddenException(_constants1.MENSAJES_PLANIFICACION.OTRO_DOCENTE);
        const completa = await this.completar(fila);
        this.exigirSesionNoTerminada(fila.fecha, completa.bloque.horaFin);
        await this.exigirBimestreAbierto(fila.fecha);
        const faltas = (0, _utils.faltantesParaLista)({
            ...completa
        }, (0, _utils.duracionBloqueMin)(completa.bloque.horaInicio, completa.bloque.horaFin));
        if (faltas.length > 0) throw new _common.BadRequestException(faltas);
        // Ya firmada (ejecutada) queda como está: la publicación solo sube un borrador.
        if (fila.estado === "borrador") {
            await this.repository.cambiarEstado(id, "lista");
            await this.auditar(actor, "actualizar", id, {
                estado: "lista"
            });
            await this.avisarSupervisores(completa, actor.id);
        }
        return {
            mensaje: _constants1.MENSAJES_PLANIFICACION.LISTA,
            planificacion: await this.completar(await this.cargar(id))
        };
    }
    /** Avisa a Dirección y Subdirección cuando el docente publica su planificación. */ async avisarSupervisores(plan, actorUsuarioId) {
        if (!this.notificaciones) return;
        try {
            const destinatarios = (await this.repository.usuariosConRol(_constants1.ROLES_SUPERVISION_PLANIFICACION)).filter((uid)=>uid !== actorUsuarioId);
            if (destinatarios.length === 0) return;
            const mensaje = `${plan.docenteNombre} publicó la sesión «${plan.titulo}» (${plan.bloque.cursoNombre} – ${plan.bloque.gradoNumero}.° ${plan.bloque.seccionNombre}, ${plan.fecha}).`.slice(0, 500);
            for (const usuarioId of destinatarios){
                await this.notificaciones.enviar({
                    usuarioId,
                    titulo: "Planificación de sesión publicada",
                    mensaje,
                    tipo: "informacion",
                    enlaceUrl: `${_constants.MENU_SESIONES_HOY}/planificacion/${plan.id}`
                });
            }
        } catch (error) {
            this.logger.warn(`No se pudo notificar la publicación a los supervisores: ${error.message}`);
        }
    }
    /** Copia la planificación a otros bloques de la misma área (de cualquier grado), o a otra fecha; quedan en borrador. */ async copiar(id, dto, actor) {
        if (dto.destinos.length === 0) throw new _common.BadRequestException(_constants1.MENSAJES_PLANIFICACION.COPIA_SIN_DESTINOS);
        const docenteId = await this.docenteDe(actor);
        const origen = await this.cargar(id);
        if (origen.docenteId !== docenteId) throw new _common.ForbiddenException(_constants1.MENSAJES_PLANIFICACION.OTRO_DOCENTE);
        const bloqueOrigen = await this.repository.bloque(origen.horarioId);
        const competencias = await this.repository.competenciasDe(id);
        const momentos = await this.repository.momentosDe(id);
        for (const destino of dto.destinos){
            const bloque = await this.bloqueDelDocente(destino.horarioId, docenteId, destino.fecha);
            if (bloqueOrigen && bloque.areaCurricular !== bloqueOrigen.areaCurricular) {
                throw new _common.BadRequestException(_constants1.MENSAJES_PLANIFICACION.COPIA_OTRA_AREA);
            }
            await this.exigirBimestreAbierto(destino.fecha);
            const existente = await this.repository.planificacionDeBloque(destino.horarioId, destino.fecha);
            if (existente?.estado === "ejecutada") throw new _common.ConflictException(_constants1.MENSAJES_PLANIFICACION.YA_EJECUTADA);
            const datos = {
                docenteId,
                cursoSeccionId: bloque.cursoSeccionId,
                horarioId: destino.horarioId,
                fecha: destino.fecha,
                numero: origen.numero,
                unidad: origen.unidad,
                titulo: origen.titulo,
                proposito: origen.proposito,
                evidencia: origen.evidencia,
                criterios: origen.criterios,
                criteriosDescripcion: origen.criteriosDescripcion,
                finalidad: origen.finalidad,
                instrumentoCodigo: origen.instrumentoCodigo,
                competenciasTransversales: origen.competenciasTransversales,
                enfoques: origen.enfoques,
                materiales: origen.materiales,
                referencias: origen.referencias,
                producto: origen.producto,
                coordinador: origen.coordinador,
                acuerdos: origen.acuerdos,
                mapaVisual: origen.mapaVisual,
                mapaVisualTitulo: origen.mapaVisualTitulo,
                autoguardado: origen.autoguardado,
                seccionesAdicionales: (origen.seccionesAdicionales ?? []).filter((s)=>s !== bloque.cursoSeccionId),
                estado: "borrador",
                copiadaDeId: id,
                competencias: competencias.map(({ orden: _orden, ...c })=>c),
                momentos
            };
            const nuevoId = await this.repository.guardar(datos, existente?.id ?? null);
            await this.auditar(actor, existente ? "actualizar" : "crear", nuevoId, {
                copiadaDe: id
            });
        }
        return {
            mensaje: _constants1.MENSAJES_PLANIFICACION.COPIA_HECHA(dto.destinos.length)
        };
    }
    /** Vista previa del documento con el modelo del colegio (HU4). */ async documento(id, actor) {
        const completa = await this.obtener(id, actor);
        return await this.armarDocumento(completa);
    }
    async documentoPdf(id, actor) {
        const doc = await this.documento(id, actor);
        return await (0, _utils.generarSesionPdf)(doc);
    }
    async documentoDocx(id, actor) {
        const doc = await this.documento(id, actor);
        if (doc.borrador) throw new _common.BadRequestException(_constants1.MENSAJES_PLANIFICACION.WORD_SOLO_LISTA);
        return await (0, _utils.generarSesionDocx)(doc);
    }
    async armarDocumento(p) {
        const [colegio, lema, periodo, propios, opciones, transversales, enfoques] = await Promise.all([
            this.institucion.get().catch(()=>null),
            this.repository.lemaAnual(),
            this.repository.periodoDeFecha(p.fecha),
            this.repository.bloquesDeDocente(p.docenteId),
            this.repository.opciones("instrumento_evaluacion"),
            this.repository.competenciasPorIds(p.competenciasTransversales.map((t)=>t.competenciaId)),
            this.repository.enfoques()
        ]);
        // La sección del bloque y las adicionales, con la fecha en que cada una tiene clase esa semana
        const adicionales = propios.filter((b)=>p.seccionesAdicionales.includes(b.cursoSeccionId) && mismoCurso(b, p.bloque));
        const secciones = [
            ...new Map([
                p.bloque,
                ...adicionales
            ].map((b)=>[
                    b.cursoSeccionId,
                    b.seccionNombre
                ])).entries()
        ].sort((a, b)=>a[1].localeCompare(b[1]));
        const lunes = (0, _utils.lunesDe)(p.fecha);
        const fechas = [
            p.fecha,
            ...adicionales.map((b)=>(0, _utils.sumarDiasFecha)(lunes, b.diaSemana - 1))
        ];
        fechas.sort();
        const instrumento = opciones.find((o)=>o.codigo === p.instrumentoCodigo)?.nombre ?? p.instrumentoCodigo;
        const alumnos = esListaDeCotejo(p.instrumentoCodigo) ? await this.repository.estudiantesDeCursosSeccion(secciones.map(([id])=>id)) : [];
        const materiales = p.materiales;
        return {
            lema,
            institucion: colegio?.nombre ?? "I.E.",
            docente: p.docenteNombre,
            coordinador: p.coordinador,
            area: p.bloque.cursoNombre,
            bimestre: periodo ? nombreBimestre(periodo.nombre) : null,
            unidad: p.unidad,
            nivelGrado: nivelGrado(p.bloque.gradoNombre),
            fechaInicio: fechas[0],
            fechaFin: fechas[fechas.length - 1],
            secciones: secciones.map(([, nombre])=>nombre),
            duracionMin: (0, _utils.duracionBloqueMin)(p.bloque.horaInicio, p.bloque.horaFin),
            numero: p.numero,
            titulo: p.titulo,
            proposito: p.proposito,
            competencias: p.competencias,
            enfoques: p.enfoques.map((e)=>({
                    enfoque: enfoques.find((x)=>x.id === e.enfoqueId)?.nombre ?? "—",
                    valores: e.valores,
                    acciones: e.acciones
                })),
            transversales: p.competenciasTransversales.map((t)=>({
                    competencia: transversales.find((x)=>x.id === t.competenciaId)?.nombre ?? "—",
                    capacidades: t.capacidades,
                    actividad: t.desempeno ?? null
                })),
            momentos: p.momentos,
            mapaVisual: p.mapaVisual,
            mapaVisualTitulo: p.mapaVisualTitulo,
            ...(0, _vinetasutil.separarCriterios)(p.criterios, p.criteriosDescripcion),
            finalidad: p.finalidad,
            evidencia: p.evidencia && (0, _vinetasutil.separarVinetas)([
                p.evidencia
            ]).join("\n"),
            producto: p.producto,
            instrumento,
            acuerdos: (0, _vinetasutil.separarVinetas)(p.acuerdos),
            materiales: {
                // Lo escrito con el formato anterior (impresos, manipulativos, digitales) se conserva aquí
                recursos: [
                    ...materiales.impresos ?? [],
                    ...materiales.manipulativos ?? [],
                    ...materiales.digitales ?? [],
                    ...materiales.recursos ?? []
                ],
                comunidad: materiales.comunidad ?? []
            },
            listasCotejo: esListaDeCotejo(p.instrumentoCodigo) && p.criterios.length > 0 ? secciones.map(([id, seccion])=>({
                    seccion,
                    estudiantes: alumnos.filter((a)=>a.cursoSeccionId === id).map((a)=>a.nombre)
                })) : [],
            borrador: p.estado === "borrador"
        };
    }
    /**
   * Se llama al firmar el ingreso en el kiosko (RF-011 V4): la planificación `lista` o `borrador`
   * del bloque pasa a `ejecutada`, queda ligada a la sesión y ya no se edita.
   */ async vincularConSesion(sesionId) {
        const sesion = await this.repository.sesion(sesionId);
        if (!sesion) return;
        const plan = await this.repository.planificacionDeBloque(sesion.horarioId, sesion.fecha);
        if (!plan || plan.estado === "ejecutada") return;
        await this.repository.cambiarEstado(plan.id, "ejecutada", sesionId);
    }
    /** Título de la planificación del bloque de la sesión: sirve de tema si el docente no lo escribe. */ async tituloDeSesion(sesionId) {
        const sesion = await this.repository.sesion(sesionId);
        if (!sesion) return null;
        const plan = await this.repository.planificacionDeBloque(sesion.horarioId, sesion.fecha);
        return plan && plan.docenteId === sesion.docenteId ? plan.titulo : null;
    }
    // ─── Reglas auxiliares ────────────────────────────────────────────────────
    async bloqueDelDocente(horarioId, docenteId, fecha) {
        const bloque = await this.repository.bloque(horarioId);
        if (!bloque) throw new _common.NotFoundException(_constants1.MENSAJES_PLANIFICACION.BLOQUE_NO_ENCONTRADO);
        if (bloque.docenteId !== docenteId) throw new _common.ForbiddenException(_constants1.MENSAJES_PLANIFICACION.OTRO_DOCENTE);
        if ((0, _utils.diaSemanaIso)(fecha) !== bloque.diaSemana) {
            throw new _common.BadRequestException(_constants1.MENSAJES_PLANIFICACION.DIA_NO_COINCIDE);
        }
        return bloque;
    }
    /** Solo valen otras secciones que el docente tenga en el mismo curso y grado. */ async validarSecciones(ids, docenteId, bloque) {
        const pedidas = [
            ...new Set(ids)
        ].filter((id)=>id !== bloque.cursoSeccionId);
        if (pedidas.length === 0) return [];
        const propios = await this.repository.bloquesDeDocente(docenteId);
        const validas = new Set(propios.filter((b)=>mismoCurso(b, bloque)).map((b)=>b.cursoSeccionId));
        if (pedidas.some((id)=>!validas.has(id))) {
            throw new _common.BadRequestException(_constants1.MENSAJES_PLANIFICACION.SECCION_NO_VALIDA);
        }
        return pedidas;
    }
    async exigirBimestreAbierto(fecha) {
        const periodo = await this.repository.periodoDeFecha(fecha);
        if (!periodo) throw new _common.BadRequestException(_constants1.MENSAJES_PLANIFICACION.FECHA_SIN_BIMESTRE);
        if (periodo.estado === "cerrado") throw new _common.ForbiddenException(_constants1.MENSAJES_PLANIFICACION.BIMESTRE_CERRADO);
    }
    async armarDatos(dto, docenteId, bloque, estado, copiadaDeId) {
        const momentos = dto.momentos ?? [];
        if ((0, _utils.hayMomentosRepetidos)(momentos)) throw new _common.BadRequestException(_constants1.MENSAJES_PLANIFICACION.MOMENTOS_REPETIDOS);
        const compDto = dto.competencias ?? [];
        const idsComp = [
            ...new Set([
                ...compDto.map((c)=>c.competenciaId),
                ...(dto.competenciasTransversales ?? []).map((t)=>t.competenciaId)
            ])
        ];
        const catalogo = await this.repository.competenciasPorIds(idsComp);
        for (const id of idsComp){
            if (!catalogo.some((c)=>c.id === id)) {
                throw new _common.BadRequestException(_constants1.MENSAJES_PLANIFICACION.COMPETENCIA_NO_ENCONTRADA);
            }
        }
        for (const c of compDto){
            const x = catalogo.find((k)=>k.id === c.competenciaId);
            if (x.tipo !== "area" || x.areaCodigo !== bloque.areaCurricular) {
                throw new _common.BadRequestException(_constants1.MENSAJES_PLANIFICACION.COMPETENCIA_OTRA_AREA);
            }
        }
        for (const t of dto.competenciasTransversales ?? []){
            if (catalogo.find((k)=>k.id === t.competenciaId).tipo !== "transversal") {
                throw new _common.BadRequestException(_constants1.MENSAJES_PLANIFICACION.COMPETENCIA_OTRA_AREA);
            }
        }
        const idsDesempeno = compDto.flatMap((c)=>c.desempenos.flatMap((d)=>d.desempenoId ? [
                    d.desempenoId
                ] : []));
        const bases = await this.repository.desempenosPorIds(idsDesempeno);
        for (const id of idsDesempeno){
            if (!bases.some((b)=>b.id === id)) {
                throw new _common.BadRequestException(_constants1.MENSAJES_PLANIFICACION.DESEMPENO_NO_ENCONTRADO);
            }
        }
        const seccionesAdicionales = await this.validarSecciones(dto.seccionesAdicionales ?? [], docenteId, bloque);
        return {
            docenteId,
            cursoSeccionId: bloque.cursoSeccionId,
            horarioId: dto.horarioId,
            fecha: dto.fecha,
            numero: dto.numero ?? null,
            unidad: dto.unidad?.trim() || null,
            titulo: dto.titulo.trim(),
            proposito: dto.proposito?.trim() || null,
            evidencia: dto.evidencia?.trim() || null,
            ...(0, _utils.criteriosConDescripcion)(dto.criterios, dto.criteriosDescripcion),
            finalidad: dto.finalidad?.trim() || null,
            instrumentoCodigo: dto.instrumentoCodigo ?? null,
            competenciasTransversales: dto.competenciasTransversales ?? [],
            enfoques: dto.enfoques ?? [],
            materiales: {
                ...dto.materiales ?? {}
            },
            referencias: (dto.referencias ?? []).map((r)=>r.trim()).filter(Boolean),
            producto: dto.producto?.trim() || null,
            coordinador: dto.coordinador?.trim() || null,
            acuerdos: (dto.acuerdos ?? []).map((a)=>a.trim()).filter(Boolean),
            mapaVisualTitulo: dto.mapaVisualTitulo?.trim() || null,
            autoguardado: dto.autoguardado ?? true,
            mapaVisual: (dto.mapaVisual ?? []).map((c)=>({
                    concepto: c.concepto.trim(),
                    definicion: c.definicion.trim()
                })).filter((c)=>c.concepto || c.definicion),
            seccionesAdicionales,
            estado,
            copiadaDeId,
            competencias: compDto.map((c)=>({
                    competenciaId: c.competenciaId,
                    competenciaTexto: catalogo.find((k)=>k.id === c.competenciaId).nombre,
                    capacidades: c.capacidades,
                    desempenos: c.desempenos.map((d)=>({
                            desempenoId: d.desempenoId ?? null,
                            base: d.desempenoId ? bases.find((b)=>b.id === d.desempenoId)?.texto ?? null : null,
                            texto: d.texto.trim()
                        })),
                    campoTematico: c.campoTematico?.trim() || null
                })),
            momentos: momentos.map((m)=>({
                    momento: m.momento,
                    actividades: m.actividades?.trim() || null,
                    minutos: m.minutos ?? null
                }))
        };
    }
    constructor(repository, auditService, institucion, catalogos, notificaciones){
        this.repository = repository;
        this.auditService = auditService;
        this.institucion = institucion;
        this.catalogos = catalogos;
        this.notificaciones = notificaciones;
        this.logger = new _common.Logger(PlanificacionSesionesService.name);
    }
};
PlanificacionSesionesService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(4, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.PlanificacionSesionesRepository === "undefined" ? Object : _repositories.PlanificacionSesionesRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService,
        typeof _institucionservice.InstitucionService === "undefined" ? Object : _institucionservice.InstitucionService,
        typeof _catalogosservice.CatalogosService === "undefined" ? Object : _catalogosservice.CatalogosService,
        typeof _notificacionesservice.NotificacionesService === "undefined" ? Object : _notificacionesservice.NotificacionesService
    ])
], PlanificacionSesionesService);
const mismoCurso = (a, b)=>a.cursoNombre === b.cursoNombre && a.gradoNumero === b.gradoNumero;
/** Por código: el nombre se puede cambiar en las tablas del sistema (RF-026). */ const esListaDeCotejo = (codigo)=>codigo === _constants1.CODIGO_LISTA_COTEJO;
/** El periodo puede llamarse solo «IV»: el documento dice «IV Bimestre». */ const nombreBimestre = (nombre)=>/bimestre/i.test(nombre) ? nombre : `${nombre} Bimestre`;
/** «1.° de secundaria» ya dice el nivel: no se repite. */ const nivelGrado = (grado)=>`Secundaria - ${grado.replace(/\s*de secundaria$/i, "")}`;
function rangoDe(query) {
    const hoy = (0, _marcacionreglasutil.ahoraEnColegio)().fecha;
    return {
        desde: query.desde ?? (0, _utils.sumarDiasFecha)(hoy, -60),
        hasta: query.hasta ?? (0, _utils.sumarDiasFecha)(hoy, 30)
    };
}

//# sourceMappingURL=planificacion-sesiones.service.js.map