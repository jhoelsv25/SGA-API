import { Inject, Injectable } from "@nestjs/common";
import { and, desc, eq, or, sql, type SQL } from "drizzle-orm";
import { Database, DRIZZLE } from "../../../core/database";
import {
  cursos,
  cursosSeccion,
  grados,
  horarios,
  horariosObservaciones,
  personas,
  secciones,
  usuarios,
} from "../../../core/database/schema";
import type {
  ObservacionesHorarioQueryDto,
  ObservacionHorarioResponseDto,
  PaginatedObservacionesHorarioResponse,
  TipoObservacionHorario,
} from "../dto";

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

  async listarPaginado(
    alcance: { seccionId?: string; docenteId?: string },
    query: ObservacionesHorarioQueryDto = {},
  ): Promise<PaginatedObservacionesHorarioResponse> {
    const page = Math.max(1, Number(query.page ?? 1));
    const limit = Math.min(50, Math.max(1, Number(query.limit ?? 8)));
    const offset = (page - 1) * limit;

    const baseConds: SQL[] = [];
    if (alcance.seccionId) {
      baseConds.push(eq(horariosObservaciones.seccionId, alcance.seccionId));
    }
    if (alcance.docenteId) {
      baseConds.push(eq(cursosSeccion.docenteId, alcance.docenteId));
    }

    const conds: SQL[] = [...baseConds];
    if (query.tipo) {
      conds.push(eq(horariosObservaciones.tipo, query.tipo));
    }
    if (query.curso) {
      conds.push(eq(horariosObservaciones.cursoNombre, query.curso));
    }
    if (query.seccionId && !alcance.seccionId) {
      conds.push(eq(horariosObservaciones.seccionId, query.seccionId));
    }
    if (query.horarioId) {
      conds.push(eq(horariosObservaciones.horarioId, query.horarioId));
    }
    if (query.mes) {
      conds.push(
        sql`to_char(COALESCE(${horariosObservaciones.fechaClase}, (${horariosObservaciones.creadoEn} AT TIME ZONE 'UTC' AT TIME ZONE 'America/Lima')::date), 'YYYY-MM') = ${query.mes}`,
      );
    }
    const q = query.search?.trim();
    if (q) {
      const patron = `%${q}%`;
      const condBusqueda = or(
        sql`${horariosObservaciones.contenido} ILIKE ${patron}`,
        sql`${horariosObservaciones.cursoNombre} ILIKE ${patron}`,
        sql`${usuarios.nombreUsuario} ILIKE ${patron}`,
        sql`concat_ws(' ', ${personas.apellidoPaterno}, ${personas.apellidoMaterno}, ${personas.nombres}) ILIKE ${patron}`,
        sql`to_char(${horariosObservaciones.fechaClase}, 'DD/MM/YYYY') ILIKE ${patron}`,
        sql`to_char(${horariosObservaciones.fechaClase}, 'YYYY-MM-DD') ILIKE ${patron}`,
      );
      if (condBusqueda) conds.push(condBusqueda);
    }

    const whereFiltrado = conds.length > 0 ? and(...conds) : undefined;
    const whereBase = baseConds.length > 0 ? and(...baseConds) : undefined;

    const [filas, countRows, filtrosRows] = await Promise.all([
      this.db
        .select({
          id: horariosObservaciones.id,
          seccionId: horariosObservaciones.seccionId,
          horarioId: horariosObservaciones.horarioId,
          fechaClase: horariosObservaciones.fechaClase,
          diaSemana: horariosObservaciones.diaSemana,
          horaInicio: horariosObservaciones.horaInicio,
          horaFin: horariosObservaciones.horaFin,
          cursoNombre: horariosObservaciones.cursoNombre,
          seccionNombre: sql<string>`concat(${grados.numero}, '.° ', ${secciones.nombre})`,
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
        .innerJoin(secciones, eq(horariosObservaciones.seccionId, secciones.id))
        .innerJoin(grados, eq(secciones.gradoId, grados.id))
        .innerJoin(usuarios, eq(horariosObservaciones.usuarioId, usuarios.id))
        .leftJoin(personas, eq(usuarios.personaId, personas.id))
        .leftJoin(horarios, eq(horariosObservaciones.horarioId, horarios.id))
        .leftJoin(cursosSeccion, eq(horarios.cursoSeccionId, cursosSeccion.id))
        .where(whereFiltrado)
        .orderBy(desc(horariosObservaciones.creadoEn))
        .limit(limit)
        .offset(offset),
      this.db
        .select({ total: sql<number>`count(*)::int` })
        .from(horariosObservaciones)
        .innerJoin(usuarios, eq(horariosObservaciones.usuarioId, usuarios.id))
        .leftJoin(personas, eq(usuarios.personaId, personas.id))
        .leftJoin(horarios, eq(horariosObservaciones.horarioId, horarios.id))
        .leftJoin(cursosSeccion, eq(horarios.cursoSeccionId, cursosSeccion.id))
        .where(whereFiltrado),
      this.db
        .select({
          cursoNombre: horariosObservaciones.cursoNombre,
          seccionId: horariosObservaciones.seccionId,
          seccionNombre: sql<string>`concat(${grados.numero}, '.° ', ${secciones.nombre})`,
          mes: sql<string>`to_char(COALESCE(${horariosObservaciones.fechaClase}, (${horariosObservaciones.creadoEn} AT TIME ZONE 'UTC' AT TIME ZONE 'America/Lima')::date), 'YYYY-MM')`,
        })
        .from(horariosObservaciones)
        .innerJoin(secciones, eq(horariosObservaciones.seccionId, secciones.id))
        .innerJoin(grados, eq(secciones.gradoId, grados.id))
        .leftJoin(horarios, eq(horariosObservaciones.horarioId, horarios.id))
        .leftJoin(cursosSeccion, eq(horarios.cursoSeccionId, cursosSeccion.id))
        .where(whereBase),
    ]);

    const total = Number(countRows[0]?.total ?? 0);
    const totalPages = Math.max(1, Math.ceil(total / limit));

    const cursosSet = new Set<string>();
    const seccionesMap = new Map<string, string>();
    const mesesSet = new Set<string>();
    for (const r of filtrosRows) {
      if (r.cursoNombre) cursosSet.add(r.cursoNombre);
      if (r.seccionId && r.seccionNombre) seccionesMap.set(r.seccionId, r.seccionNombre);
      if (r.mes) mesesSet.add(r.mes);
    }

    const data: ObservacionHorarioResponseDto[] = filas.map((f) => {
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
        seccionNombre: f.seccionNombre ?? null,
        tipo: f.tipo as TipoObservacionHorario,
        contenido: f.contenido,
        documentoUrl: f.documentoUrl ?? null,
        autorId: f.autorId,
        autorNombre: nombreCompleto || f.username,
        autorRol: f.autorRol ?? null,
        creadoEn: f.creadoEn,
      };
    });

    return {
      data,
      meta: { page, limit, total, totalPages },
      filtros: {
        cursos: Array.from(cursosSet).sort((a, b) => a.localeCompare(b, "es")),
        secciones: Array.from(seccionesMap.entries())
          .map(([id, nombre]) => ({ id, nombre }))
          .sort((a, b) => a.nombre.localeCompare(b.nombre, "es", { numeric: true })),
        meses: Array.from(mesesSet).sort((a, b) => b.localeCompare(a)),
      },
    };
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
