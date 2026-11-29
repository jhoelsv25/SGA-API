import { Inject, Injectable } from "@nestjs/common";
import { and, asc, eq, sql } from "drizzle-orm";
import { Database, DRIZZLE } from "../../../core/database";
import {
  catalogoSesionOpciones,
  valoresCatalogo,
  variablesSistema,
} from "../../../core/database/schema";
import type { DefinicionTabla } from "../constants";

export interface ValorTabla {
  id: string;
  codigo: string;
  nombre: string;
  orden: number;
  vigenteDesde: string | null;
  vigenteHasta: string | null;
  activo: boolean;
  suspendeClases: boolean | null;
}

export type DatosValor = Omit<ValorTabla, "id" | "codigo">;

@Injectable()
export class CatalogosRepository {
  constructor(@Inject(DRIZZLE) private readonly db: Database) {}

  async listar(tabla: DefinicionTabla): Promise<ValorTabla[]> {
    if (tabla.almacen === "sesion") {
      const t = catalogoSesionOpciones;
      const filas = await this.db
        .select({
          id: t.id,
          codigo: t.codigo,
          nombre: t.nombre,
          orden: t.orden,
          vigenteDesde: t.vigenteDesde,
          vigenteHasta: t.vigenteHasta,
          activo: t.activo,
        })
        .from(t)
        .where(eq(t.tipo, tabla.clave))
        .orderBy(asc(t.orden), asc(t.nombre));
      return filas.map((f) => ({ ...f, suspendeClases: null }));
    }
    const t = valoresCatalogo;
    return this.db
      .select({
        id: t.id,
        codigo: t.codigo,
        nombre: t.nombre,
        orden: t.orden,
        vigenteDesde: t.vigenteDesde,
        vigenteHasta: t.vigenteHasta,
        activo: t.activo,
        suspendeClases: t.suspendeClases,
      })
      .from(t)
      .where(eq(t.lista, tabla.clave))
      .orderBy(asc(t.orden), asc(t.nombre));
  }

  async insertar(tabla: DefinicionTabla, codigo: string, datos: DatosValor): Promise<string> {
    const { suspendeClases, ...comunes } = datos;
    if (tabla.almacen === "sesion") {
      const [fila] = await this.db
        .insert(catalogoSesionOpciones)
        .values({ ...comunes, codigo, tipo: tabla.clave })
        .returning({ id: catalogoSesionOpciones.id });
      return fila.id;
    }
    const [fila] = await this.db
      .insert(valoresCatalogo)
      .values({ ...comunes, suspendeClases, codigo, lista: tabla.clave })
      .returning({ id: valoresCatalogo.id });
    return fila.id;
  }

  async actualizar(tabla: DefinicionTabla, id: string, datos: DatosValor): Promise<void> {
    const { suspendeClases, ...comunes } = datos;
    if (tabla.almacen === "sesion") {
      const t = catalogoSesionOpciones;
      await this.db
        .update(t)
        .set(comunes)
        .where(and(eq(t.id, id), eq(t.tipo, tabla.clave)));
      return;
    }
    const t = valoresCatalogo;
    await this.db
      .update(t)
      .set({ ...comunes, suspendeClases, actualizadoEn: sql`CURRENT_TIMESTAMP` })
      .where(and(eq(t.id, id), eq(t.lista, tabla.clave)));
  }

  async rolesQueAdministran(variable: string): Promise<string[]> {
    const [fila] = await this.db
      .select({ valor: variablesSistema.valor })
      .from(variablesSistema)
      .where(and(eq(variablesSistema.codigo, variable), eq(variablesSistema.vigente, true)))
      .limit(1);
    return (fila?.valor ?? "")
      .split(",")
      .map((rol) => rol.trim())
      .filter(Boolean);
  }
}
