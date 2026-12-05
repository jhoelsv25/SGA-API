import { Inject, Injectable } from "@nestjs/common";
import { and, asc, desc, eq, isNull, sql } from "drizzle-orm";
import { Database, DRIZZLE } from "../../core/database";
import {
  aniosAcademicos,
  autorizacionesBimestre,
  periodosAcademicos,
  personas,
  usuarios,
} from "../../core/database/schema";

@Injectable()
export class AutorizacionesBimestreRepository {
  constructor(@Inject(DRIZZLE) private readonly db: Database) {}

  async bimestresCerrados() {
    return this.db
      .select({
        periodoId: periodosAcademicos.id,
        anio: aniosAcademicos.anio,
        nombre: periodosAcademicos.nombre,
        fechaInicio: periodosAcademicos.fechaInicio,
        fechaFin: periodosAcademicos.fechaFin,
      })
      .from(periodosAcademicos)
      .innerJoin(aniosAcademicos, eq(aniosAcademicos.id, periodosAcademicos.anioAcademicoId))
      .where(eq(periodosAcademicos.estado, "cerrado"))
      .orderBy(desc(aniosAcademicos.anio), asc(periodosAcademicos.numero));
  }

  async historial() {
    const filas = await this.db
      .select({
        id: autorizacionesBimestre.id,
        periodoId: autorizacionesBimestre.periodoId,
        anio: aniosAcademicos.anio,
        bimestre: periodosAcademicos.nombre,
        motivo: autorizacionesBimestre.motivo,
        vigenteHasta: autorizacionesBimestre.vigenteHasta,
        otorgadaPor: sql<string>`TRIM(${personas.apellidoPaterno} || ' ' || COALESCE(${personas.apellidoMaterno}, '') || ', ' || ${personas.nombres})`,
        otorgadaEn: autorizacionesBimestre.otorgadaEn,
        revocadaEn: autorizacionesBimestre.revocadaEn,
        vigente: sql<boolean>`(${autorizacionesBimestre.revocadaEn} IS NULL AND ${autorizacionesBimestre.vigenteHasta} >= (now() AT TIME ZONE 'America/Lima')::date)`,
      })
      .from(autorizacionesBimestre)
      .innerJoin(periodosAcademicos, eq(periodosAcademicos.id, autorizacionesBimestre.periodoId))
      .innerJoin(aniosAcademicos, eq(aniosAcademicos.id, periodosAcademicos.anioAcademicoId))
      .innerJoin(usuarios, eq(usuarios.id, autorizacionesBimestre.otorgadaPorId))
      .innerJoin(personas, eq(personas.id, usuarios.personaId))
      .orderBy(desc(autorizacionesBimestre.otorgadaEn))
      .limit(200);
    return filas;
  }

  async estadoDePeriodo(periodoId: string): Promise<string | null> {
    const [fila] = await this.db
      .select({ estado: periodosAcademicos.estado })
      .from(periodosAcademicos)
      .where(eq(periodosAcademicos.id, periodoId))
      .limit(1);
    return fila?.estado ?? null;
  }

  async estadoDeAnioDePeriodo(periodoId: string): Promise<string | null> {
    const [fila] = await this.db
      .select({ estado: aniosAcademicos.estado })
      .from(periodosAcademicos)
      .innerJoin(aniosAcademicos, eq(aniosAcademicos.id, periodosAcademicos.anioAcademicoId))
      .where(eq(periodosAcademicos.id, periodoId))
      .limit(1);
    return fila?.estado ?? null;
  }

  async crear(datos: {
    periodoId: string;
    motivo: string;
    vigenteHasta: string;
    otorgadaPorId: string;
  }): Promise<string> {
    const [fila] = await this.db
      .insert(autorizacionesBimestre)
      .values(datos)
      .returning({ id: autorizacionesBimestre.id });
    return fila.id;
  }

  /** Devuelve false si no existía o ya estaba retirada o vencida. */
  async revocar(id: string, usuarioId: string): Promise<boolean> {
    const filas = await this.db
      .update(autorizacionesBimestre)
      .set({ revocadaEn: sql`CURRENT_TIMESTAMP`, revocadaPorId: usuarioId })
      .where(
        and(
          eq(autorizacionesBimestre.id, id),
          isNull(autorizacionesBimestre.revocadaEn),
          sql`${autorizacionesBimestre.vigenteHasta} >= (now() AT TIME ZONE 'America/Lima')::date`,
        ),
      )
      .returning({ id: autorizacionesBimestre.id });
    return filas.length > 0;
  }
}
