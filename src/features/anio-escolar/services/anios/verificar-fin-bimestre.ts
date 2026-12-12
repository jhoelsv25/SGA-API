import { BadRequestException, NotFoundException } from "@nestjs/common";
import dayjs from "dayjs";
import { DIAS_AVISO_ANIO_SIGUIENTE } from "../../constants";
import { AnioPersistido } from "../../interfaces";
import { esFechaIso, mensajeSiRangoInvalido, validarBimestres } from "../../utils";
import type { AniosAcademicosServiceDeps, AniosAcademicosServiceCalls } from "./deps";

export async function verificarYNotificarFinBimestre(
  deps: AniosAcademicosServiceDeps,
  calls: AniosAcademicosServiceCalls,
  hoy: string,
): Promise<{
  docentesNotificados: number;
  directivosNotificados: number;
}> {
  if (!deps.notificacionesService) {
    return { docentesNotificados: 0, directivosNotificados: 0 };
  }

  const anio = await calls.anioVigente();
  if (!anio || anio.estado !== "en_curso") {
    return { docentesNotificados: 0, directivosNotificados: 0 };
  }

  // Fin del año: el día de la fecha fin y cada 7 días mientras el año siga sin cerrarse
  const finAnioStr = anio.fechaFin.slice(0, 10);
  const diasDeAtraso = dayjs(hoy).diff(dayjs(finAnioStr), "day");
  const diasParaFinAnio = -diasDeAtraso;
  const siguienteAnio = anio.anio + 1;
  const tocaAvisoFinAnio = diasDeAtraso >= 0 && diasDeAtraso % 7 === 0;
  const tocaAvisoSiguienteAnio = DIAS_AVISO_ANIO_SIGUIENTE.includes(diasParaFinAnio);
  let directivosAnio = 0;
  if (tocaAvisoFinAnio || tocaAvisoSiguienteAnio) {
    const faltaSiguienteAnio = !(await deps.aniosRepository.findByAnio(siguienteAnio));
    const avisos: { titulo: string; mensaje: string }[] = [];

    if (tocaAvisoFinAnio) {
      const bimestresAbiertos = anio.bimestres.filter((b) => b.estado !== "cerrado").length;
      avisos.push({
        titulo: `Año escolar ${anio.anio} cumplió su fecha de término`,
        mensaje:
          bimestresAbiertos === 0
            ? `El año escolar ${anio.anio} terminó el ${finAnioStr} y todos sus periodos están cerrados. Ya puede cerrar el año desde el módulo de Año Escolar.`
            : `El año escolar ${anio.anio} terminó el ${finAnioStr} y aún tiene ${bimestresAbiertos} periodo(s) sin cerrar. Ciérrelos para poder cerrar el año.`,
      });
    }
    if (faltaSiguienteAnio) {
      avisos.push({
        titulo: `Falta crear el año escolar ${siguienteAnio}`,
        mensaje:
          diasParaFinAnio >= 0
            ? `El año escolar ${anio.anio} termina el ${finAnioStr} y todavía no existe el año ${siguienteAnio}. Créelo con sus periodos académicos para poder matricular a los estudiantes.`
            : `El año escolar ${anio.anio} ya terminó y todavía no existe el año ${siguienteAnio}. Créelo con sus periodos académicos para poder matricular a los estudiantes.`,
      });
    }

    if (avisos.length > 0) {
      const directivosUsuarios = await deps.aniosRepository.findDirectivosUsuarios();
      for (const aviso of avisos) {
        for (const usuarioId of directivosUsuarios) {
          await deps.notificacionesService.enviar({
            usuarioId,
            titulo: aviso.titulo,
            mensaje: aviso.mensaje,
            tipo: "alerta",
            enlaceUrl: "/admin/anio-escolar",
            canales: ["in_app", "push"],
          });
          directivosAnio++;
        }
      }
    }
  }

  const bimestreEnCurso = anio.bimestres.find((b) => b.estado === "en_curso");
  if (!bimestreEnCurso) {
    return { docentesNotificados: 0, directivosNotificados: directivosAnio };
  }

  const periodo = anio.tipoPeriodo === "trimestre" ? "Trimestre" : "Bimestre";
  const fechaFinStr = bimestreEnCurso.fechaFin.slice(0, 10);
  const diasRestantes = dayjs(fechaFinStr).diff(dayjs(hoy), "day");

  let docentesNotificados = 0;
  let directivosNotificados = directivosAnio;

  // Caso 1: Faltan 5 días o 2 días -> Notificación preventiva a docentes
  if (diasRestantes === 5 || diasRestantes === 2) {
    const docentesUsuarios = await deps.aniosRepository.findDocentesUsuariosConCarga(anio.id);
    const esUrgente = diasRestantes === 2;
    const titulo = esUrgente
      ? `¡Atención! Faltan 48 horas para el cierre del ${periodo} ${bimestreEnCurso.nombre}`
      : `Aviso preventivo: Cierre del ${periodo} ${bimestreEnCurso.nombre} en ${diasRestantes} días`;

    const mensaje = `El ${periodo} ${bimestreEnCurso.nombre} finaliza el ${fechaFinStr}. Recuerde registrar la asistencia de sus sesiones de clase, calificar las tareas y verificar sus materiales antes del cierre formal del periodo.`;

    for (const usuarioId of docentesUsuarios) {
      await deps.notificacionesService.enviar({
        usuarioId,
        titulo,
        mensaje,
        tipo: esUrgente ? "alerta" : "recordatorio",
        enlaceUrl: "/admin/aula-virtual",
        canales: ["in_app", "push"],
      });
      docentesNotificados++;
    }
  }

  // Caso 2: El día de la fecha de término -> Alerta a Directivos
  if (diasRestantes === 0) {
    const directivosUsuarios = await deps.aniosRepository.findDirectivosUsuarios();
    const titulo = `${periodo} ${bimestreEnCurso.nombre} culminado según calendario`;
    const mensaje = `El ${periodo} ${bimestreEnCurso.nombre} ha cumplido su fecha programada (${fechaFinStr}). Puede revisar el consolidado docente y proceder con el cierre del periodo escolar desde el módulo de Año Escolar.`;

    for (const usuarioId of directivosUsuarios) {
      await deps.notificacionesService.enviar({
        usuarioId,
        titulo,
        mensaje,
        tipo: "alerta",
        enlaceUrl: "/admin/anio-escolar",
        canales: ["in_app", "push"],
      });
      directivosNotificados++;
    }
  }

  return { docentesNotificados, directivosNotificados };
}

export async function anioVigente(
  deps: AniosAcademicosServiceDeps,
): Promise<AnioPersistido | null> {
  return (await deps.aniosRepository.findEnCurso()) ?? (await deps.aniosRepository.findReabierto());
}

export async function requireAnio(
  deps: AniosAcademicosServiceDeps,
  id: string,
): Promise<AnioPersistido> {
  const anio = await deps.aniosRepository.findById(id);
  if (!anio) throw new NotFoundException("Año escolar no encontrado.");
  return anio;
}

export function assertPlanificado(anio: AnioPersistido): void {
  if (anio.estado !== "planificado") {
    throw new BadRequestException("Solo se pueden modificar las fechas de un año planificado.");
  }
}

export function assertRangoAnio(inicio: string, fin: string): void {
  if (!esFechaIso(inicio) || !esFechaIso(fin)) {
    throw new BadRequestException("Indique una fecha válida (AAAA-MM-DD).");
  }
  const mensaje = mensajeSiRangoInvalido(inicio, fin, false);
  if (mensaje) throw new BadRequestException(mensaje);
}

export function assertBimestres(
  anio: Pick<AnioPersistido, "fechaInicio" | "fechaFin" | "tipoPeriodo">,
  bimestres: { numero: number; fechaInicio: string; fechaFin: string }[],
): void {
  for (const bimestre of bimestres) {
    if (!esFechaIso(bimestre.fechaInicio) || !esFechaIso(bimestre.fechaFin)) {
      throw new BadRequestException("Indique una fecha válida (AAAA-MM-DD).");
    }
  }
  const mensaje = validarBimestres(anio, bimestres);
  if (mensaje) throw new BadRequestException(mensaje);
}

export function resumen(anio: AnioPersistido): Record<string, unknown> {
  return {
    anio: anio.anio,
    nombre: anio.nombre,
    fechaInicio: anio.fechaInicio,
    fechaFin: anio.fechaFin,
    estado: anio.estado,
    tipoPeriodo: anio.tipoPeriodo,
    bimestres: anio.bimestres.map((bimestre) => ({
      numero: bimestre.numero,
      fechaInicio: bimestre.fechaInicio,
      fechaFin: bimestre.fechaFin,
      estado: bimestre.estado,
    })),
  };
}

export async function auditarEstado(
  deps: AniosAcademicosServiceDeps,
  tabla: string,
  registroId: string,
  anterior: string,
  nuevo: string,
  actorId: string,
  ip?: string,
): Promise<void> {
  await deps.auditService.log({
    usuarioId: actorId,
    accion: "actualizar",
    tabla,
    registroId,
    valorAnterior: { estado: anterior },
    valorNuevo: { estado: nuevo },
    direccionIp: ip,
  });
}
