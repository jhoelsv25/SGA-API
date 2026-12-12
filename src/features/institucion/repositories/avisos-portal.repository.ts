import { Inject, Injectable } from "@nestjs/common";
import { and, desc, eq, gte, isNull, lte, or, sql } from "drizzle-orm";
import { Database, DRIZZLE } from "@/core/database";
import { avisosPortal } from "@/core/database/schema";

type DatosAviso = Omit<typeof avisosPortal.$inferInsert, "id" | "creadoEn" | "actualizadoEn">;

@Injectable()
export class AvisosPortalRepository {
  constructor(@Inject(DRIZZLE) private readonly db: Database) {}

  async vigente(hoy: string) {
    const [aviso] = await this.db
      .select({
        id: avisosPortal.id,
        etiqueta: avisosPortal.etiqueta,
        titulo: avisosPortal.titulo,
        mensaje: avisosPortal.mensaje,
        subtitulo: avisosPortal.subtitulo,
        puntos: avisosPortal.puntos,
        nota: avisosPortal.nota,
        mostrarContacto: avisosPortal.mostrarContacto,
        imagen: avisosPortal.imagen,
        accionTexto: avisosPortal.accionTexto,
        accionUrl: avisosPortal.accionUrl,
      })
      .from(avisosPortal)
      .where(
        and(
          eq(avisosPortal.activo, true),
          lte(avisosPortal.desde, hoy),
          or(isNull(avisosPortal.hasta), gte(avisosPortal.hasta, hoy)),
        ),
      )
      .orderBy(desc(avisosPortal.desde), desc(avisosPortal.creadoEn), desc(avisosPortal.id))
      .limit(1);
    return aviso ?? null;
  }

  listar() {
    return this.db
      .select()
      .from(avisosPortal)
      .orderBy(desc(avisosPortal.desde), desc(avisosPortal.creadoEn), desc(avisosPortal.id));
  }

  async crear(datos: DatosAviso) {
    const [aviso] = await this.db.insert(avisosPortal).values(datos).returning();
    return aviso;
  }

  async actualizar(id: string, datos: DatosAviso) {
    return this.db.transaction(async (tx) => {
      const [anterior] = await tx
        .select()
        .from(avisosPortal)
        .where(eq(avisosPortal.id, id))
        .for("update");
      if (!anterior) return null;
      const [aviso] = await tx
        .update(avisosPortal)
        .set({ ...datos, actualizadoEn: sql`CURRENT_TIMESTAMP` })
        .where(eq(avisosPortal.id, id))
        .returning();
      return { anterior, aviso };
    });
  }
}
