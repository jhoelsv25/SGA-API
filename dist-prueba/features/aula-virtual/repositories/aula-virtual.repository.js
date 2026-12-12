"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AulaVirtualRepository", {
    enumerable: true,
    get: function() {
        return AulaVirtualRepository;
    }
});
const _common = require("@nestjs/common");
const _database = require("../../../core/database");
const _aulaaccesorepository = require("./aula-acceso.repository");
const _aulaactividadrepository = require("./aula-actividad.repository");
const _aulaentregasrepository = require("./aula-entregas.repository");
const _aulainteraccionrepository = require("./aula-interaccion.repository");
const _aulamaterialesrepository = require("./aula-materiales.repository");
const _aulatareasrepository = require("./aula-tareas.repository");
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
let AulaVirtualRepository = class AulaVirtualRepository {
    findDocenteIdPorPersona(personaId) {
        return this.accesoRepo.findDocenteIdPorPersona(personaId);
    }
    findCurso(cursoSeccionId) {
        return this.accesoRepo.findCurso(cursoSeccionId);
    }
    findPeriodo(periodoId) {
        return this.accesoRepo.findPeriodo(periodoId);
    }
    findPeriodoEnCurso(anioAcademicoId) {
        return this.accesoRepo.findPeriodoEnCurso(anioAcademicoId);
    }
    leerVariableEntera(codigo, porDefecto) {
        return this.accesoRepo.leerVariableEntera(codigo, porDefecto);
    }
    cursosDelDocente(docenteId, anioAcademicoId) {
        return this.accesoRepo.cursosDelDocente(docenteId, anioAcademicoId);
    }
    seccionesDelDocente(docenteId, anioAcademicoId) {
        return this.accesoRepo.seccionesDelDocente(docenteId, anioAcademicoId);
    }
    cursosDelEstudiante(personaId, anioAcademicoId) {
        return this.accesoRepo.cursosDelEstudiante(personaId, anioAcademicoId);
    }
    estudianteTieneMatriculaEnSeccion(personaId, seccionId) {
        return this.accesoRepo.estudianteTieneMatriculaEnSeccion(personaId, seccionId);
    }
    cursosDelAnio(anioAcademicoId) {
        return this.accesoRepo.cursosDelAnio(anioAcademicoId);
    }
    cursosDelApoderado(apoderadoPersonaId, anioAcademicoId) {
        return this.accesoRepo.cursosDelApoderado(apoderadoPersonaId, anioAcademicoId);
    }
    horariosHoyPorCursos(cursoSeccionIds, diaSemana) {
        return this.accesoRepo.horariosHoyPorCursos(cursoSeccionIds, diaSemana);
    }
    apoderadoTieneHijoEnSeccion(apoderadoPersonaId, seccionId) {
        return this.accesoRepo.apoderadoTieneHijoEnSeccion(apoderadoPersonaId, seccionId);
    }
    esApoderadoDeEstudiante(apoderadoPersonaId, estudiantePersonaIdOId) {
        return this.accesoRepo.esApoderadoDeEstudiante(apoderadoPersonaId, estudiantePersonaIdOId);
    }
    estudiantesDeApoderadoEnSeccion(apoderadoPersonaId, seccionId) {
        return this.accesoRepo.estudiantesDeApoderadoEnSeccion(apoderadoPersonaId, seccionId);
    }
    hijosDelApoderado(apoderadoPersonaId, anioAcademicoId) {
        return this.accesoRepo.hijosDelApoderado(apoderadoPersonaId, anioAcademicoId);
    }
    estudiantesDeSeccion(seccionId) {
        return this.accesoRepo.estudiantesDeSeccion(seccionId);
    }
    usuariosConRol(nombresRol) {
        return this.accesoRepo.usuariosConRol(nombresRol);
    }
    usuariosEstudiantesDeSeccion(seccionId, anioAcademicoId) {
        return this.accesoRepo.usuariosEstudiantesDeSeccion(seccionId, anioAcademicoId);
    }
    obtenerAnioPorCursoSeccion(cursoSeccionId) {
        return this.accesoRepo.obtenerAnioPorCursoSeccion(cursoSeccionId);
    }
    obtenerDocenteUsuarioId(cursoSeccionId) {
        return this.accesoRepo.obtenerDocenteUsuarioId(cursoSeccionId);
    }
    obtenerMatriculaActivaEstudiante(personaId, seccionId) {
        return this.accesoRepo.obtenerMatriculaActivaEstudiante(personaId, seccionId);
    }
    listarUnidades(cursoSeccionId, soloPublicadas) {
        return this.materialesRepo.listarUnidades(cursoSeccionId, soloPublicadas);
    }
    findUnidad(unidadId) {
        return this.materialesRepo.findUnidad(unidadId);
    }
    siguienteOrdenUnidad(cursoSeccionId) {
        return this.materialesRepo.siguienteOrdenUnidad(cursoSeccionId);
    }
    crearUnidad(datos) {
        return this.materialesRepo.crearUnidad(datos);
    }
    actualizarUnidad(unidadId, datos) {
        return this.materialesRepo.actualizarUnidad(unidadId, datos);
    }
    listarMateriales(cursoSeccionId, opciones) {
        return this.materialesRepo.listarMateriales(cursoSeccionId, opciones);
    }
    findMaterial(materialId) {
        return this.materialesRepo.findMaterial(materialId);
    }
    siguienteOrdenMaterial(unidadId) {
        return this.materialesRepo.siguienteOrdenMaterial(unidadId);
    }
    crearMaterial(datos) {
        return this.materialesRepo.crearMaterial(datos);
    }
    actualizarMaterial(materialId, datos) {
        return this.materialesRepo.actualizarMaterial(materialId, datos);
    }
    publicarMaterial(materialId, contenido, publicadoEn, actorId) {
        return this.materialesRepo.publicarMaterial(materialId, contenido, publicadoEn, actorId);
    }
    reemplazarContenido(materialId, contenido, actorId) {
        return this.materialesRepo.reemplazarContenido(materialId, contenido, actorId);
    }
    retirarMaterial(materialId) {
        return this.materialesRepo.retirarMaterial(materialId);
    }
    findHorario(horarioId) {
        return this.materialesRepo.findHorario(horarioId);
    }
    bloquesDelCurso(cursoSeccionId) {
        return this.materialesRepo.bloquesDelCurso(cursoSeccionId);
    }
    findSesionDeBloque(horarioId, fecha) {
        return this.materialesRepo.findSesionDeBloque(horarioId, fecha);
    }
    findSolicitudAbierta(materialId) {
        return this.materialesRepo.findSolicitudAbierta(materialId);
    }
    crearSolicitud(datos) {
        return this.materialesRepo.crearSolicitud(datos);
    }
    findSolicitud(solicitudId) {
        return this.materialesRepo.findSolicitud(solicitudId);
    }
    listarSolicitudes(filtro) {
        return this.materialesRepo.listarSolicitudes(filtro);
    }
    historialCambiosFecha(materialId) {
        return this.materialesRepo.historialCambiosFecha(materialId);
    }
    aprobarSolicitud(solicitudId, resueltoPorId, respuesta) {
        return this.materialesRepo.aprobarSolicitud(solicitudId, resueltoPorId, respuesta);
    }
    rechazarSolicitud(solicitudId, resueltoPorId, respuesta) {
        return this.materialesRepo.rechazarSolicitud(solicitudId, resueltoPorId, respuesta);
    }
    seguimiento(periodoId, hoy) {
        return this.materialesRepo.seguimiento(periodoId, hoy);
    }
    listarTareas(cursoSeccionId, opciones) {
        return this.tareasRepo.listarTareas(cursoSeccionId, opciones);
    }
    findTarea(tareaId) {
        return this.tareasRepo.findTarea(tareaId);
    }
    crearTarea(datos) {
        return this.tareasRepo.crearTarea(datos);
    }
    actualizarTarea(tareaId, datos) {
        return this.tareasRepo.actualizarTarea(tareaId, datos);
    }
    publicarTarea(tareaId, publicadaEn) {
        return this.tareasRepo.publicarTarea(tareaId, publicadaEn);
    }
    cerrarTarea(tareaId, cerradaEn) {
        return this.tareasRepo.cerrarTarea(tareaId, cerradaEn);
    }
    eliminarTarea(tareaId) {
        return this.tareasRepo.eliminarTarea(tareaId);
    }
    guardarPreguntasTarea(tareaId, preguntas) {
        return this.tareasRepo.guardarPreguntasTarea(tareaId, preguntas);
    }
    findEntrega(entregaId) {
        return this.entregasRepo.findEntrega(entregaId);
    }
    findEntregasDeTarea(tareaId) {
        return this.entregasRepo.findEntregasDeTarea(tareaId);
    }
    findEntregasDeEstudiante(tareaId, matriculaId) {
        return this.entregasRepo.findEntregasDeEstudiante(tareaId, matriculaId);
    }
    findEntregaActiva(tareaId, matriculaId) {
        return this.entregasRepo.findEntregaActiva(tareaId, matriculaId);
    }
    guardarEntrega(datos) {
        return this.entregasRepo.guardarEntrega(datos);
    }
    calificarEntrega(entregaId, datos) {
        return this.entregasRepo.calificarEntrega(entregaId, datos);
    }
    devolverEntrega(entregaId, retroalimentacion, calificadaPorId) {
        return this.entregasRepo.devolverEntrega(entregaId, retroalimentacion, calificadaPorId);
    }
    findMatriculaDeEstudiante(seccionId, estudiantePersonaIdOId) {
        return this.entregasRepo.findMatriculaDeEstudiante(seccionId, estudiantePersonaIdOId);
    }
    listarEstudiantesDeSeccion(seccionId) {
        return this.entregasRepo.listarEstudiantesDeSeccion(seccionId);
    }
    usuarioDeMatricula(matriculaId) {
        return this.entregasRepo.usuarioDeMatricula(matriculaId);
    }
    valorDeVariable(codigo) {
        return this.entregasRepo.valorDeVariable(codigo);
    }
    usuariosConMatriculaActiva(seccionId) {
        return this.accesoRepo.usuariosConMatriculaActiva(seccionId);
    }
    obtenerPesosVariables() {
        return this.entregasRepo.obtenerPesosVariables();
    }
    findTareasParaVentana(desde, hasta) {
        return this.tareasRepo.findTareasParaVentana(desde, hasta);
    }
    findEstudiantesSinEntrega(tareaId, seccionId, anioAcademicoId) {
        return this.entregasRepo.findEstudiantesSinEntrega(tareaId, seccionId, anioAcademicoId);
    }
    yaSeNotifico(usuarioId, enlaceUrl) {
        return this.tareasRepo.yaSeNotifico(usuarioId, enlaceUrl);
    }
    listarPublicacionesMuro(cursoSeccionId, verOcultos, usuarioId) {
        return this.interaccionRepo.listarPublicacionesMuro(cursoSeccionId, verOcultos, usuarioId);
    }
    obtenerPublicacion(id, usuarioId) {
        return this.interaccionRepo.obtenerPublicacion(id, usuarioId);
    }
    crearPublicacion(...args) {
        return this.interaccionRepo.crearPublicacion(...args);
    }
    votarEncuesta(...args) {
        return this.interaccionRepo.votarEncuesta(...args);
    }
    cerrarEncuesta(...args) {
        return this.interaccionRepo.cerrarEncuesta(...args);
    }
    actualizarPublicacion(...args) {
        return this.interaccionRepo.actualizarPublicacion(...args);
    }
    fijarPublicacion(id, fijada) {
        return this.interaccionRepo.fijarPublicacion(id, fijada);
    }
    listarComentarios(publicacionId, verOcultos) {
        return this.interaccionRepo.listarComentarios(publicacionId, verOcultos);
    }
    obtenerAutoresComentariosDePublicacion(publicacionId) {
        return this.interaccionRepo.obtenerAutoresComentariosDePublicacion(publicacionId);
    }
    obtenerComentario(id) {
        return this.interaccionRepo.obtenerComentario(id);
    }
    crearComentario(...args) {
        return this.interaccionRepo.crearComentario(...args);
    }
    actualizarComentario(id, datos) {
        return this.interaccionRepo.actualizarComentario(id, datos);
    }
    listarMensajesChat(...args) {
        return this.interaccionRepo.listarMensajesChat(...args);
    }
    obtenerMensajeChat(id) {
        return this.interaccionRepo.obtenerMensajeChat(id);
    }
    enviarMensajeChat(...args) {
        return this.interaccionRepo.enviarMensajeChat(...args);
    }
    actualizarUltimaLecturaChat(...args) {
        return this.interaccionRepo.actualizarUltimaLecturaChat(...args);
    }
    contarMensajesNoLeidosChat(cursoSeccionId, usuarioId) {
        return this.interaccionRepo.contarMensajesNoLeidosChat(cursoSeccionId, usuarioId);
    }
    ocultarContenido(...args) {
        return this.interaccionRepo.ocultarContenido(...args);
    }
    restaurarContenido(tipo, id) {
        return this.interaccionRepo.restaurarContenido(tipo, id);
    }
    listarHistorialModeracion(cursoSeccionId) {
        return this.interaccionRepo.listarHistorialModeracion(cursoSeccionId);
    }
    registrarActividad(...args) {
        return this.actividadRepo.registrarActividad(...args);
    }
    obtenerActividadMaterial(materialId, cursoSeccionId) {
        return this.actividadRepo.obtenerActividadMaterial(materialId, cursoSeccionId);
    }
    obtenerActividadTarea(tareaId, cursoSeccionId) {
        return this.actividadRepo.obtenerActividadTarea(tareaId, cursoSeccionId);
    }
    constructor(db, accesoRepo, materialesRepo, tareasRepo, interaccionRepo, actividadRepo, entregasRepo){
        this.accesoRepo = accesoRepo ?? new _aulaaccesorepository.AulaAccesoRepository(db);
        this.materialesRepo = materialesRepo ?? new _aulamaterialesrepository.AulaMaterialesRepository(db);
        this.tareasRepo = tareasRepo ?? new _aulatareasrepository.AulaTareasRepository(db);
        this.entregasRepo = entregasRepo ?? new _aulaentregasrepository.AulaEntregasRepository(db);
        this.interaccionRepo = interaccionRepo ?? new _aulainteraccionrepository.AulaInteraccionRepository(db);
        this.actividadRepo = actividadRepo ?? new _aulaactividadrepository.AulaActividadRepository(db, this.accesoRepo, this.entregasRepo);
    }
};
AulaVirtualRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_param(1, (0, _common.Optional)()),
    _ts_param(2, (0, _common.Optional)()),
    _ts_param(3, (0, _common.Optional)()),
    _ts_param(4, (0, _common.Optional)()),
    _ts_param(5, (0, _common.Optional)()),
    _ts_param(6, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database,
        typeof _aulaaccesorepository.AulaAccesoRepository === "undefined" ? Object : _aulaaccesorepository.AulaAccesoRepository,
        typeof _aulamaterialesrepository.AulaMaterialesRepository === "undefined" ? Object : _aulamaterialesrepository.AulaMaterialesRepository,
        typeof _aulatareasrepository.AulaTareasRepository === "undefined" ? Object : _aulatareasrepository.AulaTareasRepository,
        typeof _aulainteraccionrepository.AulaInteraccionRepository === "undefined" ? Object : _aulainteraccionrepository.AulaInteraccionRepository,
        typeof _aulaactividadrepository.AulaActividadRepository === "undefined" ? Object : _aulaactividadrepository.AulaActividadRepository,
        typeof _aulaentregasrepository.AulaEntregasRepository === "undefined" ? Object : _aulaentregasrepository.AulaEntregasRepository
    ])
], AulaVirtualRepository);

//# sourceMappingURL=aula-virtual.repository.js.map