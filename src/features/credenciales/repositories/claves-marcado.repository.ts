import { Inject, Injectable } from "@nestjs/common";
import { and, asc, eq, isNull, sql, type SQL } from "drizzle-orm";
import { esEstudianteSql } from "../../../common/utils/es-estudiante.sql";
import { Database, DRIZZLE } from "../../../core/database";
import {
  clavesMarcado,
  credenciales,
  docentes,
  personaCargos,
  personas,
} from "../../../core/database/schema";

// Columnas calificadas a mano: dentro de las subconsultas Drizzle escribiría solo "id".
const personaId: SQL = sql.raw('"personas"."id"');

/** La misma regla del marcado: docente activo, o con cargo vigente sin ficha de docente ni de alumno. */
export const esPersonal = sql<boolean>`(NOT ${esEstudianteSql(personaId)} AND CASE
  WHEN EXISTS (SELECT 1 FROM ${docentes} d WHERE d.persona_id = ${personaId})
  THEN EXISTS (SELECT 1 FROM ${docentes} d WHERE d.persona_id = ${personaId} AND d.estado = 'activo' AND d.eliminado_en IS NULL)
  ELSE EXISTS (SELECT 1 FROM ${personaCargos} pc WHERE pc.persona_id = ${personaId} AND pc.vigente) END)`;

const columnasPersona = {
  personaId: personas.id,
  documento: personas.numeroDocumento,
  nombreCompleto: sql<string>`concat_ws(' ', ${personas.apellidoPaterno}, ${personas.apellidoMaterno}) || ', ' || ${personas.nombres}`,
};

export interface PersonalSinClave {
  personaId: string;
  documento: string;
  nombreCompleto: string;
}

export interface NuevaClaveMarcado {
  personaId: string;
  codigo: string;
  verificacionHash: string;
  longitudVerificacion: number;
  asignadaPorId: string;
}

@Injectable()
export class ClavesMarcadoRepository {
  constructor(@Inject(DRIZZLE) private readonly db: Database) {}

  /** Personal con carné activo que todavía no tiene código. */
  personalSinClave(): Promise<PersonalSinClave[]> {
    return this.db
      .select(columnasPersona)
      .from(personas)
      .innerJoin(
        credenciales,
        and(eq(credenciales.personaId, personas.id), eq(credenciales.activa, true)),
      )
      .leftJoin(clavesMarcado, eq(clavesMarcado.personaId, personas.id))
      .where(and(isNull(clavesMarcado.id), isNull(personas.eliminadoEn), esPersonal))
      .orderBy(asc(personas.apellidoPaterno), asc(personas.apellidoMaterno), asc(personas.nombres));
  }

  /** Personal que aún no puede recibir código porque no tiene carné activo. */
  async contarPersonalSinCarne(): Promise<number> {
    const [fila] = await this.db
      .select({ total: sql<number>`count(*)::int` })
      .from(personas)
      .where(
        and(
          isNull(personas.eliminadoEn),
          esPersonal,
          sql`NOT EXISTS (SELECT 1 FROM ${credenciales} c WHERE c.persona_id = ${personaId} AND c.activa)`,
        ),
      );
    return fila?.total ?? 0;
  }

  async esPersonal(id: string): Promise<boolean> {
    const [fila] = await this.db
      .select({ id: personas.id })
      .from(personas)
      .where(and(eq(personas.id, id), isNull(personas.eliminadoEn), esPersonal))
      .limit(1);
    return Boolean(fila);
  }

  async codigosUsados(): Promise<Set<string>> {
    const filas = await this.db.select({ codigo: clavesMarcado.codigo }).from(clavesMarcado);
    return new Set(filas.map((f) => f.codigo));
  }

  async codigoDePersona(id: string): Promise<string | null> {
    const [fila] = await this.db
      .select({ codigo: clavesMarcado.codigo })
      .from(clavesMarcado)
      .where(eq(clavesMarcado.personaId, id))
      .limit(1);
    return fila?.codigo ?? null;
  }

  async insertar(claves: NuevaClaveMarcado[]): Promise<void> {
    await this.db.insert(clavesMarcado).values(claves);
  }

  async guardar(clave: NuevaClaveMarcado): Promise<void> {
    await this.db
      .insert(clavesMarcado)
      .values(clave)
      .onConflictDoUpdate({
        target: clavesMarcado.personaId,
        set: {
          codigo: clave.codigo,
          verificacionHash: clave.verificacionHash,
          longitudVerificacion: clave.longitudVerificacion,
          asignadaPorId: clave.asignadaPorId,
          asignadaEn: sql`CURRENT_TIMESTAMP`,
        },
      });
  }
}
