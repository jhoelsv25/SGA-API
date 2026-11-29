import { Injectable } from "@nestjs/common";
import { BiometricoService } from "../../biometrico/biometrico.service";
import { ControlDiarioService } from "../control-diario.service";
import { MarcacionesBiometricasRepository } from "../repositories";
import { observacionesDelDia } from "./conciliacion.util";

/** Una sola vista de las marcas de un día: reloj, kioskos y registro manual (solo lectura). */
@Injectable()
export class ConciliacionService {
  constructor(
    private readonly control: ControlDiarioService,
    private readonly crudas: MarcacionesBiometricasRepository,
    private readonly biometrico: BiometricoService,
  ) {}

  async delDia(fechaPedida?: string) {
    const dia = await this.control.delDia(fechaPedida);
    const [marcas, sincronizaciones] = await Promise.all([
      this.crudas.delDia(dia.fecha),
      this.biometrico.listarSincronizaciones(),
    ]);

    const codigos = [...new Set(marcas.map((m) => m.codigoUsuario.trim()))];
    const personaDe = new Map(
      await Promise.all(
        codigos.map(async (codigo) => [codigo, await this.crudas.buscarPersonaId(codigo)] as const),
      ),
    );

    const personas = dia.personas
      .map((p) => {
        const reloj = marcas
          .filter((m) => personaDe.get(m.codigoUsuario.trim()) === p.personaId)
          .map((m) => ({ hora: m.fechaHora.slice(11, 16), estado: m.estado, motivo: m.motivo }));
        return {
          personaId: p.personaId,
          nombreCompleto: p.nombreCompleto,
          tipoPersona: p.tipoPersona,
          entrada: p.entrada,
          salida: p.salida,
          reloj,
          sesiones: p.sesiones,
          observaciones: observacionesDelDia({
            esDiaPasado: !dia.esHoy,
            tieneEntrada: p.entrada !== null,
            tieneSalida: p.salida !== null,
            estadosReloj: reloj.map((m) => m.estado),
            sesiones: p.sesiones,
          }),
        };
      })
      // Quien no dejó ninguna marca ni firma ni tiene observaciones se ve en el Control diario.
      .filter(
        (p) =>
          p.entrada !== null ||
          p.salida !== null ||
          p.reloj.length > 0 ||
          p.observaciones.length > 0 ||
          p.sesiones.some((s) => s.horaIngreso !== null),
      );

    const identificadas = new Set(dia.personas.map((p) => p.personaId));
    return {
      fecha: dia.fecha,
      esHoy: dia.esHoy,
      personas,
      marcasSinPersona: marcas
        .filter((m) => {
          const personaId = personaDe.get(m.codigoUsuario.trim());
          return !personaId || !identificadas.has(personaId);
        })
        .map((m) => ({
          codigo: m.codigoUsuario,
          hora: m.fechaHora.slice(11, 16),
          estado: m.estado,
          motivo: m.motivo,
        })),
      sincronizaciones,
    };
  }
}
