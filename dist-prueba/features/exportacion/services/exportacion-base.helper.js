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
    get COLUMNAS_MARCACIONES () {
        return COLUMNAS_MARCACIONES;
    },
    get ExportacionContextoHelper () {
        return ExportacionContextoHelper;
    },
    get columna () {
        return columna;
    },
    get columnasDePlantilla () {
        return columnasDePlantilla;
    },
    get contarDiasLaborables () {
        return contarDiasLaborables;
    },
    get filaPersona () {
        return filaPersona;
    },
    get siNo () {
        return siNo;
    }
});
const _common = require("@nestjs/common");
const _aniolectivo = require("../../../common/anio-lectivo");
const _reporteexcelbuilder = require("../../../common/excel/reporte-excel.builder");
const _aniosservice = require("../../anio-escolar/anios.service");
const _institucionservice = require("../../institucion/institucion.service");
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
const columnasDePlantilla = (campos)=>campos.map((c)=>({
            header: c.header,
            key: c.key,
            ancho: c.ancho,
            tipo: c.tipo === "fecha" ? "fecha" : "texto",
            requerido: c.requerido
        }));
const columna = (header, key, ancho, tipo, requerido)=>({
        header,
        key,
        ancho,
        tipo,
        requerido
    });
const siNo = (v)=>v === null || v === undefined ? null : v ? "SI" : "NO";
const COLUMNAS_MARCACIONES = [
    columna("Fecha", "fecha", 14, "fecha", true),
    columna("Hora", "hora", 12, "texto", true),
    columna("Apellidos y nombres", "nombreCompleto", 34, "texto", true),
    columna("Tipo persona", "tipoPersona", 16, "texto", true),
    columna("Tipo marcación", "tipo", 16, "texto", true),
    columna("Origen", "origen", 14, "texto"),
    columna("Resultado", "resultado", 18, "texto", true),
    columna("Minutos tardanza", "minutosTardanza", 18, "numero"),
    columna("Justificada", "justificada", 14, "texto"),
    columna("Motivo justificación", "motivoJustificacion", 32, "texto"),
    columna("Observación", "observacion", 30, "texto")
];
function fechaHoyLima() {
    return new Intl.DateTimeFormat("en-CA", {
        timeZone: "America/Lima",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).format(new Date());
}
function contarDiasLaborables(desdeIso, hastaIso) {
    const hoy = fechaHoyLima();
    const limite = hastaIso < hoy ? hastaIso : hoy;
    if (desdeIso > limite) return 0;
    const actual = new Date(`${desdeIso}T12:00:00Z`);
    const fin = new Date(`${limite}T12:00:00Z`);
    let total = 0;
    while(actual <= fin){
        const dia = actual.getUTCDay();
        if (dia >= 1 && dia <= 5) total += 1;
        actual.setUTCDate(actual.getUTCDate() + 1);
    }
    return total;
}
function filaPersona(p) {
    return {
        tipoDocumento: p.tipoDocumento,
        numeroDocumento: p.numeroDocumento,
        apellidoPaterno: p.apellidoPaterno,
        apellidoMaterno: p.apellidoMaterno,
        nombres: p.nombres,
        sexo: p.sexo,
        fechaNacimiento: p.fechaNacimiento,
        celular: p.celular,
        correo: p.correo,
        direccion: p.direccion,
        distrito: p.distrito
    };
}
let ExportacionContextoHelper = class ExportacionContextoHelper {
    async generar(user, modulo, titulo, columnas, filas, filtros, opcionesExtra) {
        const inst = await this.institucion.get().catch(()=>null);
        const buffer = await (0, _reporteexcelbuilder.generarReporteExcel)({
            titulo,
            modulo,
            columnas,
            filas,
            filtros,
            generadoPor: user.username,
            institucion: inst?.nombre ?? "SGA Colegio",
            anioAcademico: opcionesExtra?.anioAcademico,
            hojasExtra: opcionesExtra?.hojasExtra
        });
        return {
            buffer,
            nombreArchivo: (0, _reporteexcelbuilder.nombreArchivoReporte)(modulo),
            totalFilas: filas.length
        };
    }
    async resolverAnioDeTrabajo(anioAcademicoId) {
        if (!this.anios) return null;
        const id = anioAcademicoId ?? this.anioLectivo?.id();
        try {
            return id ? await this.anios.findById(id) : await this.anios.findEnCurso();
        } catch  {
            return null;
        }
    }
    async resolverRangoFechas(q, mensajeSinAnio) {
        const anio = await this.resolverAnioDeTrabajo();
        let fechaDesde;
        let fechaHasta;
        let etiquetaPeriodo;
        if (q.periodoId) {
            const bimestre = anio?.bimestres.find((b)=>b.id === q.periodoId);
            if (!bimestre) {
                throw new _common.BadRequestException("El período seleccionado no pertenece al año académico de trabajo.");
            }
            fechaDesde = q.desde ?? bimestre.fechaInicio.slice(0, 10);
            fechaHasta = q.hasta ?? bimestre.fechaFin.slice(0, 10);
            etiquetaPeriodo = `Bimestre ${bimestre.nombre}`;
        } else if (q.desde && q.hasta) {
            fechaDesde = q.desde;
            fechaHasta = q.hasta;
        } else {
            if (!anio) throw new _common.BadRequestException(mensajeSinAnio);
            fechaDesde = q.desde ?? anio.fechaInicio.slice(0, 10);
            fechaHasta = q.hasta ?? anio.fechaFin.slice(0, 10);
        }
        return {
            anio,
            fechaDesde,
            fechaHasta,
            etiquetaPeriodo
        };
    }
    constructor(institucion, anios, anioLectivo){
        this.institucion = institucion;
        this.anios = anios;
        this.anioLectivo = anioLectivo;
    }
};
ExportacionContextoHelper = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(1, (0, _common.Optional)()),
    _ts_param(2, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _institucionservice.InstitucionService === "undefined" ? Object : _institucionservice.InstitucionService,
        typeof _aniosservice.AniosAcademicosService === "undefined" ? Object : _aniosservice.AniosAcademicosService,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls
    ])
], ExportacionContextoHelper);

//# sourceMappingURL=exportacion-base.helper.js.map