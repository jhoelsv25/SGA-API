import { BadRequestException, ForbiddenException, NotFoundException } from "@nestjs/common";
import { fechaHoyLima } from "../../../../common/utils/fecha-lima.util";
import {
  MENSAJES_LIBRETAS,
  ROLES_HISTORIAL,
  mensajeNoDisponible,
  mensajePublicadas,
  mensajeVistaPrevia,
} from "../../constants";
import type {
  ActorLibreta,
  AlcanceLibreta,
  ArchivoCarga,
  AsignacionManual,
  PublicacionPersistida,
} from "../../interfaces";
import { resumirClasificacion } from "../../utils";
import type { LibretasServiceDeps, LibretasServiceCalls } from "./deps";
import { exigirAnioAbierto, periodoDelAnio } from "./periodo-del-anio";
import { clasificar } from "./clasificar";
import { revisarLote } from "./importar-contenido";
import { generarLibreta } from "../../utils/generar-libreta";
import { estaATiempo } from "../../utils";
import type { PublicacionLista } from "./shared";

interface PublicacionNotificable extends PublicacionPersistida {
  usuarioEstudianteId: string | null;
  usuarioApoderadoId: string | null;
}

export async function vistaPrevia(
  deps: LibretasServiceDeps,
  calls: LibretasServiceCalls,
  seccionId: string,
  periodoId: string,
  archivos: ArchivoCarga[],
  actor: ActorLibreta,
  incluirGrafica = false,
) {
  calls.validarArchivos(archivos);
  const periodo = await periodoDelAnio(deps, periodoId);
  await calls.exigirProgramacion(periodoId);
  await calls.exigirAlcance(actor, seccionId);
  const estudiantes = await deps.repository.listarDeSeccion(seccionId, periodoId);
  if (deps.importarContenido) {
    const otras = await deps.repository.listarCodigosOtrasSecciones(
      periodo.anioAcademicoId,
      seccionId,
    );
    const revisiones = await revisarLote(
      archivos,
      calls.candidatos(estudiantes, otras),
      incluirGrafica,
    );
    const asignadas = revisiones.flatMap(({ clasificacion, contenido }) =>
      clasificacion?.tipo === "asignada" && contenido
        ? [
            {
              nombreArchivo: clasificacion.nombreArchivo,
              matriculaId: clasificacion.matriculaId,
              nombreCompleto: clasificacion.nombreCompleto,
              asignacion: clasificacion.asignacion,
              metodoReconocimiento: "contenido" as const,
              estado: clasificacion.estado,
              ...(incluirGrafica ? { contenido } : {}),
            },
          ]
        : [],
    );
    const rechazadas = revisiones.flatMap(({ archivo, error }) =>
      error ? [{ nombreArchivo: archivo.nombre, mensaje: error }] : [],
    );
    const otraSeccion = revisiones.flatMap(({ clasificacion }) =>
      clasificacion?.tipo === "otra_seccion"
        ? [
            {
              nombreArchivo: clasificacion.nombreArchivo,
              nombreEstudiante: clasificacion.nombreEstudiante,
              mensaje: clasificacion.mensaje,
            },
          ]
        : [],
    );
    return {
      mensaje: `${asignadas.length} listas para importar, ${rechazadas.length} para revisar y ${otraSeccion.length} de otra sección.`,
      asignadas,
      rechazadas,
      sinReconocer: [],
      otraSeccion,
      estudiantes: [],
    };
  }
  const clasificados = await clasificar(
    deps,
    calls,
    seccionId,
    periodoId,
    periodo.anioAcademicoId,
    archivos,
  );
  const resumen = resumirClasificacion(clasificados);
  return {
    mensaje: mensajeVistaPrevia(
      resumen.asignadas.length,
      resumen.sinReconocer.length,
      resumen.otraSeccion.length,
    ),
    asignadas: resumen.asignadas.map((item) => ({
      nombreArchivo: item.nombreArchivo,
      matriculaId: item.matriculaId,
      nombreCompleto: item.nombreCompleto,
      asignacion: item.asignacion,
      metodoReconocimiento: item.metodoReconocimiento ?? "nombre",
      estado: item.estado,
    })),
    sinReconocer: resumen.sinReconocer,
    otraSeccion: resumen.otraSeccion,
    estudiantes: estudiantes.map((item) => ({
      matriculaId: item.matriculaId,
      nombreCompleto: item.nombreCompleto,
      estado: item.estado,
    })),
  };
}

export async function publicar(
  deps: LibretasServiceDeps,
  calls: LibretasServiceCalls,
  seccionId: string,
  periodoId: string,
  archivos: ArchivoCarga[],
  asignaciones: AsignacionManual[],
  actor: ActorLibreta,
  ip?: string,
) {
  calls.validarArchivos(archivos);
  const periodo = await periodoDelAnio(deps, periodoId);
  exigirAnioAbierto(periodo);
  await calls.exigirProgramacion(periodoId);
  await calls.exigirAlcance(actor, seccionId);

  const deSeccion = await deps.repository.listarDeSeccion(seccionId, periodoId);
  const otras = await deps.repository.listarCodigosOtrasSecciones(
    periodo.anioAcademicoId,
    seccionId,
  );
  const candidatos = calls.candidatos(deSeccion, otras);
  const porMatricula = new Map(deSeccion.map((item) => [item.matriculaId, item]));
  const manualPorNombre = new Map(asignaciones.map((item) => [item.nombreArchivo, item]));
  const lista: PublicacionLista[] = deps.importarContenido
    ? (await revisarLote(archivos, candidatos, true)).map(
        ({ archivo, clasificacion, contenido, error }) => {
          const fila =
            clasificacion?.tipo === "asignada"
              ? porMatricula.get(clasificacion.matriculaId)
              : undefined;
          if (clasificacion?.tipo !== "asignada" || !fila?.fechaLimite || !contenido) {
            throw new BadRequestException(
              `${archivo.nombre}: ${error ?? (clasificacion?.tipo === "otra_seccion" ? clasificacion.mensaje : MENSAJES_LIBRETAS.ASIGNACION_INVALIDA)}`,
            );
          }
          const ajuste = manualPorNombre.get(archivo.nombre);
          if (ajuste && ajuste.matriculaId !== fila.matriculaId) {
            throw new BadRequestException(MENSAJES_LIBRETAS.ASIGNACION_INVALIDA);
          }
          const esReemplazo = clasificacion.estado !== "pendiente";
          const motivo = ajuste?.motivo?.trim() || null;
          if (esReemplazo && !motivo) {
            throw new BadRequestException(MENSAJES_LIBRETAS.REEMPLAZO_SIN_MOTIVO);
          }
          return {
            item: clasificacion,
            contenido,
            buffer: archivo.buffer,
            tamanoBytes: archivo.tamanoBytes,
            motivo: esReemplazo ? motivo : null,
            esReemplazo,
            estado: esReemplazo
              ? clasificacion.estado
              : estaATiempo(fila.fechaLimite)
                ? "a_tiempo"
                : "fuera_de_plazo",
          };
        },
      )
    : await calls.armarPublicacion(archivos, candidatos, porMatricula, otras, manualPorNombre);

  if (lista.length === 0) {
    throw new BadRequestException(MENSAJES_LIBRETAS.SIN_ASIGNADAS);
  }

  const persistidos: PublicacionNotificable[] = [];
  for (const entrada of lista) {
    const archivoUrl = entrada.contenido ? null : await deps.archivos.guardar(entrada.buffer);
    persistidos.push({
      libretaId: entrada.item.libretaId,
      nombreOriginal: entrada.item.nombreArchivo,
      archivoUrl,
      ...(entrada.contenido ? { contenido: entrada.contenido } : {}),
      tamanoBytes: entrada.tamanoBytes,
      asignacion: entrada.item.asignacion,
      codigoLeido: entrada.item.codigoLeido,
      motivo: entrada.motivo,
      esReemplazo: entrada.esReemplazo,
      estado: entrada.estado,
      usuarioEstudianteId: entrada.item.usuarioEstudianteId,
      usuarioApoderadoId: entrada.item.usuarioApoderadoId,
    });
  }

  await deps.repository.publicar(
    persistidos.map(({ usuarioEstudianteId: _est, usuarioApoderadoId: _apo, ...item }) => item),
    actor.id,
  );
  await calls.notificarPublicacion(persistidos, periodo.nombre);

  await deps.auditService.log({
    usuarioId: actor.id,
    accion: "crear",
    tabla: "libretas",
    registroId: periodoId,
    valorNuevo: {
      seccionId,
      cantidad: persistidos.length,
      manuales: persistidos
        .filter((item) => item.asignacion === "manual")
        .map((item) => item.libretaId),
      reemplazos: persistidos
        .filter((item) => item.esReemplazo)
        .map((item) => ({
          libretaId: item.libretaId,
          motivo: item.motivo,
        })),
    },
    direccionIp: ip,
  });

  return { mensaje: mensajePublicadas(persistidos.length), cantidad: persistidos.length };
}

export async function cambiarAlcance(
  deps: LibretasServiceDeps,
  rolId: string,
  alcance: AlcanceLibreta,
  actor: ActorLibreta,
  ip?: string,
) {
  if (actor.role.toLowerCase() !== "administrador") {
    throw new ForbiddenException(MENSAJES_LIBRETAS.ALCANCE_DENEGADO);
  }
  const anterior = await deps.repository.guardarAlcance(rolId, alcance, actor.id);
  await deps.auditService.log({
    usuarioId: actor.id,
    accion: "actualizar",
    tabla: "libreta_alcances",
    registroId: rolId,
    valorAnterior: { alcance: anterior },
    valorNuevo: { alcance },
    direccionIp: ip,
  });
  return { rolId, alcance };
}

export async function listarAlcances(deps: LibretasServiceDeps, actor: ActorLibreta) {
  if (actor.role.toLowerCase() !== "administrador") {
    throw new ForbiddenException(MENSAJES_LIBRETAS.ALCANCE_DENEGADO);
  }
  return deps.repository.listarAlcances();
}

export async function seguimiento(
  deps: LibretasServiceDeps,
  calls: LibretasServiceCalls,
  periodoId: string,
  actor: ActorLibreta,
) {
  await calls.periodoDelAnio(periodoId);
  const alcance = await calls.alcanceEfectivo(actor);
  const seccionIds =
    alcance === "colegio"
      ? undefined
      : await deps.repository.seccionesDePersona(actor.personaId, alcance ?? "tutoria");
  const secciones = await deps.repository.seguimiento(periodoId, seccionIds);
  return {
    secciones: secciones.map((seccion) => {
      const programadas = seccion.aTiempo + seccion.fueraDePlazo + seccion.pendientes;
      return {
        ...seccion,
        programadas,
        porcentajeATiempo:
          programadas === 0 ? 0 : Math.round((seccion.aTiempo / programadas) * 100),
      };
    }),
  };
}

export async function detalle(
  deps: LibretasServiceDeps,
  calls: LibretasServiceCalls,
  seccionId: string,
  periodoId: string,
  actor: ActorLibreta,
) {
  await calls.periodoDelAnio(periodoId);
  await calls.exigirAlcance(actor, seccionId);
  return deps.repository.detalleSeccion(seccionId, periodoId);
}

export async function misLibretas(deps: LibretasServiceDeps, actor: ActorLibreta) {
  const filas = await deps.repository.misLibretas(actor.personaId, actor.role);
  return {
    libretas: filas.map((fila) => ({
      id: fila.id,
      periodoId: fila.periodoId,
      bimestre: fila.bimestre,
      estado: fila.estado,
      fechaLimite: fila.fechaLimite,
      estudianteNombre: fila.estudianteNombre,
      disponible: fila.estado !== "pendiente",
      mensaje: fila.estado === "pendiente" ? mensajeNoDisponible(fila.bimestre) : null,
    })),
  };
}

export async function abrir(
  deps: LibretasServiceDeps,
  calls: LibretasServiceCalls,
  libretaId: string,
  actor: ActorLibreta,
  ip?: string,
) {
  const libreta = await deps.repository.obtenerParaApertura(libretaId);
  if (!libreta) throw new NotFoundException(MENSAJES_LIBRETAS.LIBRETA_NO_ENCONTRADA);

  const esFamilia =
    libreta.estudiantePersonaId === actor.personaId ||
    libreta.apoderadoPersonaIds.includes(actor.personaId);
  if (!esFamilia) {
    const alcance = await calls.alcanceEfectivo(actor);
    if (alcance !== "colegio") {
      const secciones = await deps.repository.seccionesDePersona(
        actor.personaId,
        alcance ?? "tutoria",
      );
      if (!secciones.includes(libreta.seccionId)) {
        throw new ForbiddenException(MENSAJES_LIBRETAS.ACCESO_DENEGADO);
      }
    }
  }

  if (libreta.estado === "pendiente" || (!libreta.archivoUrl && !libreta.contenido)) {
    throw new BadRequestException(mensajeNoDisponible(libreta.bimestre));
  }

  if (esFamilia && !libreta.vistoEn) {
    await deps.repository.registrarPrimeraVista(libretaId, actor.id);
    await deps.auditService.log({
      usuarioId: actor.id,
      accion: "actualizar",
      tabla: "libretas",
      registroId: libretaId,
      valorNuevo: { primeraVista: true },
      direccionIp: ip,
    });
  }

  if (libreta.contenido) {
    return { documento: generarLibreta(libreta.contenido), nombre: "libreta-sga.pdf" };
  }

  return {
    ruta: libreta.archivoUrl ? deps.archivos.rutaAbsoluta(libreta.archivoUrl) : null,
    nombre: libreta.nombreArchivo ?? "libreta.pdf",
  };
}

export async function historial(deps: LibretasServiceDeps, libretaId: string, actor: ActorLibreta) {
  if (!ROLES_HISTORIAL.includes(actor.role.toLowerCase() as (typeof ROLES_HISTORIAL)[number])) {
    throw new ForbiddenException(MENSAJES_LIBRETAS.HISTORIAL_DENEGADO);
  }
  const libreta = await deps.repository.obtenerParaApertura(libretaId);
  if (!libreta) throw new NotFoundException(MENSAJES_LIBRETAS.LIBRETA_NO_ENCONTRADA);
  const archivos = await deps.repository.historial(libretaId);
  return {
    libretaId,
    bimestre: libreta.bimestre,
    archivos: archivos.map((archivo) => ({ ...archivo, vigencia: archivo.vigente ? 1 : 0 })),
  };
}

export async function contexto(
  deps: LibretasServiceDeps,
  calls: LibretasServiceCalls,
  actor: ActorLibreta,
) {
  const anioId = await deps.repository.anioDeTrabajo(deps.anioLectivo.id());
  const alcance = await calls.alcanceEfectivo(actor);
  const [periodos, secciones] = await Promise.all([
    deps.repository.listarPeriodos(anioId),
    deps.repository.listarSecciones(anioId),
  ]);
  const permitidas =
    alcance === "colegio"
      ? null
      : new Set(await deps.repository.seccionesDePersona(actor.personaId, alcance ?? "tutoria"));

  const hoy = fechaHoyLima();

  return {
    puedeProgramar: calls.puedeProgramar(actor),
    esAdministrador: actor.role.toLowerCase() === "administrador",
    alcance,
    periodos: periodos.map((periodo) => ({
      id: periodo.id,
      nombre: periodo.nombre,
      fechaLimite: periodo.fechaLimite,
      fechaInicio: periodo.fechaInicio ?? null,
      fechaFin: periodo.fechaFin ?? null,
      programada: periodo.fechaLimite !== null,
      vigente:
        periodo.fechaInicio != null &&
        periodo.fechaFin != null &&
        hoy >= periodo.fechaInicio &&
        hoy <= periodo.fechaFin,
    })),
    secciones: secciones.filter((seccion) => !permitidas || permitidas.has(seccion.id)),
  };
}
