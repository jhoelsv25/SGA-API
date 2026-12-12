import { BadRequestException, Injectable, Logger, Optional } from "@nestjs/common";
import { MENU_SESIONES_HOY } from "../../../common/constants";
import { AuditService } from "../../../common/services/audit.service";
import { ahoraEnColegio, minutosDelDia } from "../../marcaciones/utils";
import { NotificacionesService } from "../../notificaciones/notificaciones.service";
import { VariablesSistemaService } from "../../variables-sistema/variables-sistema.service";
import {
  MENSAJES_SESION,
  ROLES_ALERTA_SESION,
  VARIABLES_ALERTA,
  mensajeAlertaMinutos,
  mensajeAlertaSalida,
} from "../constants";
import type {
  AlertaMinutosDocenteDto,
  PanelSesionesResponseDto,
  ReemplazoSesionDto,
  SesionResponseDto,
} from "../dto";
import { SesionesClaseRepository } from "../repositories";
import { apellidoDeNombre, lunesDeLaSemana, viernesDeLaSemana } from "../utils";
import { SesionesCicloService } from "./sesiones-ciclo.service";
import { SesionesContextoHelper } from "./sesiones-contexto.helper";

interface ConfiguracionAlertas {
  salidaMinutos: number | null;
  umbralDia: number | null;
  umbralSemana: number | null;
}

/**
 * Servicio especializado en el panel de seguimiento del Subdirector,
 * evaluación/notificación de alertas y reemplazo de sesiones pendientes (RF-011 HU3).
 */
@Injectable()
export class SesionesPanelService {
  private readonly logger = new Logger(SesionesPanelService.name);

  constructor(
    private readonly repository: SesionesClaseRepository,
    private readonly auditService: AuditService,
    private readonly ctx: SesionesContextoHelper,
    private readonly cicloSvc: SesionesCicloService,
    @Optional() private readonly notificacionesService?: NotificacionesService,
    @Optional() private readonly variablesService?: VariablesSistemaService,
  ) {}

  async panelDeHoy(): Promise<PanelSesionesResponseDto> {
    const panel = await this.calcularPanel();
    await this.notificarAlertas(panel);
    return panel;
  }

  /**
   * Seguimiento por semana: las sesiones del rango tal como están. Las alertas de falta de firma
   * solo aplican al día de hoy, que es cuando todavía se pueden atender.
   */
  async panelDeRango(desde: string, hasta: string): Promise<PanelSesionesResponseDto> {
    const { fecha, hora } = ahoraEnColegio();
    const { toleranciaIngreso } = await this.ctx.configuracion();
    const alertas = await this.configuracionAlertas();
    const minutoActual = minutosDelDia(hora);
    const sesiones = (await this.repository.sesionesEnRango(desde, hasta)).map((s) => {
      const esHoy = s.fecha === fecha;
      return {
        ...s,
        alerta:
          esHoy &&
          s.estado === "pendiente" &&
          minutoActual > minutosDelDia(s.horaInicio) + toleranciaIngreso,
        alertaSalida: esHoy ? this.alertaDeSalida(s, minutoActual, alertas.salidaMinutos) : null,
      };
    });
    const totalAlertas = sesiones.filter((s) => s.alerta || s.alertaSalida).length;
    return { fecha, sesiones, alertasMinutos: [], totalAlertas };
  }

  /** Tarea periódica: avisa alertas a supervisores y recordatorios de inicio a docentes. */
  async evaluarAlertas(): Promise<void> {
    const panel = await this.calcularPanel();
    await this.notificarAlertas(panel);
    await this.notificarRecordatoriosInicioDocente(panel);
  }

  async asignarReemplazo(
    sesionId: string,
    dto: ReemplazoSesionDto,
    actorId: string,
    ip?: string,
  ): Promise<SesionResponseDto> {
    const sesion = await this.ctx.requireSesion(sesionId);
    if (sesion.estado !== "pendiente") {
      throw new BadRequestException(MENSAJES_SESION.REEMPLAZO_SOLO_PENDIENTE);
    }
    if (sesion.docenteId === dto.docenteId) {
      throw new BadRequestException(MENSAJES_SESION.REEMPLAZO_MISMO_DOCENTE);
    }
    await this.ctx.exigirBimestreAbierto(sesion.fecha, sesion.docenteId);
    if (!(await this.repository.docenteActivo(dto.docenteId))) {
      throw new BadRequestException(MENSAJES_SESION.DOCENTE_NO_DISPONIBLE);
    }
    if (!(await this.repository.reemplazar(sesionId, dto.docenteId))) {
      throw new BadRequestException(MENSAJES_SESION.REEMPLAZO_SOLO_PENDIENTE);
    }
    await this.auditService.log({
      usuarioId: actorId,
      accion: "actualizar",
      tabla: "sesiones_clase",
      registroId: sesionId,
      valorAnterior: { docenteId: sesion.docenteId },
      valorNuevo: { docenteId: dto.docenteId, motivo: "reemplazo" },
      direccionIp: ip,
    });
    return this.ctx.requireSesion(sesionId);
  }

  private async calcularPanel(): Promise<PanelSesionesResponseDto> {
    const { fecha, hora } = ahoraEnColegio();
    await this.cicloSvc.asegurarGeneracion(fecha);
    const { toleranciaIngreso } = await this.ctx.configuracion();
    const alertas = await this.configuracionAlertas();
    const minutoActual = minutosDelDia(hora);
    const sesiones = (await this.repository.sesionesDelDia(fecha)).map((s) => ({
      ...s,
      alerta:
        s.estado === "pendiente" && minutoActual > minutosDelDia(s.horaInicio) + toleranciaIngreso,
      alertaSalida: this.alertaDeSalida(s, minutoActual, alertas.salidaMinutos),
    }));
    const alertasMinutos = await this.alertasDeMinutos(fecha, alertas);
    const totalAlertas =
      sesiones.filter((s) => s.alerta || s.alertaSalida).length + alertasMinutos.length;
    return { fecha, sesiones, alertasMinutos, totalAlertas };
  }

  private alertaDeSalida(
    s: SesionResponseDto,
    minutoActual: number,
    anticipacion: number | null,
  ): string | null {
    if (anticipacion === null || s.estado !== "en_curso" || s.horaSalida) return null;
    const faltan = minutosDelDia(s.horaFin) - minutoActual;
    if (faltan > anticipacion) return null;
    return mensajeAlertaSalida(
      s.cursoNombre,
      s.seccionNombre,
      apellidoDeNombre(s.docenteNombre),
      Math.max(0, faltan),
    );
  }

  private async alertasDeMinutos(
    fecha: string,
    cfg: ConfiguracionAlertas,
  ): Promise<AlertaMinutosDocenteDto[]> {
    const resultado: AlertaMinutosDocenteDto[] = [];
    const periodos = [
      { periodo: "dia" as const, umbral: cfg.umbralDia, desde: fecha, hasta: fecha },
      {
        periodo: "semana" as const,
        umbral: cfg.umbralSemana,
        desde: lunesDeLaSemana(fecha),
        hasta: viernesDeLaSemana(fecha),
      },
    ];
    for (const { periodo, umbral, desde, hasta } of periodos) {
      if (!umbral) continue;
      const filas = await this.repository.minutosPerdidosPorDocente(desde, hasta);
      for (const f of filas.filter((x) => x.minutos >= umbral)) {
        resultado.push({
          docenteId: f.docenteId,
          docenteNombre: f.docenteNombre,
          periodo,
          minutos: f.minutos,
          umbral,
          mensaje: mensajeAlertaMinutos(
            apellidoDeNombre(f.docenteNombre),
            f.minutos,
            umbral,
            periodo,
          ),
        });
      }
    }
    return resultado;
  }

  private async notificarAlertas(panel: PanelSesionesResponseDto): Promise<void> {
    if (!this.notificacionesService) return;
    try {
      const pendientes: { clave: string; mensaje: string; sesionId: string | null }[] = [];
      for (const s of panel.sesiones) {
        if (s.alertaSalida) {
          pendientes.push({ clave: `salida:${s.id}`, mensaje: s.alertaSalida, sesionId: s.id });
        }
      }
      for (const a of panel.alertasMinutos) {
        const inicio = a.periodo === "dia" ? panel.fecha : lunesDeLaSemana(panel.fecha);
        pendientes.push({
          clave: `minutos-${a.periodo}:${a.docenteId}:${inicio}`,
          mensaje: a.mensaje,
          sesionId: null,
        });
      }
      if (pendientes.length === 0) return;
      const destinatarios = [...new Set(await this.repository.usuariosConRol(ROLES_ALERTA_SESION))];
      for (const p of pendientes) {
        if (!(await this.repository.registrarAlertaEnviada(p.clave))) continue;
        for (const usuarioId of destinatarios) {
          await this.notificacionesService.enviar({
            usuarioId,
            titulo: "Alerta de seguimiento docente",
            mensaje: p.mensaje,
            tipo: "alerta",
            enlaceUrl: MENU_SESIONES_HOY,
            sesionClaseId: p.sesionId,
          });
        }
      }
    } catch (error) {
      this.logger.warn(
        `No se pudieron enviar las alertas de sesiones: ${(error as Error).message}`,
      );
    }
  }

  /**
   * Envía recordatorio al docente 5 minutos antes del inicio y a la hora exacta de inicio
   * de cada sesión `pendiente` del día (una sola vez por sesión y momento).
   */
  private async notificarRecordatoriosInicioDocente(
    panel: PanelSesionesResponseDto,
  ): Promise<void> {
    if (!this.notificacionesService || !this.repository.mapaUsuariosDeDocentes) return;
    try {
      if (this.variablesService) {
        const activo = await this.variablesService.isActiva(
          "notificacion.recordatorio_sesiones_docente",
          true,
        );
        if (!activo) return;
      }

      const minutoActual = minutosDelDia(ahoraEnColegio().hora);
      const avisos: {
        clave: string;
        docenteId: string;
        sesionId: string;
        titulo: string;
        mensaje: string;
      }[] = [];

      for (const s of panel.sesiones) {
        if (s.estado !== "pendiente") continue;
        const faltan = minutosDelDia(s.horaInicio) - minutoActual;

        if (faltan > 0 && faltan <= 5) {
          avisos.push({
            clave: `inicio-5m:${s.id}`,
            docenteId: s.docenteId,
            sesionId: s.id,
            titulo:
              faltan === 1 ? "Su clase inicia en 1 minuto" : `Su clase inicia en ${faltan} minutos`,
            mensaje: `${s.cursoNombre} – ${s.seccionNombre} (${s.horaInicio}–${s.horaFin}). Recuerde acercarse al kiosko para firmar su ingreso.`,
          });
        } else if (faltan <= 0 && faltan >= -1) {
          avisos.push({
            clave: `inicio-exacto:${s.id}`,
            docenteId: s.docenteId,
            sesionId: s.id,
            titulo: "Su clase está iniciando ahora",
            mensaje: `${s.cursoNombre} – ${s.seccionNombre} (${s.horaInicio}–${s.horaFin}). Ya es la hora de inicio; firme su ingreso en el kiosko.`,
          });
        }
      }

      if (avisos.length === 0) return;
      const docenteIds = [...new Set(avisos.map((a) => a.docenteId))];
      const usuariosPorDocente = await this.repository.mapaUsuariosDeDocentes(docenteIds);

      for (const aviso of avisos) {
        const usuarioId = usuariosPorDocente.get(aviso.docenteId);
        if (!usuarioId) continue;
        if (!(await this.repository.registrarAlertaEnviada(aviso.clave))) continue;
        await this.notificacionesService.enviar({
          usuarioId,
          titulo: aviso.titulo,
          mensaje: aviso.mensaje,
          tipo: "recordatorio",
          enlaceUrl: "/admin/mi-clase",
          sesionClaseId: aviso.sesionId,
        });
      }
    } catch (error) {
      this.logger.warn(
        `No se pudieron enviar los recordatorios de inicio de sesión: ${(error as Error).message}`,
      );
    }
  }

  private async configuracionAlertas(): Promise<ConfiguracionAlertas> {
    const valores = await this.repository.valoresVariables(Object.values(VARIABLES_ALERTA));
    const entero = (codigo: string): number | null => {
      const n = Number.parseInt(valores.get(codigo) ?? "", 10);
      return Number.isNaN(n) || n < 0 ? null : n;
    };
    return {
      salidaMinutos: entero(VARIABLES_ALERTA.SALIDA_MINUTOS),
      umbralDia: entero(VARIABLES_ALERTA.UMBRAL_DIA),
      umbralSemana: entero(VARIABLES_ALERTA.UMBRAL_SEMANA),
    };
  }
}
