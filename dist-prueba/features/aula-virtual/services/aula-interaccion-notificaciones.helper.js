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
    get avisarComentarioMuro () {
        return avisarComentarioMuro;
    },
    get avisarPublicacionMuro () {
        return avisarPublicacionMuro;
    }
});
async function avisarPublicacionMuro(repository, notificaciones, curso, autorUsuarioId, publicacion) {
    const estudianteUsuarioIds = await repository.usuariosEstudiantesDeSeccion(curso.seccionId, curso.anioAcademicoId);
    const docenteUsuarioId = await repository.obtenerDocenteUsuarioId(curso.id);
    const destinatarios = new Set();
    for (const id of estudianteUsuarioIds){
        if (id && id !== autorUsuarioId) destinatarios.add(id);
    }
    if (docenteUsuarioId && docenteUsuarioId !== autorUsuarioId) {
        destinatarios.add(docenteUsuarioId);
    }
    const preview = publicacion.contenido ? publicacion.contenido.slice(0, 80) : "Nuevo archivo o enlace adjunto";
    await Promise.all(Array.from(destinatarios).map((usuarioId)=>notificaciones.enviar({
            usuarioId,
            titulo: `Nueva publicación en ${curso.cursoNombre}`,
            mensaje: preview,
            tipo: "informacion",
            enlaceUrl: `/admin/aula-virtual/${curso.id}?tab=muro&publicacionId=${publicacion.id}`
        })));
}
async function avisarComentarioMuro(repository, notificaciones, curso, publicacion, autor, comentario) {
    const [docenteUsuarioId, autoresPrevios] = await Promise.all([
        repository.obtenerDocenteUsuarioId(curso.id),
        repository.obtenerAutoresComentariosDePublicacion?.(publicacion.id) ?? Promise.resolve([])
    ]);
    const destinatarios = new Set();
    if (publicacion.autorId && publicacion.autorId !== autor.id) {
        destinatarios.add(publicacion.autorId);
    }
    if (docenteUsuarioId && docenteUsuarioId !== autor.id) {
        destinatarios.add(docenteUsuarioId);
    }
    for (const id of autoresPrevios){
        if (id && id !== autor.id) destinatarios.add(id);
    }
    if (destinatarios.size === 0) return;
    const quien = comentario.autorNombre || autor.username;
    const preview = `${quien}: ${comentario.contenido.slice(0, 90)}`;
    await Promise.all(Array.from(destinatarios).map((usuarioId)=>notificaciones.enviar({
            usuarioId,
            titulo: `Nuevo comentario en ${curso.cursoNombre}`,
            mensaje: preview,
            tipo: "informacion",
            enlaceUrl: `/admin/aula-virtual/${curso.id}?tab=muro&publicacionId=${publicacion.id}`
        })));
}

//# sourceMappingURL=aula-interaccion-notificaciones.helper.js.map