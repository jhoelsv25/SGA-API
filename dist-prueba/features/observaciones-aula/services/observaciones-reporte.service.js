"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ObservacionesReporteService", {
    enumerable: true,
    get: function() {
        return ObservacionesReporteService;
    }
});
const _common = require("@nestjs/common");
const _aniolectivo = require("../../../common/anio-lectivo");
const _reporteexcelbuilder = require("../../../common/excel/reporte-excel.builder");
const _institucionservice = require("../../institucion/institucion.service");
const _constants = require("../constants");
const _utils = require("../utils");
const _observacionescomunservice = require("./observaciones-comun.service");
const _observacionesprogramacionservice = require("./observaciones-programacion.service");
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
let ObservacionesReporteService = class ObservacionesReporteService {
    get repo() {
        return this.comun.repository;
    }
    async anioDe(anioAcademicoId) {
        const id = anioAcademicoId ?? this.anioLectivo.id() ?? await this.repo.anioEnCurso();
        if (!id) throw new _common.BadRequestException(_constants.MENSAJES_OBSERVACION.SIN_ANIO);
        return id;
    }
    /** Cada observación calificada del docente y cómo cambió cada desempeño respecto a la anterior. */ async historialDocente(docenteId, actor, anioAcademicoId) {
        const docente = await this.repo.obtenerDocente(docenteId);
        if (!docente) throw new _common.BadRequestException(_constants.MENSAJES_OBSERVACION.DOCENTE_NO_ENCONTRADO);
        if (docente.personaId === actor.personaId) {
            throw new _common.ForbiddenException(_constants.MENSAJES_OBSERVACION.NO_TIENE_PERMISO);
        }
        const anio = await this.anioDe(anioAcademicoId);
        const filas = (await this.repo.calificacionesDelAnio(anio)).filter((f)=>f.docenteId === docenteId);
        if (filas.length === 0) {
            return {
                docenteId,
                observaciones: [],
                mensaje: _constants.MENSAJES_OBSERVACION.SIN_OBSERVACIONES
            };
        }
        const porObservacion = new Map();
        for (const f of filas){
            const actual = porObservacion.get(f.observacionId) ?? {
                observacionId: f.observacionId,
                fecha: f.fecha,
                observador: f.observadorNombre,
                niveles: {}
            };
            actual.niveles[f.desempeno] = f.nivel;
            porObservacion.set(f.observacionId, actual);
        }
        const ordenadas = [
            ...porObservacion.values()
        ].sort((a, b)=>a.fecha.localeCompare(b.fecha));
        const observaciones = ordenadas.map((o, i)=>{
            const anterior = i > 0 ? ordenadas[i - 1] : null;
            const evolucion = {};
            for (const [desempeno, nivel] of Object.entries(o.niveles)){
                const previo = anterior?.niveles[Number(desempeno)];
                evolucion[Number(desempeno)] = previo ? (0, _utils.evolucionDeNivel)(previo, nivel) : null;
            }
            return {
                ...o,
                evolucion
            };
        });
        return {
            docenteId,
            observaciones
        };
    }
    /** Último nivel vigente de cada desempeño por docente, con la cobertura del cronograma. */ async matriz(query) {
        const anio = await this.anioDe(query.anioAcademicoId);
        const [docentes, filas, cobertura] = await Promise.all([
            this.repo.docentesActivos(),
            this.repo.calificacionesDelAnio(anio),
            this.programacion.cronograma(anio)
        ]);
        const matriz = docentes.map((d)=>{
            const niveles = {
                1: null,
                2: null,
                3: null,
                4: null,
                5: null
            };
            // Las filas vienen por fecha ascendente: la última de cada desempeño es la vigente.
            for (const f of filas.filter((x)=>x.docenteId === d.id)){
                niveles[f.desempeno] = {
                    nivel: f.nivel,
                    fecha: f.fecha
                };
            }
            return {
                docenteId: d.id,
                docenteNombre: d.nombre,
                niveles
            };
        });
        const filtradas = matriz.filter((fila)=>{
            const desempenos = query.desempeno ? [
                query.desempeno
            ] : [
                1,
                2,
                3,
                4,
                5
            ];
            const celdas = desempenos.map((n)=>fila.niveles[n]);
            if (query.nivel) return celdas.some((c)=>c?.nivel === query.nivel);
            return query.desempeno ? celdas.some((c)=>c !== null) : true;
        });
        return {
            anioAcademicoId: anio,
            matriz: filtradas,
            cobertura
        };
    }
    async matrizExcel(query, generadoPor) {
        const { matriz, cobertura } = await this.matriz(query);
        const institucion = await this.institucion.get().catch(()=>null);
        const columnas = [
            {
                header: "Docente",
                key: "docente",
                ancho: 34,
                requerido: true
            },
            ...[
                1,
                2,
                3,
                4,
                5
            ].flatMap((n)=>[
                    {
                        header: `Desempeño ${n}`,
                        key: `d${n}`,
                        ancho: 14
                    },
                    {
                        header: `Fecha desempeño ${n}`,
                        key: `f${n}`,
                        ancho: 14
                    }
                ])
        ];
        const celda = (c)=>c ? _constants.NIVEL_ROMANO[c.nivel] : "Sin observar";
        return (0, _reporteexcelbuilder.generarReporteExcel)({
            titulo: "Observaciones de aula — matriz por desempeño",
            modulo: "observaciones-aula",
            columnas,
            filas: matriz.map((fila)=>({
                    docente: fila.docenteNombre,
                    ...Object.fromEntries([
                        1,
                        2,
                        3,
                        4,
                        5
                    ].flatMap((n)=>[
                            [
                                `d${n}`,
                                celda(fila.niveles[n])
                            ],
                            [
                                `f${n}`,
                                fila.niveles[n]?.fecha ?? ""
                            ]
                        ]))
                })),
            hojasExtra: [
                {
                    nombre: "Cobertura",
                    columnas: [
                        {
                            header: "Docente",
                            key: "docente",
                            ancho: 34
                        },
                        {
                            header: "Realizadas",
                            key: "realizadas",
                            ancho: 12,
                            tipo: "numero"
                        },
                        {
                            header: "Programadas",
                            key: "programadas",
                            ancho: 12,
                            tipo: "numero"
                        },
                        {
                            header: "Meta",
                            key: "meta",
                            ancho: 10,
                            tipo: "numero"
                        },
                        {
                            header: "Faltan para la meta",
                            key: "faltan",
                            ancho: 18,
                            tipo: "numero"
                        }
                    ],
                    filas: cobertura.docentes.map((d)=>({
                            docente: d.docenteNombre,
                            realizadas: d.realizadas,
                            programadas: d.programadas,
                            meta: d.meta,
                            faltan: d.faltanParaMeta
                        }))
                }
            ],
            filtros: {
                Nivel: query.nivel ? _constants.NIVEL_ROMANO[query.nivel] : undefined,
                Desempeño: query.desempeno ? String(query.desempeno) : undefined,
                Cobertura: `${cobertura.total.realizadas} de ${cobertura.total.meta} (${cobertura.total.porcentaje} %)`
            },
            generadoPor,
            institucion: institucion?.nombre ?? "I.E."
        });
    }
    /** Protocolo de retroalimentación para imprimir y firmar. La descarga queda en la bitácora. */ async protocoloPdf(id, actor) {
        const obs = await this.comun.cargar(id);
        if (actor.personaId === obs.docentePersonaId) {
            throw new _common.ForbiddenException(_constants.MENSAJES_OBSERVACION.NO_TIENE_PERMISO);
        }
        if (obs.estado !== "retroalimentada") {
            throw new _common.BadRequestException(_constants.MENSAJES_OBSERVACION.SOLO_RETROALIMENTADA);
        }
        const [instrumento, notas, califs, compromisos, colegio] = await Promise.all([
            this.repo.instrumento(obs.instrumentoId),
            this.repo.notas(id),
            this.repo.calificacionesVigentes(id),
            this.repo.compromisosVigentes(id),
            this.institucion.get().catch(()=>null)
        ]);
        const contenido = instrumento?.contenido ?? {
            desempenos: []
        };
        const pdf = await (0, _utils.generarProtocoloPdf)({
            colegio: {
                nombre: colegio?.nombre ?? "I.E.",
                codigoModular: colegio?.codigoModular,
                ugel: colegio?.ugel,
                dre: colegio?.dre
            },
            docente: {
                nombre: obs.docenteNombre,
                documento: obs.docenteDocumento
            },
            curso: {
                curso: obs.cursoNombre,
                grado: obs.gradoNombre,
                seccion: obs.seccionNombre
            },
            visita: {
                fecha: obs.fecha,
                horaInicio: obs.horaInicioReal,
                horaFin: obs.horaFinReal,
                minutos: obs.minutosTotales,
                estudiantes: obs.estudiantesPresentes,
                observador: obs.observadorNombre,
                instrumento: instrumento?.nombre ?? ""
            },
            reunion: {
                fecha: obs.retroFecha,
                horaInicio: obs.retroHoraInicio,
                horaFin: obs.retroHoraFin,
                resumen: obs.retroResumen
            },
            desempenos: contenido.desempenos.map((d)=>{
                const c = califs.find((x)=>x.desempeno === d.numero);
                const nivel = c?.nivel ?? 1;
                return {
                    numero: d.numero,
                    nombre: d.nombre,
                    nivelRomano: _constants.NIVEL_ROMANO[nivel],
                    nivelNombre: _constants.NIVEL_NOMBRE[nivel],
                    fundamento: c?.fundamento ?? "",
                    notas: notas.filter((n)=>n.desempeno === d.numero).map((n)=>n.texto)
                };
            }),
            compromisos: compromisos.map((c)=>({
                    desempeno: c.desempeno,
                    descripcion: c.descripcion,
                    fechaRevision: c.fechaRevision
                }))
        });
        await this.comun.auditar(actor, "crear", "observaciones_aula", id, {
            accion: "descarga_protocolo_pdf"
        });
        return pdf;
    }
    /**
   * Resumen de solo lectura de la última observación retroalimentada del docente en el bimestre,
   * para el consolidado (RF-013). No cambia los totales ni la decisión.
   */ async resumenParaConsolidado(docenteId, periodoId, actor) {
        if (actor.role === "Docente") {
            const propio = await this.repo.obtenerDocenteDePersona(actor.personaId);
            if (!propio || propio.id !== docenteId) {
                throw new _common.ForbiddenException(_constants.MENSAJES_OBSERVACION.NO_TIENE_PERMISO);
            }
        }
        const ultima = await this.repo.ultimaRetroalimentadaDelPeriodo(docenteId, periodoId);
        if (!ultima) return {
            observacion: null
        };
        const califs = await this.repo.calificacionesVigentes(ultima.id);
        return {
            observacion: {
                observacionId: ultima.id,
                fecha: ultima.fecha,
                niveles: califs.map((c)=>({
                        desempeno: c.desempeno,
                        nivel: c.nivel,
                        nivelRomano: _constants.NIVEL_ROMANO[c.nivel]
                    }))
            }
        };
    }
    constructor(comun, programacion, institucion, anioLectivo){
        this.comun = comun;
        this.programacion = programacion;
        this.institucion = institucion;
        this.anioLectivo = anioLectivo;
    }
};
ObservacionesReporteService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _observacionescomunservice.ObservacionesComunService === "undefined" ? Object : _observacionescomunservice.ObservacionesComunService,
        typeof _observacionesprogramacionservice.ObservacionesProgramacionService === "undefined" ? Object : _observacionesprogramacionservice.ObservacionesProgramacionService,
        typeof _institucionservice.InstitucionService === "undefined" ? Object : _institucionservice.InstitucionService,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls
    ])
], ObservacionesReporteService);

//# sourceMappingURL=observaciones-reporte.service.js.map