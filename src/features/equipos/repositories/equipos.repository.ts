import { Inject, Injectable } from "@nestjs/common";
import { and, eq, ilike, isNull, sql, ne } from "drizzle-orm";
import { Database, DRIZZLE } from "../../../core/database";
import { equiposAutorizados, solicitudesKiosko } from "../../../core/database/schema";
import { EquipoProposito, EquipoTipo } from "../constants";
import { CreateEquipoDto, EquipoResponseDto, UpdateEquipoDto } from "../dto";
import { IEquiposRepository } from "../interfaces";
import { codigoDeEquipo } from "../utils/codigo-equipo.util";

@Injectable()
export class EquiposRepository implements IEquiposRepository {
  constructor(@Inject(DRIZZLE) private readonly db: Database) {}

  private mapToDto(row: typeof equiposAutorizados.$inferSelect): EquipoResponseDto {
    return {
      id: row.id,
      nombre: row.nombre,
      ubicacion: row.ubicacion,
      tipo: row.tipo as EquipoTipo,
      proposito: row.proposito as EquipoProposito,
      usuariosPermitidos: row.usuariosPermitidos,
      numeroSerie: row.numeroSerie,
      autorizado: row.autorizado,
      autorizadoEn: row.autorizadoEn,
      autorizadoPorId: row.autorizadoPorId,
      activo: row.activo,
      ultimoAcceso: row.ultimoAcceso,
      creadoEn: row.creadoEn,
      actualizadoEn: row.actualizadoEn,
    };
  }

  async findAll(): Promise<EquipoResponseDto[]> {
    const rows = await this.db
      .select({
        equipo: equiposAutorizados,
        codigo: solicitudesKiosko.codigo,
        nombre: sql<string | null>`CASE WHEN solicitudes_kiosko.id IS NOT NULL THEN
          COALESCE(solicitudes_kiosko.nombre, 'Kiosko ' || (SELECT count(*) FROM solicitudes_kiosko x
            WHERE x.solicitado_en <= solicitudes_kiosko.solicitado_en)) END`,
      })
      .from(equiposAutorizados)
      .leftJoin(
        solicitudesKiosko,
        eq(solicitudesKiosko.secretoHash, equiposAutorizados.tokenAutorizacion),
      )
      .where(isNull(equiposAutorizados.eliminadoEn))
      .orderBy(equiposAutorizados.creadoEn);

    return rows.map(({ equipo, codigo, nombre }) => ({
      ...this.mapToDto(equipo),
      // La computadora que hoy opera este kiosko
      computadora: equipo.tokenAutorizacion
        ? { codigo: codigo ?? codigoDeEquipo(equipo.tokenAutorizacion), nombre }
        : null,
    }));
  }

  async findById(id: string): Promise<EquipoResponseDto | null> {
    const [row] = await this.db
      .select()
      .from(equiposAutorizados)
      .where(and(eq(equiposAutorizados.id, id), isNull(equiposAutorizados.eliminadoEn)))
      .limit(1);

    if (!row) return null;
    return this.mapToDto(row);
  }

  async findByName(nombre: string): Promise<EquipoResponseDto | null> {
    const [row] = await this.db
      .select()
      .from(equiposAutorizados)
      .where(
        and(
          ilike(equiposAutorizados.nombre, nombre.trim()),
          isNull(equiposAutorizados.eliminadoEn),
        ),
      )
      .limit(1);

    if (!row) return null;
    return this.mapToDto(row);
  }

  async findByTokenHash(tokenHash: string): Promise<EquipoResponseDto | null> {
    const [row] = await this.db
      .select()
      .from(equiposAutorizados)
      .where(
        and(
          eq(equiposAutorizados.tokenAutorizacion, tokenHash),
          isNull(equiposAutorizados.eliminadoEn),
        ),
      )
      .limit(1);

    if (!row) return null;
    return this.mapToDto(row);
  }

  async create(dto: CreateEquipoDto): Promise<EquipoResponseDto> {
    const [row] = await this.db
      .insert(equiposAutorizados)
      .values({
        nombre: dto.nombre.trim(),
        ubicacion: dto.ubicacion.trim(),
        tipo: dto.tipo,
        proposito: dto.proposito,
        usuariosPermitidos: dto.usuariosPermitidos.trim(),
        numeroSerie: dto.numeroSerie?.trim() ?? null,
        activo: true,
        autorizado: false,
      })
      .returning();

    return this.mapToDto(row);
  }

  async update(id: string, dto: UpdateEquipoDto): Promise<EquipoResponseDto> {
    const [row] = await this.db
      .update(equiposAutorizados)
      .set({
        nombre: dto.nombre.trim(),
        ubicacion: dto.ubicacion.trim(),
        usuariosPermitidos: dto.usuariosPermitidos.trim(),
        numeroSerie: dto.numeroSerie?.trim() ?? null,
        actualizadoEn: sql`CURRENT_TIMESTAMP`,
      })
      .where(eq(equiposAutorizados.id, id))
      .returning();

    return this.mapToDto(row);
  }

  async toggleActivo(id: string, activo: boolean): Promise<EquipoResponseDto> {
    const [row] = await this.db
      .update(equiposAutorizados)
      .set({
        activo,
        actualizadoEn: sql`CURRENT_TIMESTAMP`,
      })
      .where(eq(equiposAutorizados.id, id))
      .returning();

    return this.mapToDto(row);
  }

  async authorize(id: string, tokenHash: string, usuarioId: string): Promise<EquipoResponseDto> {
    // Un navegador identifica a un solo equipo: si tenía otro, ese queda sin autorizar
    await this.db
      .update(equiposAutorizados)
      .set({ autorizado: false, tokenAutorizacion: null, actualizadoEn: sql`CURRENT_TIMESTAMP` })
      .where(
        and(eq(equiposAutorizados.tokenAutorizacion, tokenHash), ne(equiposAutorizados.id, id)),
      );

    const [row] = await this.db
      .update(equiposAutorizados)
      .set({
        autorizado: true,
        tokenAutorizacion: tokenHash,
        autorizadoPorId: usuarioId,
        autorizadoEn: sql`CURRENT_TIMESTAMP`,
        actualizadoEn: sql`CURRENT_TIMESTAMP`,
      })
      .where(eq(equiposAutorizados.id, id))
      .returning();

    return this.mapToDto(row);
  }

  /** Quita la autorización solo si el equipo sigue en manos de esa llave. */
  async revocar(id: string, tokenHash: string): Promise<void> {
    await this.db
      .update(equiposAutorizados)
      .set({ autorizado: false, tokenAutorizacion: null, actualizadoEn: sql`CURRENT_TIMESTAMP` })
      .where(
        and(eq(equiposAutorizados.id, id), eq(equiposAutorizados.tokenAutorizacion, tokenHash)),
      );
  }

  async updateLastAccess(id: string): Promise<void> {
    await this.db
      .update(equiposAutorizados)
      .set({
        ultimoAcceso: sql`CURRENT_TIMESTAMP`,
      })
      .where(eq(equiposAutorizados.id, id));
  }
}
