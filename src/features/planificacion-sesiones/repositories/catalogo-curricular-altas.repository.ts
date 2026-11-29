import { Inject, Injectable } from "@nestjs/common";
import { and, eq, sql } from "drizzle-orm";
import { Database, DRIZZLE } from "../../../core/database";
import {
  areasCurriculares,
  capacidadesCurriculares,
  competenciasCurriculares,
  enfoquesTransversales,
  enfoquesValores,
} from "../../../core/database/schema";
import type { NivelCurricular, NuevoElementoCurricular } from "../interfaces";

const TABLAS = {
  competencia: competenciasCurriculares,
  capacidad: capacidadesCurriculares,
  enfoque: enfoquesTransversales,
  valor: enfoquesValores,
} as const;

/** Altas y bajas del catálogo curricular (RF-026, HU3). Nada se borra. */
@Injectable()
export class CatalogoCurricularAltasRepository {
  constructor(@Inject(DRIZZLE) private readonly db: Database) {}

  async areaId(codigo: string): Promise<string | null> {
    const [fila] = await this.db
      .select({ id: areasCurriculares.id })
      .from(areasCurriculares)
      .where(eq(areasCurriculares.codigo, codigo))
      .limit(1);
    return fila?.id ?? null;
  }

  /** `null` si no existe. */
  async elemento(nivel: NivelCurricular, id: string) {
    const tabla = TABLAS[nivel];
    const [fila] = await this.db
      .select({ nombre: tabla.nombre, activo: tabla.activo })
      .from(tabla)
      .where(eq(tabla.id, id))
      .limit(1);
    return fila ?? null;
  }

  /** Nombres ya usados entre los hermanos del elemento nuevo. */
  async nombres(nuevo: NuevoElementoCurricular): Promise<string[]> {
    const tabla = TABLAS[nuevo.nivel];
    const filtro =
      nuevo.nivel === "capacidad"
        ? eq(capacidadesCurriculares.competenciaId, nuevo.padreId)
        : nuevo.nivel === "valor"
          ? eq(enfoquesValores.enfoqueId, nuevo.padreId)
          : undefined;
    const filas = await this.db.select({ nombre: tabla.nombre }).from(tabla).where(and(filtro));
    return filas.map((f) => f.nombre);
  }

  async insertar(nuevo: NuevoElementoCurricular): Promise<string> {
    const { nombre } = nuevo;
    switch (nuevo.nivel) {
      case "competencia": {
        const [fila] = await this.db
          .insert(competenciasCurriculares)
          .values({
            nombre,
            tipo: nuevo.areaId ? "area" : "transversal",
            areaId: nuevo.areaId,
            numero: sql`(SELECT coalesce(max(numero), 0) + 1 FROM competencias_curriculares)`,
          })
          .returning({ id: competenciasCurriculares.id });
        return fila.id;
      }
      case "capacidad": {
        const [fila] = await this.db
          .insert(capacidadesCurriculares)
          .values({
            nombre,
            competenciaId: nuevo.padreId,
            orden: sql`(SELECT coalesce(max(orden), 0) + 1 FROM capacidades_curriculares WHERE competencia_id = ${nuevo.padreId})`,
          })
          .returning({ id: capacidadesCurriculares.id });
        return fila.id;
      }
      case "enfoque": {
        const [fila] = await this.db
          .insert(enfoquesTransversales)
          .values({
            nombre,
            orden: sql`(SELECT coalesce(max(orden), 0) + 1 FROM enfoques_transversales)`,
          })
          .returning({ id: enfoquesTransversales.id });
        return fila.id;
      }
      case "valor": {
        const [fila] = await this.db
          .insert(enfoquesValores)
          .values({
            nombre,
            enfoqueId: nuevo.padreId,
            orden: sql`(SELECT coalesce(max(orden), 0) + 1 FROM enfoques_valores WHERE enfoque_id = ${nuevo.padreId})`,
          })
          .returning({ id: enfoquesValores.id });
        return fila.id;
      }
    }
  }

  async cambiarActivo(nivel: NivelCurricular, id: string, activo: boolean): Promise<void> {
    const tabla = TABLAS[nivel];
    await this.db.update(tabla).set({ activo }).where(eq(tabla.id, id));
  }
}
