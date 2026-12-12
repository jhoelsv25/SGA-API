"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ExportacionPadronService", {
    enumerable: true,
    get: function() {
        return ExportacionPadronService;
    }
});
const _common = require("@nestjs/common");
const _reporteexcelbuilder = require("../../../common/excel/reporte-excel.builder");
const _apoderadosservice = require("../../apoderados/apoderados.service");
const _docentesservice = require("../../docentes/docentes.service");
const _estudiantesservice = require("../../estudiantes/estudiantes.service");
const _constants = require("../../importacion/constants");
const _institucionservice = require("../../institucion/institucion.service");
const _personasservice = require("../../personas/personas.service");
const _usersservice = require("../../users/users.service");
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
let ExportacionPadronService = class ExportacionPadronService {
    async personasExcel(q, user) {
        const data = await (0, _reporteexcelbuilder.obtenerTodasLasFilas)((cursor, limit)=>this.personas.findAll({
                ...q,
                cursor,
                limit
            }));
        const columnas = [
            ...(0, _exportacionbasehelper.columnasDePlantilla)(_constants.CAMPOS_PERSONA),
            (0, _exportacionbasehelper.columna)("Condición en el padrón", "condicion", 22),
            (0, _exportacionbasehelper.columna)("Fichas", "fichas", 28),
            (0, _exportacionbasehelper.columna)("Cargo vigente", "cargoVigente", 24),
            (0, _exportacionbasehelper.columna)("Registrado el", "creadoEn", 16, "fecha")
        ];
        const filas = data.map((p)=>({
                ...(0, _exportacionbasehelper.filaPersona)(p),
                condicion: p.esProvisional ? "Provisional" : "Completo",
                fichas: [
                    p.fichas.esDocente && "Docente",
                    p.fichas.esEstudiante && "Estudiante",
                    p.fichas.esApoderado && "Apoderado"
                ].filter(Boolean).join(", "),
                cargoVigente: p.cargoVigente,
                creadoEn: p.creadoEn
            }));
        return this.ctx.generar(user, "personas", "Padrón de personas", columnas, filas, {
            Búsqueda: q.search,
            "Tipo de documento": q.tipoDocumento
        });
    }
    async estudiantesExcel(q, user) {
        const data = await (0, _reporteexcelbuilder.obtenerTodasLasFilas)((cursor, limit)=>this.estudiantes.findAll({
                ...q,
                cursor,
                limit
            }));
        const campos = _constants.PLANTILLAS[_constants.TIPO_IMPORTACION.ESTUDIANTES].campos;
        const columnas = [
            ...(0, _exportacionbasehelper.columnasDePlantilla)(campos),
            (0, _exportacionbasehelper.columna)("Estado", "estado", 16),
            (0, _exportacionbasehelper.columna)("Usuario del sistema", "usuario", 22)
        ];
        const filas = data.map((e)=>({
                ...(0, _exportacionbasehelper.filaPersona)(e.persona),
                fechaIngreso: e.fechaIngreso,
                codigoSiagie: e.codigo,
                lenguaMaterna: e.lenguaMaterna,
                religion: e.religion,
                tieneDiscapacidad: (0, _exportacionbasehelper.siNo)(e.tieneDiscapacidad),
                detalleDiscapacidad: e.detalleDiscapacidad,
                estado: e.estado,
                usuario: e.usuario?.nombreUsuario
            }));
        return this.ctx.generar(user, "estudiantes", "Estudiantes", columnas, filas, {
            Búsqueda: q.search
        });
    }
    async docentesExcel(q, user) {
        const data = await (0, _reporteexcelbuilder.obtenerTodasLasFilas)((cursor, limit)=>this.docentes.findAll({
                ...q,
                cursor,
                limit
            }));
        const campos = _constants.PLANTILLAS[_constants.TIPO_IMPORTACION.DOCENTES].campos;
        const columnas = [
            ...(0, _exportacionbasehelper.columnasDePlantilla)(campos),
            (0, _exportacionbasehelper.columna)("Estado", "estado", 14),
            (0, _exportacionbasehelper.columna)("Cargo vigente", "cargoVigente", 24),
            (0, _exportacionbasehelper.columna)("Usuario del sistema", "usuario", 22)
        ];
        const filas = data.map((d)=>({
                ...(0, _exportacionbasehelper.filaPersona)(d.persona),
                codigoDocente: d.codigo,
                tipoContrato: d.tipoContrato,
                jornada: String(d.jornadaHoras),
                fechaIngreso: d.fechaIngreso,
                especialidad: d.especialidad,
                tituloProfesional: d.tituloProfesional,
                estado: d.estado,
                cargoVigente: d.cargoVigente,
                usuario: d.usuario?.nombreUsuario
            }));
        return this.ctx.generar(user, "docentes", "Docentes", columnas, filas, {
            Búsqueda: q.search
        });
    }
    /** Una fila por vínculo estudiante–apoderado (un apoderado sin vínculos sale en una fila sola). */ async apoderadosExcel(q, user) {
        const data = await (0, _reporteexcelbuilder.obtenerTodasLasFilas)((cursor, limit)=>this.apoderados.findAll({
                ...q,
                cursor,
                limit
            }));
        const campos = _constants.PLANTILLAS[_constants.TIPO_IMPORTACION.APODERADOS].campos;
        const columnas = [
            ...(0, _exportacionbasehelper.columnasDePlantilla)(campos),
            (0, _exportacionbasehelper.columna)("Ocupación", "ocupacion", 24),
            (0, _exportacionbasehelper.columna)("Centro laboral", "centroLaboral", 28),
            (0, _exportacionbasehelper.columna)("Estudiante", "estudiante", 32)
        ];
        const filas = data.flatMap((a)=>{
            const base = {
                ...(0, _exportacionbasehelper.filaPersona)(a.persona),
                ocupacion: a.ocupacion,
                centroLaboral: a.centroLaboral
            };
            if (!a.estudiantes.length) return [
                base
            ];
            return a.estudiantes.map((v)=>({
                    ...base,
                    codigoSiagieEstudiante: v.codigoSiagie,
                    parentesco: v.parentesco,
                    esPrincipal: (0, _exportacionbasehelper.siNo)(v.esPrincipal),
                    estudiante: v.nombreCompleto
                }));
        });
        return this.ctx.generar(user, "apoderados", "Apoderados", columnas, filas, {
            Búsqueda: q.search
        });
    }
    async usuariosExcel(q, user) {
        const data = await (0, _reporteexcelbuilder.obtenerTodasLasFilas)((cursor, limit)=>this.users.findUsers({
                ...q,
                cursor,
                limit
            }));
        const columnas = [
            (0, _exportacionbasehelper.columna)("Usuario", "usuario", 22),
            (0, _exportacionbasehelper.columna)("Número de documento", "documento", 20),
            (0, _exportacionbasehelper.columna)("Apellidos y nombres", "nombre", 36),
            (0, _exportacionbasehelper.columna)("Correo", "correo", 30),
            (0, _exportacionbasehelper.columna)("Rol", "rol", 20),
            (0, _exportacionbasehelper.columna)("Estado", "estado", 14),
            (0, _exportacionbasehelper.columna)("Último acceso", "ultimoAcceso", 18, "fecha"),
            (0, _exportacionbasehelper.columna)("Creado el", "creadoEn", 16, "fecha")
        ];
        const filas = data.map((u)=>({
                usuario: u.nombreUsuario,
                documento: u.persona.numeroDocumento,
                nombre: `${u.persona.apellidoPaterno} ${u.persona.apellidoMaterno ?? ""} ${u.persona.nombres}`.replace(/\s+/g, " ").trim(),
                correo: u.persona.correo,
                rol: u.rol.nombre,
                estado: u.estado,
                ultimoAcceso: u.ultimoAcceso,
                creadoEn: u.creadoEn
            }));
        return this.ctx.generar(user, "usuarios", "Usuarios del sistema", columnas, filas, {
            Búsqueda: q.search
        });
    }
    constructor(personas, estudiantes, docentes, apoderados, users, institucion, contexto){
        this.personas = personas;
        this.estudiantes = estudiantes;
        this.docentes = docentes;
        this.apoderados = apoderados;
        this.users = users;
        this.ctx = contexto ?? new _exportacionbasehelper.ExportacionContextoHelper(institucion);
    }
};
ExportacionPadronService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(6, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _personasservice.PersonasService === "undefined" ? Object : _personasservice.PersonasService,
        typeof _estudiantesservice.EstudiantesService === "undefined" ? Object : _estudiantesservice.EstudiantesService,
        typeof _docentesservice.DocentesService === "undefined" ? Object : _docentesservice.DocentesService,
        typeof _apoderadosservice.ApoderadosService === "undefined" ? Object : _apoderadosservice.ApoderadosService,
        typeof _usersservice.UsersService === "undefined" ? Object : _usersservice.UsersService,
        typeof _institucionservice.InstitucionService === "undefined" ? Object : _institucionservice.InstitucionService,
        typeof _exportacionbasehelper.ExportacionContextoHelper === "undefined" ? Object : _exportacionbasehelper.ExportacionContextoHelper
    ])
], ExportacionPadronService);

//# sourceMappingURL=exportacion-padron.service.js.map