import { Inject, Injectable } from "@nestjs/common";
import { asc, eq, sql } from "drizzle-orm";
import { Database, DRIZZLE } from "../../../core/database";
import { personas, sesionesComentarios, usuarios } from "../../../core/database/schema";
import type { ComentarioSesionDto } from "../dto";

@Injectable()
export class SesionesComentariosRepository {
  constructor(@Inject(DRIZZLE) private readonly db: Database) {}

  async deSesion(sesionId: string): Promise<ComentarioSesionDto[]> {
    return await this.db
      .select({
        id: sesionesComentarios.id,
        usuarioId: sesionesComentarios.usuarioId,
        autor: sql<string>`concat_ws(' ', ${personas.nombres}, ${personas.apellidoPaterno})`,
        rol: sesionesComentarios.rol,
        texto: sesionesComentarios.texto,
        creadoEn: sql<string>`${sesionesComentarios.creadoEn}::text`,
      })
      .from(sesionesComentarios)
      .innerJoin(usuarios, eq(usuarios.id, sesionesComentarios.usuarioId))
      .innerJoin(personas, eq(personas.id, usuarios.personaId))
      .where(eq(sesionesComentarios.sesionClaseId, sesionId))
      .orderBy(asc(sesionesComentarios.creadoEn));
  }

  async agregar(sesionId: string, usuarioId: string, rol: string, texto: string): Promise<string> {
    const [fila] = await this.db
      .insert(sesionesComentarios)
      .values({ sesionClaseId: sesionId, usuarioId, rol, texto })
      .returning({ id: sesionesComentarios.id });
    return fila.id;
  }
}
