"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CargaAcademicaImportService", {
    enumerable: true,
    get: function() {
        return CargaAcademicaImportService;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../../common/services/audit.service");
const _repositories = require("../repositories");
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
let CargaAcademicaImportService = class CargaAcademicaImportService {
    async resolverAnioValido(anioAcademicoId) {
        const anio = await this.repo.findAnioParaImportacion(anioAcademicoId);
        if (!anio || anio.estado === "cerrado") {
            throw new _common.BadRequestException("No existe un año académico activo o planificado abierto para importar carga académica.");
        }
        return anio;
    }
    async previsualizarFilas(filas, anioAcademicoId) {
        const anio = await this.resolverAnioValido(anioAcademicoId);
        const [secciones, cursos, docentes, planes, cursosSeccion] = await Promise.all([
            this.repo.listarSeccionesActivasConTutor(anio.id),
            this.repo.listarCursosActivos(),
            this.repo.listarDocentesConPersona(),
            this.repo.listarPlanEstudios(),
            this.repo.listarCursosSeccionDeAnio(anio.id)
        ]);
        const cursoSeccionMap = new Map(cursosSeccion.map((cs)=>[
                `${cs.seccionId}:${cs.cursoId}`,
                cs
            ]));
        const planMap = new Map(planes.map((p)=>[
                `${p.gradoId}:${p.cursoId}`,
                p
            ]));
        const clavesVistas = new Set();
        const filasAnalizadas = [];
        let validasCount = 0;
        let omitidasCount = 0;
        let erroresCount = 0;
        for(let i = 0; i < filas.length; i++){
            const filaRaw = filas[i];
            const datos = Array.isArray(filaRaw) ? Object.assign({}, filaRaw) : filaRaw;
            const numeroFila = i + 2;
            const analizada = this.analizarFila({
                numeroFila,
                datos,
                anioId: anio.id,
                secciones,
                cursos,
                docentes,
                cursoSeccionMap,
                planMap,
                clavesVistas
            });
            filasAnalizadas.push(analizada);
            if (analizada.estado === "valida") validasCount++;
            else if (analizada.estado === "ya_registrada") omitidasCount++;
            else erroresCount++;
        }
        return {
            anioAcademicoId: anio.id,
            filasAnalizadas,
            validasCount,
            omitidasCount,
            erroresCount
        };
    }
    analizarFila(params) {
        const { numeroFila, datos, anioId, secciones, cursos, docentes, cursoSeccionMap, planMap, clavesVistas } = params;
        const gradoTxt = (0, _utils.getStr)(datos, "grado");
        const seccionTxt = (0, _utils.getStr)(datos, "seccion");
        const cursoTxt = (0, _utils.getStr)(datos, "curso");
        const docenteTxt = (0, _utils.getStr)(datos, "docente", "codigoDocente", "numeroDocumento", "dni");
        const horasRaw = (0, _utils.getOptStr)(datos, "horasSemanales", "horas_semanales");
        const esTutorRaw = (0, _utils.getOptStr)(datos, "esTutor", "es_tutor");
        const esTutor = (0, _utils.normalizarSiNo)(esTutorRaw ?? "") === true;
        const seccion = (0, _utils.resolverSeccionPorGradoYNombre)(secciones, gradoTxt, seccionTxt);
        if (!seccion) {
            return {
                numeroFila,
                datos,
                estado: "error",
                accion: "omitir",
                mensaje: `No se encontró una sección activa para "${gradoTxt} ${seccionTxt}".`
            };
        }
        const gradoSeccion = `${seccion.gradoNombre} - ${seccion.nombre}`;
        const curso = (0, _utils.resolverCursoPorTexto)(cursos, cursoTxt);
        if (!curso) {
            return {
                numeroFila,
                datos: {
                    ...datos,
                    gradoSeccion
                },
                estado: "error",
                accion: "omitir",
                mensaje: `No existe un curso activo que coincida con "${cursoTxt}".`
            };
        }
        const docente = (0, _utils.resolverDocentePorIdentificador)(docentes, docenteTxt);
        if (!docente || docente.estado !== "activo") {
            return {
                numeroFila,
                datos: {
                    ...datos,
                    gradoSeccion,
                    cursoNombre: curso.nombre
                },
                estado: "error",
                accion: "omitir",
                mensaje: `No se encontró un docente activo para "${docenteTxt}".`
            };
        }
        const docenteNombre = (0, _utils.nombreCompletoDocente)(docente);
        let horasSemanales;
        if (horasRaw) {
            const n = Number(horasRaw);
            if (!Number.isInteger(n) || n <= 0 || n > 20) {
                return {
                    numeroFila,
                    datos: {
                        ...datos,
                        gradoSeccion,
                        cursoNombre: curso.nombre,
                        docenteNombre
                    },
                    estado: "error",
                    accion: "omitir",
                    mensaje: `Horas semanales inválidas ("${horasRaw}").`
                };
            }
            horasSemanales = n;
        }
        const plan = planMap.get(`${seccion.gradoId}:${curso.id}`);
        if (!plan && !horasSemanales) {
            return {
                numeroFila,
                datos: {
                    ...datos,
                    gradoSeccion,
                    cursoNombre: curso.nombre,
                    docenteNombre
                },
                estado: "error",
                accion: "omitir",
                mensaje: `El curso ${curso.nombre} no está en el plan de estudios de ${seccion.gradoNombre} y no indicó horas semanales.`
            };
        }
        const clave = `${seccion.id}:${curso.id}`;
        if (clavesVistas.has(clave)) {
            return {
                numeroFila,
                datos: {
                    ...datos,
                    gradoSeccion,
                    cursoNombre: curso.nombre,
                    docenteNombre
                },
                estado: "error",
                accion: "omitir",
                mensaje: `El curso ${curso.nombre} en ${gradoSeccion} está repetido en el archivo.`
            };
        }
        clavesVistas.add(clave);
        const csExistente = cursoSeccionMap.get(clave);
        const yaTieneDocenteIgual = csExistente?.docenteId === docente.id;
        const tutorYaIgual = !esTutor || seccion.tutorId === docente.id;
        if (yaTieneDocenteIgual && tutorYaIgual) {
            return {
                numeroFila,
                datos: {
                    ...datos,
                    gradoSeccion,
                    cursoNombre: curso.nombre,
                    docenteNombre
                },
                estado: "ya_registrada",
                accion: "omitir",
                mensaje: "El docente ya está asignado a este curso en la sección."
            };
        }
        const notaTutor = esTutor ? " + tutor de sección" : "";
        return {
            numeroFila,
            datos: {
                ...datos,
                _anioAcademicoId: anioId,
                _gradoId: seccion.gradoId,
                _seccionId: seccion.id,
                _cursoId: curso.id,
                _docenteId: docente.id,
                _horasSemanales: horasSemanales ?? plan?.horasSemanales ?? 0,
                _esTutor: esTutor,
                gradoSeccion,
                cursoNombre: curso.nombre,
                docenteNombre
            },
            estado: "valida",
            accion: csExistente ? "reutilizar" : "crear",
            mensaje: `Asignará ${docenteNombre} a ${curso.nombre}${notaTutor}.`
        };
    }
    async procesarFila(datos, anioAcademicoId, actorId, ip) {
        const anioId = (0, _utils.getOptStr)(datos, "_anioAcademicoId") || anioAcademicoId;
        const gradoId = (0, _utils.getOptStr)(datos, "_gradoId");
        const seccionId = (0, _utils.getOptStr)(datos, "_seccionId");
        const cursoId = (0, _utils.getOptStr)(datos, "_cursoId");
        const docenteId = (0, _utils.getOptStr)(datos, "_docenteId");
        const horasRaw = datos._horasSemanales;
        const horasSemanales = typeof horasRaw === "number" ? horasRaw : Number((0, _utils.getOptStr)(datos, "horasSemanales") || 0);
        const esTutor = datos._esTutor === true || (0, _utils.normalizarSiNo)((0, _utils.getOptStr)(datos, "esTutor", "es_tutor") ?? "") === true;
        if (!anioId || !gradoId || !seccionId || !cursoId || !docenteId) {
            return false;
        }
        if (horasSemanales > 0) {
            await this.repo.asegurarPlanEstudios(gradoId, cursoId, horasSemanales);
        }
        const { id: cursoSeccionId, anteriorDocenteId } = await this.repo.asegurarYAsignarCursoSeccion(seccionId, cursoId, docenteId);
        if (esTutor) {
            await this.repo.asignarTutorSeccionSiLibre(anioId, seccionId, docenteId);
        }
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "cursos_seccion",
            registroId: cursoSeccionId,
            valorAnterior: {
                docenteId: anteriorDocenteId
            },
            valorNuevo: {
                seccionId,
                cursoId,
                docenteId,
                esTutor
            },
            direccionIp: ip
        });
        return true;
    }
    constructor(repo, auditService){
        this.repo = repo;
        this.auditService = auditService;
    }
};
CargaAcademicaImportService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.ImportacionAcademicaRepository === "undefined" ? Object : _repositories.ImportacionAcademicaRepository,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService
    ])
], CargaAcademicaImportService);

//# sourceMappingURL=carga-academica-import.service.js.map