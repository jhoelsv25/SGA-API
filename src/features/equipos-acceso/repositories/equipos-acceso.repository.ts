import { Inject, Injectable } from "@nestjs/common";
import { and, desc, eq, sql } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import { Database, DRIZZLE } from "../../../core/database";
import { equiposAcceso, usuarios } from "../../../core/database/schema";
import { EstadoEquipoAcceso } from "../constants";
import { EquipoAccesoResponseDto } from "../dto";
import {
  EquipoDeUsuario,
  IEquiposAccesoRepository,
  ResolucionEquipoAcceso,
  UsuarioCuentaEquipo,
} from "../interfaces";

const resolutor = alias(usuarios, "resolutor");

@Injectable()
export class EquiposAccesoRepository implements IEquiposAccesoRepository {
  constructor(@Inject(DRIZZLE) private readonly db: Database) {}

  private seleccion() {
    return this.db
      .select({
        id: equiposAcceso.id,
        usuarioId: equiposAcceso.usuarioId,
        nombreUsuario: usuarios.nombreUsuario,
        nombre: equiposAcceso.nombre,
        plataforma: equiposAcceso.plataforma,
        estado: equiposAcceso.estado,
        solicitadoEn: equiposAcceso.solicitadoEn,
        resueltoEn: equiposAcceso.resueltoEn,
        resueltoPor: resolutor.nombreUsuario,
        motivo: equiposAcceso.motivo,
        ultimoAcceso: equiposAcceso.ultimoAcceso,
        vigenteHasta: equiposAcceso.vigenteHasta,
        ip: equiposAcceso.ip,
      })
      .from(equiposAcceso)
      .innerJoin(usuarios, eq(usuarios.id, equiposAcceso.usuarioId))
      .leftJoin(resolutor, eq(resolutor.id, equiposAcceso.resueltoPor));
  }

  private aDto(
    fila: Awaited<ReturnType<EquiposAccesoRepository["seleccion"]>>[number],
  ): EquipoAccesoResponseDto {
    return { ...fila, estado: fila.estado as EstadoEquipoAcceso };
  }

  async findAll(
    estado?: EstadoEquipoAcceso,
    plataforma?: number,
  ): Promise<EquipoAccesoResponseDto[]> {
    const condiciones = [
      estado === undefined ? undefined : eq(equiposAcceso.estado, estado),
      plataforma === undefined ? undefined : eq(equiposAcceso.plataforma, plataforma),
    ].filter((c) => c !== undefined);
    const consulta = this.seleccion();
    const filtrada = condiciones.length > 0 ? consulta.where(and(...condiciones)) : consulta;
    const filas = await filtrada.orderBy(desc(equiposAcceso.solicitadoEn));
    return filas.map((f) => this.aDto(f));
  }

  async findById(id: string): Promise<EquipoAccesoResponseDto | null> {
    const [fila] = await this.seleccion().where(eq(equiposAcceso.id, id)).limit(1);
    return fila ? this.aDto(fila) : null;
  }

  async resolver(id: string, resolucion: ResolucionEquipoAcceso): Promise<EquipoAccesoResponseDto> {
    await this.db
      .update(equiposAcceso)
      .set({
        estado: resolucion.estado,
        resueltoPor: resolucion.resueltoPor,
        resueltoEn: sql`now()`,
        motivo: resolucion.motivo,
        vigenteHasta: resolucion.vigenteHasta,
        actualizadoEn: sql`now()`,
      })
      .where(eq(equiposAcceso.id, id));
    const actualizado = await this.findById(id);
    if (!actualizado) throw new Error("El equipo de acceso desapareció durante la resolución.");
    return actualizado;
  }

  async findUsuarioPorCuenta(cuenta: string): Promise<UsuarioCuentaEquipo | null> {
    // Una cuenta eliminada puede repetir el nombre de una vigente: se prefiere la vigente.
    const [fila] = await this.db
      .select({
        id: usuarios.id,
        estado: usuarios.estado,
        eliminadoEn: usuarios.eliminadoEn,
      })
      .from(usuarios)
      .where(eq(usuarios.nombreUsuario, cuenta))
      .orderBy(sql`${usuarios.eliminadoEn} IS NOT NULL`, desc(usuarios.creadoEn))
      .limit(1);
    return fila ? { id: fila.id, estado: fila.estado, eliminado: fila.eliminadoEn !== null } : null;
  }

  async findPorUsuarioYHash(
    usuarioId: string,
    equipoHash: string,
  ): Promise<EquipoDeUsuario | null> {
    const [fila] = await this.db
      .select({
        id: equiposAcceso.id,
        estado: equiposAcceso.estado,
        vigenteHasta: equiposAcceso.vigenteHasta,
      })
      .from(equiposAcceso)
      .where(and(eq(equiposAcceso.usuarioId, usuarioId), eq(equiposAcceso.equipoHash, equipoHash)))
      .limit(1);
    return fila ? { ...fila, estado: fila.estado as EstadoEquipoAcceso } : null;
  }

  async crearSolicitud(datos: {
    usuarioId: string;
    equipoHash: string;
    nombre: string;
    plataforma: number;
    ip?: string;
  }): Promise<{ equipo: EquipoDeUsuario; creada: boolean }> {
    const insertadas = await this.db
      .insert(equiposAcceso)
      .values({
        usuarioId: datos.usuarioId,
        equipoHash: datos.equipoHash,
        nombre: datos.nombre,
        plataforma: datos.plataforma,
        estado: 1,
        ip: datos.ip ?? null,
      })
      .onConflictDoNothing()
      .returning({
        id: equiposAcceso.id,
        estado: equiposAcceso.estado,
        vigenteHasta: equiposAcceso.vigenteHasta,
      });
    if (insertadas.length > 0) {
      return {
        equipo: { ...insertadas[0], estado: insertadas[0].estado as EstadoEquipoAcceso },
        creada: true,
      };
    }
    const existente = await this.findPorUsuarioYHash(datos.usuarioId, datos.equipoHash);
    if (!existente) throw new Error("No se pudo registrar ni leer la solicitud del equipo.");
    return { equipo: existente, creada: false };
  }

  async registrarUltimoAcceso(id: string): Promise<void> {
    await this.db
      .update(equiposAcceso)
      .set({ ultimoAcceso: sql`now()` })
      .where(eq(equiposAcceso.id, id));
  }
}
