import { Inject, Injectable } from "@nestjs/common";
import { and, asc, eq, ilike, isNull, or, sql, type SQL } from "drizzle-orm";
import { Database, DRIZZLE } from "../../../core/database";
import { personas, usuariosBiometrico } from "../../../core/database/schema";
import { esPersonal } from "../../credenciales/repositories/claves-marcado.repository";
import type {
  PersonaConCodigoSinReloj,
  PersonaDeUsuarioReloj,
  PersonaSinCodigoFila,
  ResultadoFotoReloj,
  UsuarioRelojEntrada,
  UsuarioRelojFila,
} from "../interfaces";

const LOTE = 1000;

const nombreCompletoSql = sql<string>`TRIM(${personas.apellidoPaterno} || ' ' || COALESCE(${personas.apellidoMaterno}, '') || ', ' || ${personas.nombres})`;
/** «Docente» si tiene ficha de docente; «administrativo» si es personal sin ella; «otro» si no es personal. */
const tipoPersonaSql = sql<"docente" | "administrativo" | "otro">`CASE
  WHEN EXISTS (SELECT 1 FROM docentes d WHERE d.persona_id = ${personas.id}) THEN 'docente'
  WHEN ${esPersonal} THEN 'administrativo'
  ELSE 'otro' END`;

const patron = (texto: string): string => `%${texto.replace(/[\\%_]/g, "\\$&")}%`;

/** Foto de los usuarios del reloj (solo lectura) y su cruce con las personas del SGA. */
@Injectable()
export class UsuariosBiometricoRepository {
  constructor(@Inject(DRIZZLE) private readonly db: Database) {}

  /**
   * Guarda la foto completa de un reloj en una transacción: actualiza o agrega a los que vinieron y marca
   * `en_reloj = false` a los que ya no vinieron (nunca borra). `now()` es el mismo en toda la transacción, así que
   * «no vino» equivale a `visto_en < now()`. Idempotente.
   */
  async guardarFoto(
    relojSerie: string,
    usuarios: UsuarioRelojEntrada[],
  ): Promise<ResultadoFotoReloj> {
    return this.db.transaction(async (tx) => {
      const existentes = new Set(
        (
          await tx
            .select({ codigo: usuariosBiometrico.codigoUsuario })
            .from(usuariosBiometrico)
            .where(eq(usuariosBiometrico.relojSerie, relojSerie))
        ).map((f) => f.codigo),
      );
      const nuevos = usuarios.filter((u) => !existentes.has(u.codigo)).length;

      for (let i = 0; i < usuarios.length; i += LOTE) {
        await tx
          .insert(usuariosBiometrico)
          .values(
            usuarios.slice(i, i + LOTE).map((u) => ({
              relojSerie,
              codigoUsuario: u.codigo,
              nombre: u.nombre,
              privilegio: u.privilegio,
              habilitado: u.habilitado,
            })),
          )
          .onConflictDoUpdate({
            target: [usuariosBiometrico.relojSerie, usuariosBiometrico.codigoUsuario],
            set: {
              nombre: sql`EXCLUDED.nombre`,
              privilegio: sql`EXCLUDED.privilegio`,
              habilitado: sql`EXCLUDED.habilitado`,
              vistoEn: sql`now()`,
              enReloj: true,
            },
          });
      }

      const ausentes = await tx
        .update(usuariosBiometrico)
        .set({ enReloj: false })
        .where(
          and(
            eq(usuariosBiometrico.relojSerie, relojSerie),
            eq(usuariosBiometrico.enReloj, true),
            sql`${usuariosBiometrico.vistoEn} < now()`,
          ),
        )
        .returning({ codigo: usuariosBiometrico.codigoUsuario });

      return {
        nuevos,
        actualizados: usuarios.length - nuevos,
        yaNoEstan: ausentes.length,
      };
    });
  }

  /** Todos los usuarios guardados con la persona vigente que tiene ese código (o `null`). */
  async listarConPersona(filtro: {
    relojSerie?: string;
    busqueda?: string;
  }): Promise<UsuarioRelojFila[]> {
    const condiciones: (SQL | undefined)[] = [
      filtro.relojSerie ? eq(usuariosBiometrico.relojSerie, filtro.relojSerie) : undefined,
    ];
    if (filtro.busqueda) {
      const p = patron(filtro.busqueda);
      condiciones.push(
        or(
          ilike(usuariosBiometrico.codigoUsuario, p),
          ilike(usuariosBiometrico.nombre, p),
          ilike(nombreCompletoSql, p),
          ilike(personas.numeroDocumento, p),
        ),
      );
    }
    const filas = await this.db
      .select({
        relojSerie: usuariosBiometrico.relojSerie,
        codigo: usuariosBiometrico.codigoUsuario,
        nombre: usuariosBiometrico.nombre,
        privilegio: usuariosBiometrico.privilegio,
        habilitado: usuariosBiometrico.habilitado,
        enReloj: usuariosBiometrico.enReloj,
        vistoEn: usuariosBiometrico.vistoEn,
        personaId: personas.id,
        personaNombre: nombreCompletoSql,
        personaTipo: tipoPersonaSql,
      })
      .from(usuariosBiometrico)
      .leftJoin(
        personas,
        and(
          eq(personas.codigoBiometrico, usuariosBiometrico.codigoUsuario),
          isNull(personas.eliminadoEn),
        ),
      )
      .where(and(...condiciones))
      .orderBy(asc(usuariosBiometrico.relojSerie), asc(usuariosBiometrico.codigoUsuario));

    return filas.map((f) => ({
      relojSerie: f.relojSerie,
      codigo: f.codigo,
      nombre: f.nombre,
      privilegio: f.privilegio,
      habilitado: f.habilitado,
      enReloj: f.enReloj,
      vistoEn: f.vistoEn,
      persona: f.personaId
        ? { id: f.personaId, nombreCompleto: f.personaNombre, tipo: f.personaTipo }
        : null,
    }));
  }

  /** ¿Ya llegó alguna foto? Sin ella, «persona sin reloj» sería toda persona con código y no significa nada. */
  async hayFoto(relojSerie?: string): Promise<boolean> {
    const [fila] = await this.db
      .select({ serie: usuariosBiometrico.relojSerie })
      .from(usuariosBiometrico)
      .where(
        and(
          eq(usuariosBiometrico.enReloj, true),
          relojSerie ? eq(usuariosBiometrico.relojSerie, relojSerie) : undefined,
        ),
      )
      .limit(1);
    return Boolean(fila);
  }

  async ultimaLectura(): Promise<string | null> {
    const [fila] = await this.db
      .select({ max: sql<string | null>`max(${usuariosBiometrico.vistoEn})` })
      .from(usuariosBiometrico);
    return fila?.max ?? null;
  }

  /** Personas vigentes con código biométrico que ningún usuario presente en el reloj tiene. */
  async personasConCodigoSinReloj(
    relojSerie?: string,
    busqueda?: string,
  ): Promise<PersonaConCodigoSinReloj[]> {
    const filas = await this.db
      .select({
        codigo: personas.codigoBiometrico,
        id: personas.id,
        nombreCompleto: nombreCompletoSql,
        tipo: tipoPersonaSql,
      })
      .from(personas)
      .where(
        and(
          isNull(personas.eliminadoEn),
          sql`${personas.codigoBiometrico} IS NOT NULL`,
          sql`NOT EXISTS (SELECT 1 FROM ${usuariosBiometrico} u
            WHERE u.codigo_usuario = ${personas.codigoBiometrico} AND u.en_reloj
            ${relojSerie ? sql`AND u.reloj_serie = ${relojSerie}` : sql``})`,
          busqueda
            ? or(
                ilike(nombreCompletoSql, patron(busqueda)),
                ilike(personas.numeroDocumento, patron(busqueda)),
                ilike(personas.codigoBiometrico, patron(busqueda)),
              )
            : undefined,
        ),
      )
      .orderBy(asc(personas.apellidoPaterno), asc(personas.apellidoMaterno), asc(personas.nombres));
    return filas.map((f) => ({
      codigo: f.codigo ?? "",
      persona: { id: f.id, nombreCompleto: f.nombreCompleto, tipo: f.tipo },
    }));
  }

  private condicionSinCodigo(busqueda?: string): SQL | undefined {
    return and(
      isNull(personas.eliminadoEn),
      sql`(${personas.codigoBiometrico} IS NULL OR ${personas.codigoBiometrico} = '')`,
      esPersonal,
      busqueda
        ? or(
            ilike(nombreCompletoSql, patron(busqueda)),
            ilike(personas.numeroDocumento, patron(busqueda)),
          )
        : undefined,
    );
  }

  async contarPersonasSinCodigo(): Promise<number> {
    const [fila] = await this.db
      .select({ total: sql<number>`count(*)::int` })
      .from(personas)
      .where(this.condicionSinCodigo());
    return fila?.total ?? 0;
  }

  /** Personal vigente (docentes y administrativos) que no tiene código: nunca va a marcar. */
  async personasSinCodigo(
    busqueda: string | undefined,
    pagina: number,
    limite: number,
  ): Promise<{ datos: PersonaSinCodigoFila[]; total: number }> {
    const where = this.condicionSinCodigo(busqueda);
    const [{ total }] = await this.db
      .select({ total: sql<number>`count(*)::int` })
      .from(personas)
      .where(where);
    const filas = await this.db
      .select({
        personaId: personas.id,
        nombreCompleto: nombreCompletoSql,
        documento: personas.numeroDocumento,
        tipo: tipoPersonaSql,
      })
      .from(personas)
      .where(where)
      .orderBy(asc(personas.apellidoPaterno), asc(personas.apellidoMaterno), asc(personas.nombres))
      .limit(limite)
      .offset((pagina - 1) * limite);
    return {
      total,
      datos: filas.map((f) => ({
        ...f,
        tipo: f.tipo === "docente" ? "docente" : "administrativo",
      })),
    };
  }
}

export type { PersonaDeUsuarioReloj };
