import type { AuthenticatedUser } from "../../auth/interfaces/jwt-payload.interface";
import type { NotificacionesService } from "../../notificaciones/notificaciones.service";
import type { ComentarioMuroFila, CursoAula, PublicacionMuroFila } from "../interfaces";
import type { AulaVirtualRepository } from "../repositories";

/**
 * Envía notificaciones de nuevas publicaciones en el muro a todos los participantes
 * del curso excepto el autor.
 */
export async function avisarPublicacionMuro(
  repository: AulaVirtualRepository,
  notificaciones: NotificacionesService,
  curso: CursoAula,
  autorUsuarioId: string,
  publicacion: PublicacionMuroFila,
): Promise<void> {
  const estudianteUsuarioIds = await repository.usuariosEstudiantesDeSeccion(
    curso.seccionId,
    curso.anioAcademicoId,
  );
  const docenteUsuarioId = await repository.obtenerDocenteUsuarioId(curso.id);

  const destinatarios = new Set<string>();
  for (const id of estudianteUsuarioIds) {
    if (id && id !== autorUsuarioId) destinatarios.add(id);
  }
  if (docenteUsuarioId && docenteUsuarioId !== autorUsuarioId) {
    destinatarios.add(docenteUsuarioId);
  }

  const preview = publicacion.contenido
    ? publicacion.contenido.slice(0, 80)
    : "Nuevo archivo o enlace adjunto";

  await Promise.all(
    Array.from(destinatarios).map((usuarioId) =>
      notificaciones.enviar({
        usuarioId,
        titulo: `Nueva publicación en ${curso.cursoNombre}`,
        mensaje: preview,
        tipo: "informacion",
        enlaceUrl: `/admin/aula-virtual/${curso.id}?tab=muro&publicacionId=${publicacion.id}`,
      }),
    ),
  );
}

/**
 * Notifica un comentario nuevo al autor de la publicación, al docente del curso
 * y a quienes ya comentaron el hilo (sin duplicar ni notificar al propio autor).
 */
export async function avisarComentarioMuro(
  repository: AulaVirtualRepository,
  notificaciones: NotificacionesService,
  curso: CursoAula,
  publicacion: PublicacionMuroFila,
  autor: AuthenticatedUser,
  comentario: ComentarioMuroFila,
): Promise<void> {
  const [docenteUsuarioId, autoresPrevios] = await Promise.all([
    repository.obtenerDocenteUsuarioId(curso.id),
    repository.obtenerAutoresComentariosDePublicacion?.(publicacion.id) ?? Promise.resolve([]),
  ]);

  const destinatarios = new Set<string>();
  if (publicacion.autorId && publicacion.autorId !== autor.id) {
    destinatarios.add(publicacion.autorId);
  }
  if (docenteUsuarioId && docenteUsuarioId !== autor.id) {
    destinatarios.add(docenteUsuarioId);
  }
  for (const id of autoresPrevios) {
    if (id && id !== autor.id) destinatarios.add(id);
  }

  if (destinatarios.size === 0) return;

  const quien = comentario.autorNombre || autor.username;
  const preview = `${quien}: ${comentario.contenido.slice(0, 90)}`;

  await Promise.all(
    Array.from(destinatarios).map((usuarioId) =>
      notificaciones.enviar({
        usuarioId,
        titulo: `Nuevo comentario en ${curso.cursoNombre}`,
        mensaje: preview,
        tipo: "informacion",
        enlaceUrl: `/admin/aula-virtual/${curso.id}?tab=muro&publicacionId=${publicacion.id}`,
      }),
    ),
  );
}
