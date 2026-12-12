"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ExportacionAsistenciaService", {
    enumerable: true,
    get: function() {
        return ExportacionAsistenciaService;
    }
});
const _common = require("@nestjs/common");
const _aniolectivo = require("../../../common/anio-lectivo");
const _reporteexcelbuilder = require("../../../common/excel/reporte-excel.builder");
const _aniosservice = require("../../anio-escolar/anios.service");
const _asistenciaclaseservice = require("../../asistencia-clase/asistencia-clase.service");
const _docentesservice = require("../../docentes/docentes.service");
const _institucionservice = require("../../institucion/institucion.service");
const _marcacionesservice = require("../../marcaciones/services/marcaciones.service");
const _seccionesservice = require("../../secciones/secciones.service");
const _exportacionbasehelper = require("./exportacion-base.helper");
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
let ExportacionAsistenciaService = class ExportacionAsistenciaService {
    /** Reporte Excel de asistencia / marcaciones filtrado por bimestre o rango de fechas. */ async marcacionesExcel(q, user) {
        if (!this.marcaciones) throw new _common.BadRequestException("Servicio de marcaciones no disponible.");
        const { anio, fechaDesde, fechaHasta, etiquetaPeriodo } = await this.ctx.resolverRangoFechas(q, "Indique un período o un rango de fechas (desde y hasta) para exportar asistencia.");
        const data = await (0, _reporteexcelbuilder.obtenerTodasLasFilas)((cursor, limit)=>this.marcaciones.reporte({
                desde: fechaDesde,
                hasta: fechaHasta,
                seccionId: q.seccionId,
                personaId: q.personaId,
                tipoPersona: q.tipoPersona,
                cursor,
                limit
            }));
        const filas = data.map((m)=>({
                fecha: m.fechaHora.slice(0, 10),
                hora: m.fechaHora.slice(11, 19),
                nombreCompleto: m.nombreCompleto,
                tipoPersona: m.tipoPersona,
                tipo: m.tipo,
                origen: m.origen,
                resultado: m.resultado,
                minutosTardanza: m.minutosTardanza,
                justificada: (0, _exportacionbasehelper.siNo)(m.justificada),
                motivoJustificacion: m.motivoJustificacion,
                observacion: m.observacion
            }));
        return this.ctx.generar(user, "marcaciones", "Reporte de asistencia y marcaciones", _exportacionbasehelper.COLUMNAS_MARCACIONES, filas, {
            Período: etiquetaPeriodo,
            Desde: fechaDesde,
            Hasta: fechaHasta,
            "Tipo de persona": q.tipoPersona
        }, {
            anioAcademico: anio ? String(anio.anio) : undefined
        });
    }
    /** Asistencia consolidada (al colegio y por curso) de una sección, un grado o todo el colegio. */ async asistenciaSeccionExcel(q, user) {
        if (!this.asistenciaClase) {
            throw new _common.BadRequestException("Servicio de asistencia en clase no disponible.");
        }
        const { anio, fechaDesde, fechaHasta, etiquetaPeriodo } = await this.ctx.resolverRangoFechas(q, "Indique un período o un rango de fechas (desde y hasta) para exportar asistencia.");
        let seccionIds = [];
        let etiquetaGrado;
        if (q.seccionId) {
            seccionIds = [
                q.seccionId
            ];
        } else if (this.secciones) {
            const lista = await this.secciones.findAll({
                gradoId: q.gradoId,
                estado: "activa"
            });
            seccionIds = lista.map((s)=>s.id);
            if (q.gradoId) etiquetaGrado = lista[0]?.gradoNombre;
        }
        if (seccionIds.length === 0) {
            throw new _common.BadRequestException("No se encontraron secciones activas para exportar la asistencia.");
        }
        const filas = [];
        let rangoDesde = fechaDesde;
        let rangoHasta = fechaHasta;
        for (const seccionId of seccionIds){
            const res = await this.asistenciaClase.consultarSeccion(seccionId, {
                desde: fechaDesde,
                hasta: fechaHasta
            }, user);
            rangoDesde = rangoDesde ?? res.desde;
            rangoHasta = rangoHasta ?? res.hasta;
            for (const est of res.estudiantes){
                filas.push({
                    seccion: res.seccionNombre,
                    estudiante: est.nombreCompleto,
                    diasConClases: res.diasConClases,
                    faltasColegio: est.faltasColegio,
                    tardanzasColegio: est.tardanzasColegio,
                    presentesClase: est.clases.presentes,
                    tardanzasClase: est.clases.tardanzas,
                    faltasClase: est.clases.faltas,
                    faltasJustificadas: est.clases.faltasJustificadas
                });
            }
        }
        const columnas = [
            (0, _exportacionbasehelper.columna)("Sección", "seccion", 16, "texto", true),
            (0, _exportacionbasehelper.columna)("Estudiante", "estudiante", 36, "texto", true),
            (0, _exportacionbasehelper.columna)("Días con clases", "diasConClases", 16, "numero"),
            (0, _exportacionbasehelper.columna)("Faltas al colegio", "faltasColegio", 18, "numero", true),
            (0, _exportacionbasehelper.columna)("Tardanzas al colegio", "tardanzasColegio", 20, "numero"),
            (0, _exportacionbasehelper.columna)("Presentes en clase", "presentesClase", 18, "numero"),
            (0, _exportacionbasehelper.columna)("Tardanzas en clase", "tardanzasClase", 18, "numero"),
            (0, _exportacionbasehelper.columna)("Faltas en clase", "faltasClase", 16, "numero", true),
            (0, _exportacionbasehelper.columna)("Faltas justificadas", "faltasJustificadas", 18, "numero")
        ];
        return this.ctx.generar(user, "asistencia-seccion", "Asistencia consolidada por sección", columnas, filas, {
            Período: etiquetaPeriodo,
            Grado: etiquetaGrado,
            Desde: rangoDesde,
            Hasta: rangoHasta
        }, {
            anioAcademico: anio ? String(anio.anio) : undefined
        });
    }
    /** Asistencia consolidada de docentes y personal administrativo (resumen + detalle de marcaciones). */ async asistenciaPersonalExcel(q, user) {
        if (!this.marcaciones) throw new _common.BadRequestException("Servicio de marcaciones no disponible.");
        const { anio, fechaDesde, fechaHasta, etiquetaPeriodo } = await this.ctx.resolverRangoFechas(q, "Indique un período o un rango de fechas (desde y hasta) para exportar asistencia del personal.");
        const diasLaborables = (0, _exportacionbasehelper.contarDiasLaborables)(fechaDesde, fechaHasta);
        const incluirDocentes = !q.tipoPersona || q.tipoPersona === "docentes";
        const incluirAdmins = !q.tipoPersona || q.tipoPersona === "administrativos";
        const marcacionesPersonal = [
            ...incluirDocentes ? await (0, _reporteexcelbuilder.obtenerTodasLasFilas)((cursor, limit)=>this.marcaciones.reporte({
                    desde: fechaDesde,
                    hasta: fechaHasta,
                    tipoPersona: "docentes",
                    cursor,
                    limit
                })) : [],
            ...incluirAdmins ? await (0, _reporteexcelbuilder.obtenerTodasLasFilas)((cursor, limit)=>this.marcaciones.reporte({
                    desde: fechaDesde,
                    hasta: fechaHasta,
                    tipoPersona: "administrativos",
                    cursor,
                    limit
                })) : []
        ];
        const mapa = new Map();
        if (incluirDocentes) {
            const docentesActivos = await (0, _reporteexcelbuilder.obtenerTodasLasFilas)((cursor, limit)=>this.docentes.findAll({
                    estado: "activo",
                    cursor,
                    limit
                }));
            for (const d of docentesActivos){
                const apellidos = [
                    d.persona.apellidoPaterno,
                    d.persona.apellidoMaterno
                ].filter(Boolean).join(" ");
                const nombreCompleto = `${apellidos}, ${d.persona.nombres}`.replace(/\s+/g, " ").trim();
                mapa.set(d.personaId, {
                    personaId: d.personaId,
                    tipoPersonal: "Docente",
                    documento: d.persona.numeroDocumento,
                    nombreCompleto,
                    cargoEspecialidad: d.cargoVigente ?? d.especialidad ?? null,
                    fechasEntrada: new Set(),
                    puntuales: 0,
                    tardanzas: 0,
                    minutosTardanza: 0,
                    tardanzasJustificadas: 0,
                    salidasAnticipadas: 0
                });
            }
        }
        for (const m of marcacionesPersonal){
            const fecha = m.fechaHora.slice(0, 10);
            let acc = mapa.get(m.personaId);
            if (!acc) {
                acc = {
                    personaId: m.personaId,
                    tipoPersonal: m.tipoPersona === "docentes" ? "Docente" : "Administrativo",
                    documento: null,
                    nombreCompleto: m.nombreCompleto,
                    cargoEspecialidad: null,
                    fechasEntrada: new Set(),
                    puntuales: 0,
                    tardanzas: 0,
                    minutosTardanza: 0,
                    tardanzasJustificadas: 0,
                    salidasAnticipadas: 0
                };
                mapa.set(m.personaId, acc);
            }
            if (m.tipo === "entrada") {
                acc.fechasEntrada.add(fecha);
                if (m.resultado === "puntual") acc.puntuales += 1;
                else if (m.resultado === "tardanza") {
                    acc.tardanzas += 1;
                    acc.minutosTardanza += m.minutosTardanza;
                    if (m.justificada) acc.tardanzasJustificadas += 1;
                }
            } else if (m.tipo === "salida" && m.resultado === "salida_anticipada") {
                acc.salidasAnticipadas += 1;
            }
        }
        const resumenOrdenado = Array.from(mapa.values()).sort((a, b)=>a.nombreCompleto.localeCompare(b.nombreCompleto, "es"));
        const filasResumen = resumenOrdenado.map((acc)=>{
            const diasAsistidos = acc.fechasEntrada.size;
            const faltas = Math.max(0, diasLaborables - diasAsistidos);
            const puntualidadPct = diasAsistidos > 0 ? Math.round(acc.puntuales / diasAsistidos * 100) : 0;
            return {
                tipoPersonal: acc.tipoPersonal,
                documento: acc.documento,
                nombreCompleto: acc.nombreCompleto,
                cargoEspecialidad: acc.cargoEspecialidad,
                diasLaborables,
                diasAsistidos,
                puntuales: acc.puntuales,
                tardanzas: acc.tardanzas,
                minutosTardanza: acc.minutosTardanza,
                tardanzasJustificadas: acc.tardanzasJustificadas,
                salidasAnticipadas: acc.salidasAnticipadas,
                faltas,
                puntualidadPct
            };
        });
        const columnasResumen = [
            (0, _exportacionbasehelper.columna)("Tipo", "tipoPersonal", 16, "texto", true),
            (0, _exportacionbasehelper.columna)("Documento", "documento", 14, "texto"),
            (0, _exportacionbasehelper.columna)("Apellidos y nombres", "nombreCompleto", 34, "texto", true),
            (0, _exportacionbasehelper.columna)("Cargo / Especialidad", "cargoEspecialidad", 24, "texto"),
            (0, _exportacionbasehelper.columna)("Días laborables", "diasLaborables", 16, "numero"),
            (0, _exportacionbasehelper.columna)("Días asistidos", "diasAsistidos", 15, "numero", true),
            (0, _exportacionbasehelper.columna)("Puntuales", "puntuales", 13, "numero"),
            (0, _exportacionbasehelper.columna)("Tardanzas", "tardanzas", 13, "numero", true),
            (0, _exportacionbasehelper.columna)("Min. tardanza", "minutosTardanza", 15, "numero"),
            (0, _exportacionbasehelper.columna)("Tard. justificadas", "tardanzasJustificadas", 18, "numero"),
            (0, _exportacionbasehelper.columna)("Salidas anticipadas", "salidasAnticipadas", 18, "numero"),
            (0, _exportacionbasehelper.columna)("Faltas (sin ingreso)", "faltas", 18, "numero", true),
            (0, _exportacionbasehelper.columna)("% Puntualidad", "puntualidadPct", 15, "numero")
        ];
        const filasDetalle = marcacionesPersonal.sort((a, b)=>b.fechaHora.localeCompare(a.fechaHora)).map((m)=>({
                fecha: m.fechaHora.slice(0, 10),
                hora: m.fechaHora.slice(11, 19),
                nombreCompleto: m.nombreCompleto,
                tipoPersona: m.tipoPersona === "docentes" ? "Docente" : "Administrativo",
                tipo: m.tipo,
                origen: m.origen,
                resultado: m.resultado,
                minutosTardanza: m.minutosTardanza,
                justificada: (0, _exportacionbasehelper.siNo)(m.justificada),
                motivoJustificacion: m.motivoJustificacion,
                observacion: m.observacion
            }));
        return this.ctx.generar(user, "asistencia-personal", "Asistencia consolidada de docentes y personal", columnasResumen, filasResumen, {
            Período: etiquetaPeriodo,
            Desde: fechaDesde,
            Hasta: fechaHasta,
            Personal: q.tipoPersona === "docentes" ? "Solo docentes" : q.tipoPersona === "administrativos" ? "Solo administrativos" : "Docentes y administrativos"
        }, {
            anioAcademico: anio ? String(anio.anio) : undefined,
            hojasExtra: [
                {
                    nombre: "Detalle",
                    columnas: _exportacionbasehelper.COLUMNAS_MARCACIONES,
                    filas: filasDetalle
                }
            ]
        });
    }
    constructor(docentes, institucion, marcaciones, asistenciaClase, secciones, anios, anioLectivo, contexto){
        this.docentes = docentes;
        this.marcaciones = marcaciones;
        this.asistenciaClase = asistenciaClase;
        this.secciones = secciones;
        this.ctx = contexto ?? new _exportacionbasehelper.ExportacionContextoHelper(institucion, anios, anioLectivo);
    }
};
ExportacionAsistenciaService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(2, (0, _common.Optional)()),
    _ts_param(3, (0, _common.Optional)()),
    _ts_param(4, (0, _common.Optional)()),
    _ts_param(5, (0, _common.Optional)()),
    _ts_param(6, (0, _common.Optional)()),
    _ts_param(7, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _docentesservice.DocentesService === "undefined" ? Object : _docentesservice.DocentesService,
        typeof _institucionservice.InstitucionService === "undefined" ? Object : _institucionservice.InstitucionService,
        typeof _marcacionesservice.MarcacionesService === "undefined" ? Object : _marcacionesservice.MarcacionesService,
        typeof _asistenciaclaseservice.AsistenciaClaseService === "undefined" ? Object : _asistenciaclaseservice.AsistenciaClaseService,
        typeof _seccionesservice.SeccionesService === "undefined" ? Object : _seccionesservice.SeccionesService,
        typeof _aniosservice.AniosAcademicosService === "undefined" ? Object : _aniosservice.AniosAcademicosService,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls,
        typeof _exportacionbasehelper.ExportacionContextoHelper === "undefined" ? Object : _exportacionbasehelper.ExportacionContextoHelper
    ])
], ExportacionAsistenciaService);

//# sourceMappingURL=exportacion-asistencia.service.js.map