"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ExportacionAcademicaService", {
    enumerable: true,
    get: function() {
        return ExportacionAcademicaService;
    }
});
const _common = require("@nestjs/common");
const _aniolectivo = require("../../../common/anio-lectivo");
const _reporteexcelbuilder = require("../../../common/excel/reporte-excel.builder");
const _aniosservice = require("../../anio-escolar/anios.service");
const _horariosservice = require("../../horarios/horarios.service");
const _constants = require("../../importacion/constants");
const _institucionservice = require("../../institucion/institucion.service");
const _libretasservice = require("../../libretas/libretas.service");
const _matriculasservice = require("../../matriculas/matriculas.service");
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
const DIAS_SEMANA_NOMBRE = {
    1: "Lunes",
    2: "Martes",
    3: "Miércoles",
    4: "Jueves",
    5: "Viernes",
    6: "Sábado",
    7: "Domingo"
};
let ExportacionAcademicaService = class ExportacionAcademicaService {
    /** Nómina oficial de matrículas del año académico con los filtros activos. */ async matriculasExcel(q, user) {
        if (!this.matriculas) throw new _common.BadRequestException("Servicio de matrículas no disponible.");
        const anio = await this.ctx.resolverAnioDeTrabajo(q.anioAcademicoId);
        const anioAcademicoId = q.anioAcademicoId ?? anio?.id;
        const data = await (0, _reporteexcelbuilder.obtenerTodasLasFilas)((cursor, limit)=>this.matriculas.findAll({
                ...q,
                anioAcademicoId,
                cursor,
                limit
            }));
        const columnas = [
            (0, _exportacionbasehelper.columna)("Código matrícula", "codigo", 18, "texto", true),
            (0, _exportacionbasehelper.columna)("Año académico", "anioNumero", 14, "numero", true),
            (0, _exportacionbasehelper.columna)("Grado", "gradoNombre", 20, "texto", true),
            (0, _exportacionbasehelper.columna)("Sección", "seccionNombre", 12, "texto", true),
            (0, _exportacionbasehelper.columna)("Código SIAGIE", "codigoEstudiante", 18, "texto", true),
            (0, _exportacionbasehelper.columna)("Tipo documento", "tipoDocumento", 16, "texto", true),
            (0, _exportacionbasehelper.columna)("Número documento", "numeroDocumento", 18, "texto", true),
            (0, _exportacionbasehelper.columna)("Apellidos", "apellidos", 28, "texto", true),
            (0, _exportacionbasehelper.columna)("Nombres", "nombres", 24, "texto", true),
            (0, _exportacionbasehelper.columna)("Tipo matrícula", "tipo", 16, "texto"),
            (0, _exportacionbasehelper.columna)("Repitente", "esRepitente", 12, "texto"),
            (0, _exportacionbasehelper.columna)("Estado", "estado", 14, "texto"),
            (0, _exportacionbasehelper.columna)("Fecha matrícula", "fechaMatricula", 16, "fecha"),
            (0, _exportacionbasehelper.columna)("Fecha retiro", "fechaRetiro", 16, "fecha"),
            (0, _exportacionbasehelper.columna)("Motivo retiro", "motivoRetiro", 28, "texto"),
            (0, _exportacionbasehelper.columna)("Colegio procedencia", "colegioProcedencia", 28, "texto")
        ];
        const filas = data.map((m)=>({
                codigo: m.codigo,
                anioNumero: m.anioNumero,
                gradoNombre: m.gradoNombre,
                seccionNombre: m.seccionNombre,
                codigoEstudiante: m.estudiante.codigo,
                tipoDocumento: m.estudiante.tipoDocumento,
                numeroDocumento: m.estudiante.numeroDocumento,
                apellidos: m.estudiante.apellidos,
                nombres: m.estudiante.nombres,
                tipo: m.tipo,
                esRepitente: (0, _exportacionbasehelper.siNo)(m.esRepitente),
                estado: m.estado,
                fechaMatricula: m.fechaMatricula,
                fechaRetiro: m.fechaRetiro,
                motivoRetiro: m.motivoRetiro,
                colegioProcedencia: m.colegioProcedencia
            }));
        return this.ctx.generar(user, "matriculas", "Nómina de matrículas", columnas, filas, {
            Tipo: q.tipo,
            Estado: q.estado,
            Búsqueda: q.search
        }, {
            anioAcademico: anio ? String(anio.anio) : undefined
        });
    }
    /** Reporte Excel de entrega y lectura de Libretas SIAGIE (resumen + detalle por estudiante). */ async libretasExcel(q, user) {
        if (!this.libretas) throw new _common.BadRequestException("Servicio de libretas no disponible.");
        const anio = await this.ctx.resolverAnioDeTrabajo();
        const bimestre = anio?.bimestres.find((b)=>b.id === q.periodoId);
        const actor = {
            id: user.id,
            roleId: user.roleId,
            role: user.role,
            personaId: user.personaId
        };
        const seg = await this.libretas.seguimiento(q.periodoId, actor);
        let seccionesFiltradas = seg.secciones;
        let etiquetaGrado;
        if (q.seccionId) {
            seccionesFiltradas = seg.secciones.filter((s)=>s.seccionId === q.seccionId);
        } else if (q.gradoId && this.secciones) {
            const delGrado = await this.secciones.findAll({
                gradoId: q.gradoId,
                estado: "activa"
            });
            const idsGrado = new Set(delGrado.map((s)=>s.id));
            seccionesFiltradas = seg.secciones.filter((s)=>idsGrado.has(s.seccionId));
            etiquetaGrado = delGrado[0]?.gradoNombre;
        }
        const columnasResumen = [
            (0, _exportacionbasehelper.columna)("Grado", "gradoNombre", 22, "texto", true),
            (0, _exportacionbasehelper.columna)("Sección", "seccionNombre", 12, "texto", true),
            (0, _exportacionbasehelper.columna)("Programadas", "programadas", 14, "numero", true),
            (0, _exportacionbasehelper.columna)("A tiempo", "aTiempo", 14, "numero", true),
            (0, _exportacionbasehelper.columna)("Fuera de plazo", "fueraDePlazo", 16, "numero"),
            (0, _exportacionbasehelper.columna)("Pendientes", "pendientes", 14, "numero"),
            (0, _exportacionbasehelper.columna)("% A tiempo", "porcentajeATiempo", 14, "numero"),
            (0, _exportacionbasehelper.columna)("Vistas por familia", "vistas", 18, "numero")
        ];
        const filasResumen = seccionesFiltradas.map((s)=>({
                gradoNombre: s.gradoNombre,
                seccionNombre: s.seccionNombre,
                programadas: s.programadas,
                aTiempo: s.aTiempo,
                fueraDePlazo: s.fueraDePlazo,
                pendientes: s.pendientes,
                porcentajeATiempo: s.porcentajeATiempo,
                vistas: s.vistas
            }));
        const filasDetalle = [];
        for (const sec of seccionesFiltradas){
            const detalle = await this.libretas.detalle(sec.seccionId, q.periodoId, actor);
            for (const item of detalle){
                filasDetalle.push({
                    gradoNombre: sec.gradoNombre,
                    seccionNombre: sec.seccionNombre,
                    codigo: item.codigo,
                    nombreCompleto: item.nombreCompleto,
                    estado: item.estado,
                    fechaLimite: item.fechaLimite,
                    visto: (0, _exportacionbasehelper.siNo)(Boolean(item.vistoEn)),
                    vistoEn: item.vistoEn ? item.vistoEn.slice(0, 10) : null
                });
            }
        }
        const columnasDetalle = [
            (0, _exportacionbasehelper.columna)("Grado", "gradoNombre", 22, "texto", true),
            (0, _exportacionbasehelper.columna)("Sección", "seccionNombre", 12, "texto", true),
            (0, _exportacionbasehelper.columna)("Código SIAGIE", "codigo", 18, "texto", true),
            (0, _exportacionbasehelper.columna)("Estudiante", "nombreCompleto", 34, "texto", true),
            (0, _exportacionbasehelper.columna)("Estado libreta", "estado", 16, "texto", true),
            (0, _exportacionbasehelper.columna)("Fecha límite", "fechaLimite", 16, "fecha"),
            (0, _exportacionbasehelper.columna)("Vista por familia", "visto", 18, "texto"),
            (0, _exportacionbasehelper.columna)("Fecha primera vista", "vistoEn", 20, "fecha")
        ];
        return this.ctx.generar(user, "libretas", "Seguimiento de libretas SIAGIE", columnasResumen, filasResumen, {
            Período: bimestre ? `Bimestre ${bimestre.nombre}` : q.periodoId,
            Grado: etiquetaGrado,
            Sección: q.seccionId && seccionesFiltradas[0] ? `${seccionesFiltradas[0].gradoNombre} ${seccionesFiltradas[0].seccionNombre}` : undefined
        }, {
            anioAcademico: anio ? String(anio.anio) : undefined,
            hojasExtra: [
                {
                    nombre: "Detalle",
                    columnas: columnasDetalle,
                    filas: filasDetalle
                }
            ]
        });
    }
    async horariosExcel(q, user) {
        if (!this.horarios) throw new _common.BadRequestException("Servicio de horarios no disponible.");
        const { anio, secciones } = await this.horarios.listarBloquesConsolidados({
            gradoId: q.gradoId,
            seccionId: q.seccionId
        });
        const columnas = [
            ...(0, _exportacionbasehelper.columnasDePlantilla)(_constants.PLANTILLAS[_constants.TIPO_IMPORTACION.HORARIOS].campos),
            (0, _exportacionbasehelper.columna)("Docente", "docenteNombre", 32, "texto")
        ];
        const filas = [];
        for (const sec of secciones){
            for (const bloque of sec.bloques){
                filas.push({
                    grado: sec.gradoNombre,
                    seccion: sec.seccionNombre,
                    diaSemana: DIAS_SEMANA_NOMBRE[bloque.diaSemana] ?? String(bloque.diaSemana),
                    horaInicio: bloque.horaInicio,
                    horaFin: bloque.horaFin,
                    tipoBloque: bloque.tipoBloque,
                    curso: bloque.tipoBloque === "receso" ? null : bloque.cursoNombre ?? null,
                    aula: bloque.aula ?? null,
                    docenteNombre: bloque.tipoBloque === "receso" ? null : bloque.docenteNombre ?? null
                });
            }
        }
        const seccionFiltrada = q.seccionId && secciones[0] ? `${secciones[0].gradoNombre} – Sección ${secciones[0].seccionNombre}` : undefined;
        const gradoFiltrado = q.gradoId && !q.seccionId ? secciones[0]?.gradoNombre : undefined;
        return this.ctx.generar(user, "horarios", "Horarios escolares semanales", columnas, filas, {
            Grado: gradoFiltrado,
            Sección: seccionFiltrada
        }, {
            anioAcademico: String(anio)
        });
    }
    constructor(institucion, matriculas, libretas, secciones, horarios, anios, anioLectivo, contexto){
        this.matriculas = matriculas;
        this.libretas = libretas;
        this.secciones = secciones;
        this.horarios = horarios;
        this.ctx = contexto ?? new _exportacionbasehelper.ExportacionContextoHelper(institucion, anios, anioLectivo);
    }
};
ExportacionAcademicaService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(1, (0, _common.Optional)()),
    _ts_param(2, (0, _common.Optional)()),
    _ts_param(3, (0, _common.Optional)()),
    _ts_param(4, (0, _common.Optional)()),
    _ts_param(5, (0, _common.Optional)()),
    _ts_param(6, (0, _common.Optional)()),
    _ts_param(7, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _institucionservice.InstitucionService === "undefined" ? Object : _institucionservice.InstitucionService,
        typeof _matriculasservice.MatriculasService === "undefined" ? Object : _matriculasservice.MatriculasService,
        typeof _libretasservice.LibretasService === "undefined" ? Object : _libretasservice.LibretasService,
        typeof _seccionesservice.SeccionesService === "undefined" ? Object : _seccionesservice.SeccionesService,
        typeof _horariosservice.HorariosService === "undefined" ? Object : _horariosservice.HorariosService,
        typeof _aniosservice.AniosAcademicosService === "undefined" ? Object : _aniosservice.AniosAcademicosService,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls,
        typeof _exportacionbasehelper.ExportacionContextoHelper === "undefined" ? Object : _exportacionbasehelper.ExportacionContextoHelper
    ])
], ExportacionAcademicaService);

//# sourceMappingURL=exportacion-academica.service.js.map