"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "HorariosPdfService", {
    enumerable: true,
    get: function() {
        return HorariosPdfService;
    }
});
const _common = require("@nestjs/common");
const _aniolectivo = require("../../../common/anio-lectivo");
const _fichadocenteutil = require("../../../common/utils/ficha-docente.util");
const _aniosservice = require("../../anio-escolar/anios.service");
const _docentes = require("../../docentes");
const _constants = require("../constants");
const _repositories = require("../repositories");
const _utils = require("../utils");
const _horariosbasehelper = require("./horarios-base.helper");
const _horariosconsultaservice = require("./horarios-consulta.service");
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
function slugTexto(valor) {
    return valor.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
let HorariosPdfService = class HorariosPdfService {
    async generarHorarioSeccionPdf(seccionId, docenteId) {
        const [info, data] = await Promise.all([
            this.horariosRepo.infoSeccion(seccionId),
            this.consultaService.listarPorSeccion(seccionId)
        ]);
        if (!info) {
            throw new _common.NotFoundException(_constants.MENSAJES_HORARIOS.SECCION_NO_ENCONTRADA);
        }
        let bloquesFiltrados = data.bloques;
        let docenteNombre;
        if (docenteId) {
            const cursosSeccion = await this.horariosRepo.cursosSeccionPorSeccion(seccionId);
            const cursosDocente = new Set(cursosSeccion.filter((c)=>c.docenteId === docenteId).map((c)=>c.cursoSeccionId));
            bloquesFiltrados = data.bloques.filter((b)=>b.tipoBloque === "receso" || b.cursoSeccionId !== null && b.cursoSeccionId !== undefined && cursosDocente.has(b.cursoSeccionId));
            docenteNombre = bloquesFiltrados.find((b)=>b.tipoBloque === "clase")?.docenteNombre ?? undefined;
        }
        const buffer = await (0, _utils.generarHorarioPdfBuffer)({
            titulo: `${info.gradoNombre} – Sección ${info.seccionNombre}`,
            subtitulo: `Año académico ${info.anio}`,
            filtroDocente: docenteNombre,
            bloques: bloquesFiltrados
        });
        const slug = slugTexto(`${info.gradoNombre}-${info.seccionNombre}-${info.anio}`);
        return {
            buffer,
            nombreArchivo: `horario-${slug || "seccion"}.pdf`
        };
    }
    async generarHorariosConsolidadoPdf(filtros) {
        const { anio, secciones } = await this.consultaService.listarBloquesConsolidados({
            gradoId: filtros?.gradoId,
            seccionId: filtros?.seccionId
        });
        if (filtros?.seccionId && secciones.length === 0) {
            throw new _common.NotFoundException(_constants.MENSAJES_HORARIOS.SECCION_NO_ENCONTRADA);
        }
        let filtroDocenteNombre;
        if (filtros?.docenteId) {
            const docente = await this.docentesRepo.findById(filtros.docenteId);
            filtroDocenteNombre = docente?.persona?.nombreCompleto;
        }
        const seccionesFiltradas = secciones.map((sec)=>{
            if (!filtros?.docenteId) {
                return sec;
            }
            const bloquesDocente = sec.bloques.filter((b)=>b.tipoBloque === "receso" || b.docenteId === filtros.docenteId);
            return {
                ...sec,
                bloques: bloquesDocente
            };
        }).filter((sec)=>{
            if (!filtros?.docenteId) return true;
            return sec.bloques.some((b)=>b.tipoBloque === "clase");
        });
        const buffer = await (0, _utils.generarHorariosPdfBuffer)(seccionesFiltradas.map((sec)=>({
                titulo: `${sec.gradoNombre} – Sección ${sec.seccionNombre}`,
                subtitulo: `Año académico ${anio}`,
                filtroDocente: filtroDocenteNombre,
                bloques: sec.bloques
            })));
        let nombreArchivo = `horarios-colegio-${anio}.pdf`;
        if (filtros?.seccionId && secciones[0]) {
            nombreArchivo = `horario-${slugTexto(`${secciones[0].gradoNombre}-${secciones[0].seccionNombre}`)}-${anio}.pdf`;
        } else if (filtros?.gradoId && secciones[0]) {
            nombreArchivo = `horarios-${slugTexto(secciones[0].gradoNombre)}-${anio}.pdf`;
        }
        return {
            buffer,
            nombreArchivo
        };
    }
    async generarMiHorarioPdf(personaId) {
        const anio = await (0, _horariosbasehelper.resolverAnioHorario)(this.anioLectivoCls, this.aniosService, false);
        const docente = await this.horariosRepo.docentePorPersonaId(personaId);
        if (!docente) {
            throw (0, _fichadocenteutil.sinFichaDocente)();
        }
        const bloquesDocente = await this.horariosRepo.findByDocente(anio.id, docente.id);
        const bloques = bloquesDocente.map((b)=>({
                id: b.id,
                seccionId: "",
                cursoSeccionId: null,
                cursoNombre: b.cursoNombre,
                docenteNombre: `${b.gradoNumero}.° · Sección ${b.seccionNombre}`,
                diaSemana: b.diaSemana,
                horaInicio: b.horaInicio,
                horaFin: b.horaFin,
                tipoBloque: b.cursoNombre ? "clase" : "receso",
                aula: b.aula,
                colorHex: b.colorHex
            }));
        const buffer = await (0, _utils.generarHorarioPdfBuffer)({
            titulo: "Mi Horario Docente",
            subtitulo: `Año académico ${anio.anio}`,
            bloques
        });
        return {
            buffer,
            nombreArchivo: `mi-horario-docente-${anio.anio}.pdf`
        };
    }
    async generarHorarioEstudiantePdf(estudianteId, usuario) {
        const horario = await this.consultaService.horarioDeEstudiante(estudianteId, usuario);
        return this.generarHorarioSeccionPdf(horario.seccionId);
    }
    constructor(horariosRepo, docentesRepo, aniosService, anioLectivoCls, consultaService){
        this.horariosRepo = horariosRepo;
        this.docentesRepo = docentesRepo;
        this.aniosService = aniosService;
        this.anioLectivoCls = anioLectivoCls;
        this.consultaService = consultaService;
    }
};
HorariosPdfService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.HorariosRepository === "undefined" ? Object : _repositories.HorariosRepository,
        typeof _docentes.DocentesRepository === "undefined" ? Object : _docentes.DocentesRepository,
        typeof _aniosservice.AniosAcademicosService === "undefined" ? Object : _aniosservice.AniosAcademicosService,
        typeof _aniolectivo.AnioLectivoCls === "undefined" ? Object : _aniolectivo.AnioLectivoCls,
        typeof _horariosconsultaservice.HorariosConsultaService === "undefined" ? Object : _horariosconsultaservice.HorariosConsultaService
    ])
], HorariosPdfService);

//# sourceMappingURL=horarios-pdf.service.js.map