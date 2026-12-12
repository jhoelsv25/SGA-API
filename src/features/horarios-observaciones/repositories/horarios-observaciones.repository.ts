import { Inject, Injectable } from "@nestjs/common";
import { and, desc, eq, sql } from "drizzle-orm";
import { Database, DRIZZLE } from "../../../core/database";
import {
  cursos,
  cursosSeccion,
  horarios,
  horariosObservaciones,
  personas,
  secciones,
  usuarios,
} from "../../../core/database/schema";
import type { ObservacionHorarioResponseDto, TipoObservacionHorario } from "../dto";

@Injectable()
export class HorariosObservacionesRepository {
  constructor(@Inject(DRIZZLE) private readonly db: Database) {}

  async existeSeccion(seccionId: string): Promise<boolean> {
    const [fila] = await this.db
      .select({ id: secciones.id })
      .from(secciones)
      .where(eq(secciones.id, seccionId))
      .limit(1);
    return Boolean(fila);
  }

  async infoBloque(
    horarioId: string,
    seccionId: string,
  ): Promise<{
    horarioId: string;
    diaSemana: number;
    horaInicio: string;
    horaFin: string;
    cursoNombre: string;
  } | null> {
    const [fila] = await this.db
      .select({
        horarioId: horarios.id,
        diaSemana: horarios.diaSemana,
        horaInicio: sql<string>`to_char(${horarios.horaInicio}, 'HH24:MI')`,
        horaFin: sql<string>`to_char(${horarios.horaFin}, 'HH24:MI')`,
        tipoBloque: horarios.tipoBloque,
        cursoNombre: cursos.nombre,
      })
      .from(horarios)
      .leftJoin(cursosSeccion, eq(horarios.cursoSeccionId, cursosSeccion.id))
      .leftJoin(cursos, eq(cursosSeccion.cursoId, cursos.id))
      .where(and(eq(horarios.id, horarioId), eq(horarios.seccionId, seccionId)))
      .limit(1);

    if (!fila) return null;
    return {
      horarioId: fila.horarioId,
      diaSemana: fila.diaSemana,
      horaInicio: fila.horaInicio,
      horaFin: fila.horaFin,
      cursoNombre: fila.cursoNombre ?? (fila.tipoBloque === "receso" ? "Receso escolar" : "Clase"),
    };
  }

  async listarPorSeccion(seccionId: string): Promise<ObservacionHorarioResponseDto[]> {
    const filas = await this.db
      .select({
        id: horariosObservaciones.id,
        seccionId: horariosObservaciones.seccionId,
        horarioId: horariosObservaciones.horarioId,
        fechaClase: horariosObservaciones.fechaClase,
        diaSemana: horariosObservaciones.diaSemana,
        horaInicio: horariosObservaciones.horaInicio,
        horaFin: horariosObservaciones.horaFin,
        cursoNombre: horariosObservaciones.cursoNombre,
        tipo: horariosObservaciones.tipo,
        contenido: horariosObservaciones.contenido,
        documentoUrl: horariosObservaciones.documentoUrl,
        autorId: horariosObservaciones.usuarioId,
        autorRol: horariosObservaciones.rolAutor,
        creadoEn: horariosObservaciones.creadoEn,
        username: usuarios.nombreUsuario,
        apellidoPaterno: personas.apellidoPaterno,
        apellidoMaterno: personas.apellidoMaterno,
        nombres: personas.nombres,
      })
      .from(horariosObservaciones)
      .innerJoin(usuarios, eq(horariosObservaciones.usuarioId, usuarios.id))
      .leftJoin(personas, eq(usuarios.personaId, personas.id))
      .where(eq(horariosObservaciones.seccionId, seccionId))
      .orderBy(desc(horariosObservaciones.creadoEn));

    return filas.map((f) => {
      const nombreCompleto = [f.apellidoPaterno, f.apellidoMaterno, f.nombres]
        .filter(Boolean)
        .join(" ")
        .trim();
      return {
        id: f.id,
        seccionId: f.seccionId,
        horarioId: f.horarioId ?? null,
        fechaClase: f.fechaClase ?? null,
        diaSemana: f.diaSemana ?? null,
        horaInicio: f.horaInicio ?? null,
        horaFin: f.horaFin ?? null,
        cursoNombre: f.cursoNombre ?? null,
        tipo: f.tipo as TipoObservacionHorario,
        contenido: f.contenido,
        documentoUrl: f.documentoUrl ?? null,
        autorId: f.autorId,
        autorNombre: nombreCompleto || f.username,
        autorRol: f.autorRol ?? null,
        creadoEn: f.creadoEn,
      };
    });
  }

  async crear(datos: {
    seccionId: string;
    horarioId?: string | null;
    fechaClase?: string | null;
    diaSemana?: number | null;
    horaInicio?: string | null;
    horaFin?: string | null;
    cursoNombre?: string | null;
    usuarioId: string;
    rolAutor: string | null;
    tipo: TipoObservacionHorario;
    contenido: string;
    documentoUrl?: string | null;
  }): Promise<ObservacionHorarioResponseDto> {
    const [creada] = await this.db
      .insert(horariosObservaciones)
      .values({
        seccionId: datos.seccionId,
        horarioId: datos.horarioId ?? null,
        fechaClase: datos.fechaClase ?? null,
        diaSemana: datos.diaSemana ?? null,
        horaInicio: datos.horaInicio ?? null,
        horaFin: datos.horaFin ?? null,
        cursoNombre: datos.cursoNombre ?? null,
        usuarioId: datos.usuarioId,
        rolAutor: datos.rolAutor,
        tipo: datos.tipo,
        contenido: datos.contenido,
        documentoUrl: datos.documentoUrl ?? null,
      })
      .returning({
        id: horariosObservaciones.id,
        seccionId: horariosObservaciones.seccionId,
        horarioId: horariosObservaciones.horarioId,
        fechaClase: horariosObservaciones.fechaClase,
        diaSemana: horariosObservaciones.diaSemana,
        horaInicio: horariosObservaciones.horaInicio,
        horaFin: horariosObservaciones.horaFin,
        cursoNombre: horariosObservaciones.cursoNombre,
        tipo: horariosObservaciones.tipo,
        contenido: horariosObservaciones.contenido,
        documentoUrl: horariosObservaciones.documentoUrl,
        autorId: horariosObservaciones.usuarioId,
        autorRol: horariosObservaciones.rolAutor,
        creadoEn: horariosObservaciones.creadoEn,
      });

    const [autor] = await this.db
      .select({
        username: usuarios.nombreUsuario,
        apellidoPaterno: personas.apellidoPaterno,
        apellidoMaterno: personas.apellidoMaterno,
        nombres: personas.nombres,
      })
      .from(usuarios)
      .leftJoin(personas, eq(usuarios.personaId, personas.id))
      .where(eq(usuarios.id, datos.usuarioId))
      .limit(1);

    const nombreCompleto = [autor?.apellidoPaterno, autor?.apellidoMaterno, autor?.nombres]
      .filter(Boolean)
      .join(" ")
      .trim();

    return {
      id: creada.id,
      seccionId: creada.seccionId,
      horarioId: creada.horarioId ?? null,
      fechaClase: creada.fechaClase ?? null,
      diaSemana: creada.diaSemana ?? null,
      horaInicio: creada.horaInicio ?? null,
      horaFin: creada.horaFin ?? null,
      cursoNombre: creada.cursoNombre ?? null,
      tipo: creada.tipo as TipoObservacionHorario,
      contenido: creada.contenido,
      documentoUrl: creada.documentoUrl ?? null,
      autorId: creada.autorId,
      autorNombre: nombreCompleto || autor?.username || "Usuario",
      autorRol: creada.autorRol ?? null,
      creadoEn: creada.creadoEn,
    };
  }
}
