import { Inject, Injectable } from "@nestjs/common";
import { and, asc, desc, eq, inArray, isNull, or, sql } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import { Database, DRIZZLE } from "../../../core/database";
import {
  aniosAcademicos,
  apoderados,
  cursos,
  cursosSeccion,
  docentes,
  estudianteApoderados,
  estudiantes,
  grados,
  horarios,
  matriculas,
  periodosAcademicos,
  personas,
  roles,
  secciones,
  usuarioRoles,
  usuarios,
  variablesSistema,
} from "../../../core/database/schema";
import type { CursoAula, CursoAulaResumen, PeriodoAula } from "../interfaces";
import {
  docentePersonaSql,
  nombreSql,
  seccionNombreSql,
  totalEstudiantesSeccionSql,
} from "./aula-shared.helper";
import { estadoParaModificarSql } from "../../cierre-bimestre/cierre-bimestre.sql";

/**
 * Repositorio especializado en contexto de cursos, períodos, variables de sistema
 * y verificación de permisos de acceso (docente, estudiante, apoderado y directivos).
 */
const hijo = alias(personas, "hijo");

@Injectable()
export class AulaAccesoRepository {
  constructor(@Inject(DRIZZLE) private readonly db: Database) {}

  async findDocenteIdPorPersona(personaId: string): Promise<string | null> {
    const [fila] = await this.db
      .select({ id: docentes.id })
      .from(docentes)
      .where(eq(docentes.personaId, personaId))
      .limit(1);
    return fila?.id ?? null;
  }

  async findCurso(cursoSeccionId: string): Promise<CursoAula | null> {
    const [fila] = await this.db
      .select({
        id: cursosSeccion.id,
        docenteId: cursosSeccion.docenteId,
        seccionId: cursosSeccion.seccionId,
        anioAcademicoId: secciones.anioAcademicoId,
        cursoNombre: cursos.nombre,
        seccionNombre: seccionNombreSql,
      })
      .from(cursosSeccion)
      .innerJoin(cursos, eq(cursos.id, cursosSeccion.cursoId))
      .innerJoin(secciones, eq(secciones.id, cursosSeccion.seccionId))
      .innerJoin(grados, eq(grados.id, secciones.gradoId))
      .where(eq(cursosSeccion.id, cursoSeccionId))
      .limit(1);
    return fila ?? null;
  }

  async findPeriodo(periodoId: string): Promise<PeriodoAula | null> {
    const [fila] = await this.db
      .select({
        id: periodosAcademicos.id,
        anioAcademicoId: periodosAcademicos.anioAcademicoId,
        nombre: periodosAcademicos.nombre,
        fechaInicio: periodosAcademicos.fechaInicio,
        fechaFin: periodosAcademicos.fechaFin,
        estado: estadoParaModificarSql,
      })
      .from(periodosAcademicos)
      .where(eq(periodosAcademicos.id, periodoId))
      .limit(1);
    return fila ?? null;
  }

  async findPeriodoEnCurso(anioAcademicoId: string): Promise<PeriodoAula | null> {
    const [fila] = await this.db
      .select({
        id: periodosAcademicos.id,
        anioAcademicoId: periodosAcademicos.anioAcademicoId,
        nombre: periodosAcademicos.nombre,
        fechaInicio: periodosAcademicos.fechaInicio,
        fechaFin: periodosAcademicos.fechaFin,
        estado: periodosAcademicos.estado,
      })
      .from(periodosAcademicos)
      .where(
        and(
          eq(periodosAcademicos.anioAcademicoId, anioAcademicoId),
          eq(periodosAcademicos.estado, "en_curso"),
        ),
      )
      .limit(1);
    return fila ?? null;
  }

  async leerVariableEntera(codigo: string, porDefecto: number): Promise<number> {
    const [fila] = await this.db
      .select({ valor: variablesSistema.valor })
      .from(variablesSistema)
      .where(and(eq(variablesSistema.codigo, codigo), eq(variablesSistema.vigente, true)))
      .limit(1);
    const numero = fila ? Number(fila.valor) : Number.NaN;
    return Number.isFinite(numero) ? numero : porDefecto;
  }

  async cursosDelDocente(docenteId: string, anioAcademicoId: string): Promise<CursoAulaResumen[]> {
    return this.db
      .select({
        cursoSeccionId: cursosSeccion.id,
        cursoNombre: cursos.nombre,
        seccionNombre: seccionNombreSql,
        docenteNombre: nombreSql(personas),
        colorHex: cursos.colorHex,
        areaCurricular: cursos.areaCurricular,
        gradoNombre: grados.nombre,
        totalEstudiantes: totalEstudiantesSeccionSql,
      })
      .from(cursosSeccion)
      .innerJoin(cursos, eq(cursos.id, cursosSeccion.cursoId))
      .innerJoin(secciones, eq(secciones.id, cursosSeccion.seccionId))
      .innerJoin(grados, eq(grados.id, secciones.gradoId))
      .innerJoin(docentes, eq(docentes.id, cursosSeccion.docenteId))
      .innerJoin(personas, eq(personas.id, docentes.personaId))
      .where(
        and(eq(cursosSeccion.docenteId, docenteId), eq(secciones.anioAcademicoId, anioAcademicoId)),
      )
      .orderBy(asc(grados.numero), asc(secciones.nombre), asc(cursos.nombre));
  }

  /** Secciones donde el docente tiene cursos asignados en el año lectivo, agrupando sus cursos. */
  async seccionesDelDocente(
    docenteId: string,
    anioAcademicoId: string,
  ): Promise<
    Array<{
      seccionId: string;
      seccionNombre: string;
      gradoNombre: string | null;
      cursos: { cursoSeccionId: string; cursoNombre: string }[];
    }>
  > {
    const filas = await this.db
      .select({
        seccionId: secciones.id,
        seccionNombre: seccionNombreSql,
        gradoNombre: grados.nombre,
        cursoSeccionId: cursosSeccion.id,
        cursoNombre: cursos.nombre,
      })
      .from(cursosSeccion)
      .innerJoin(cursos, eq(cursos.id, cursosSeccion.cursoId))
      .innerJoin(secciones, eq(secciones.id, cursosSeccion.seccionId))
      .innerJoin(grados, eq(grados.id, secciones.gradoId))
      .where(
        and(eq(cursosSeccion.docenteId, docenteId), eq(secciones.anioAcademicoId, anioAcademicoId)),
      )
      .orderBy(asc(grados.numero), asc(secciones.nombre), asc(cursos.nombre));

    const mapa = new Map<
      string,
      {
        seccionId: string;
        seccionNombre: string;
        gradoNombre: string | null;
        cursos: { cursoSeccionId: string; cursoNombre: string }[];
      }
    >();
    for (const fila of filas) {
      const actual = mapa.get(fila.seccionId) ?? {
        seccionId: fila.seccionId,
        seccionNombre: fila.seccionNombre,
        gradoNombre: fila.gradoNombre,
        cursos: [],
      };
      actual.cursos.push({ cursoSeccionId: fila.cursoSeccionId, cursoNombre: fila.cursoNombre });
      mapa.set(fila.seccionId, actual);
    }
    return [...mapa.values()];
  }

  async cursosDelEstudiante(
    personaId: string,
    anioAcademicoId: string,
  ): Promise<CursoAulaResumen[]> {
    return this.db
      .select({
        cursoSeccionId: cursosSeccion.id,
        cursoNombre: cursos.nombre,
        seccionNombre: seccionNombreSql,
        docenteNombre: docentePersonaSql,
        colorHex: cursos.colorHex,
        areaCurricular: cursos.areaCurricular,
        gradoNombre: grados.nombre,
        totalEstudiantes: totalEstudiantesSeccionSql,
      })
      .from(matriculas)
      .innerJoin(estudiantes, eq(estudiantes.id, matriculas.estudianteId))
      .innerJoin(secciones, eq(secciones.id, matriculas.seccionId))
      .innerJoin(grados, eq(grados.id, secciones.gradoId))
      .innerJoin(cursosSeccion, eq(cursosSeccion.seccionId, secciones.id))
      .innerJoin(cursos, eq(cursos.id, cursosSeccion.cursoId))
      .where(
        and(
          or(eq(estudiantes.personaId, personaId), eq(estudiantes.id, personaId)),
          eq(matriculas.anioAcademicoId, anioAcademicoId),
          inArray(matriculas.estado, ["matriculado", "vigente"]),
        ),
      )
      .orderBy(asc(cursos.nombre));
  }

  async estudianteTieneMatriculaEnSeccion(personaId: string, seccionId: string): Promise<boolean> {
    const [fila] = await this.db
      .select({ id: matriculas.id })
      .from(matriculas)
      .innerJoin(estudiantes, eq(estudiantes.id, matriculas.estudianteId))
      .where(
        and(
          eq(estudiantes.personaId, personaId),
          eq(matriculas.seccionId, seccionId),
          inArray(matriculas.estado, ["matriculado", "vigente"]),
        ),
      )
      .limit(1);
    return Boolean(fila);
  }

  async cursosDelAnio(anioAcademicoId: string): Promise<CursoAulaResumen[]> {
    return this.db
      .select({
        cursoSeccionId: cursosSeccion.id,
        cursoNombre: cursos.nombre,
        seccionNombre: seccionNombreSql,
        docenteNombre: docentePersonaSql,
        colorHex: cursos.colorHex,
        areaCurricular: cursos.areaCurricular,
        gradoNombre: grados.nombre,
        totalEstudiantes: totalEstudiantesSeccionSql,
      })
      .from(cursosSeccion)
      .innerJoin(cursos, eq(cursos.id, cursosSeccion.cursoId))
      .innerJoin(secciones, eq(secciones.id, cursosSeccion.seccionId))
      .innerJoin(grados, eq(grados.id, secciones.gradoId))
      .where(eq(secciones.anioAcademicoId, anioAcademicoId))
      .orderBy(asc(grados.numero), asc(secciones.nombre), asc(cursos.nombre));
  }

  async cursosDelApoderado(
    apoderadoPersonaId: string,
    anioAcademicoId: string,
  ): Promise<CursoAulaResumen[]> {
    const filas = await this.db
      .select({
        cursoSeccionId: cursosSeccion.id,
        cursoNombre: cursos.nombre,
        seccionNombre: seccionNombreSql,
        docenteNombre: docentePersonaSql,
        colorHex: cursos.colorHex,
        areaCurricular: cursos.areaCurricular,
        gradoNombre: grados.nombre,
        totalEstudiantes: totalEstudiantesSeccionSql,
        estudianteId: estudiantes.id,
        estudianteNombre: sql<string>`concat(${hijo.apellidoPaterno}, ' ', ${hijo.apellidoMaterno}, ', ', ${hijo.nombres})`,
      })
      .from(estudianteApoderados)
      .innerJoin(apoderados, eq(apoderados.id, estudianteApoderados.apoderadoId))
      .innerJoin(estudiantes, eq(estudiantes.id, estudianteApoderados.estudianteId))
      .innerJoin(hijo, eq(hijo.id, estudiantes.personaId))
      .innerJoin(matriculas, eq(matriculas.estudianteId, estudiantes.id))
      .innerJoin(secciones, eq(secciones.id, matriculas.seccionId))
      .innerJoin(grados, eq(grados.id, secciones.gradoId))
      .innerJoin(cursosSeccion, eq(cursosSeccion.seccionId, secciones.id))
      .innerJoin(cursos, eq(cursos.id, cursosSeccion.cursoId))
      .where(
        and(
          eq(apoderados.personaId, apoderadoPersonaId),
          isNull(apoderados.eliminadoEn),
          eq(matriculas.anioAcademicoId, anioAcademicoId),
          inArray(matriculas.estado, ["matriculado", "vigente"]),
        ),
      )
      .orderBy(asc(grados.numero), asc(secciones.nombre), asc(cursos.nombre));

    // Hermanos en la misma sección comparten el curso: sale una vez, con ambos
    const porCurso = new Map<string, CursoAulaResumen>();
    for (const { estudianteId, estudianteNombre, ...fila } of filas) {
      const curso = porCurso.get(fila.cursoSeccionId) ?? { ...fila, hijos: [] };
      curso.hijos?.push({ estudianteId, nombreCompleto: estudianteNombre });
      porCurso.set(fila.cursoSeccionId, curso);
    }
    return [...porCurso.values()];
  }

  /** Bloques horarios de clase de un día ISO (1..7) agrupados por curso-sección, fusionando bloques contiguos. */
  async horariosHoyPorCursos(
    cursoSeccionIds: string[],
    diaSemana: number,
  ): Promise<Map<string, { horaInicio: string; horaFin: string }[]>> {
    const resultado = new Map<string, { horaInicio: string; horaFin: string }[]>();
    if (cursoSeccionIds.length === 0) return resultado;

    const filas = await this.db
      .select({
        cursoSeccionId: horarios.cursoSeccionId,
        horaInicio: sql<string>`to_char(${horarios.horaInicio}, 'HH24:MI')`,
        horaFin: sql<string>`to_char(${horarios.horaFin}, 'HH24:MI')`,
      })
      .from(horarios)
      .where(
        and(
          inArray(horarios.cursoSeccionId, cursoSeccionIds),
          eq(horarios.diaSemana, diaSemana),
          eq(horarios.tipoBloque, "clase"),
        ),
      )
      .orderBy(asc(horarios.horaInicio));

    for (const f of filas) {
      if (!f.cursoSeccionId) continue;
      const lista = resultado.get(f.cursoSeccionId) ?? [];
      const ultimo = lista.at(-1);
      if (ultimo && ultimo.horaFin === f.horaInicio) {
        ultimo.horaFin = f.horaFin;
      } else {
        lista.push({ horaInicio: f.horaInicio, horaFin: f.horaFin });
      }
      resultado.set(f.cursoSeccionId, lista);
    }
    return resultado;
  }

  async apoderadoTieneHijoEnSeccion(
    apoderadoPersonaId: string,
    seccionId: string,
  ): Promise<boolean> {
    const [fila] = await this.db
      .select({ id: matriculas.id })
      .from(estudianteApoderados)
      .innerJoin(apoderados, eq(apoderados.id, estudianteApoderados.apoderadoId))
      .innerJoin(estudiantes, eq(estudiantes.id, estudianteApoderados.estudianteId))
      .innerJoin(matriculas, eq(matriculas.estudianteId, estudiantes.id))
      .where(
        and(
          eq(apoderados.personaId, apoderadoPersonaId),
          isNull(apoderados.eliminadoEn),
          eq(matriculas.seccionId, seccionId),
          inArray(matriculas.estado, ["matriculado", "vigente"]),
        ),
      )
      .limit(1);
    return Boolean(fila);
  }

  async esApoderadoDeEstudiante(
    apoderadoPersonaId: string,
    estudiantePersonaIdOId: string,
  ): Promise<boolean> {
    const [fila] = await this.db
      .select({ estudianteId: estudiantes.id })
      .from(estudianteApoderados)
      .innerJoin(apoderados, eq(apoderados.id, estudianteApoderados.apoderadoId))
      .innerJoin(estudiantes, eq(estudiantes.id, estudianteApoderados.estudianteId))
      .where(
        and(
          eq(apoderados.personaId, apoderadoPersonaId),
          isNull(apoderados.eliminadoEn),
          or(
            eq(estudiantes.personaId, estudiantePersonaIdOId),
            eq(estudiantes.id, estudiantePersonaIdOId),
          ),
        ),
      )
      .limit(1);
    return Boolean(fila);
  }

  async estudiantesDeApoderadoEnSeccion(
    apoderadoPersonaId: string,
    seccionId: string,
  ): Promise<
    Array<{
      estudianteId: string;
      personaId: string;
      matriculaId: string;
      nombreCompleto: string;
    }>
  > {
    return this.db
      .select({
        estudianteId: estudiantes.id,
        personaId: personas.id,
        matriculaId: matriculas.id,
        nombreCompleto: nombreSql(personas),
      })
      .from(estudianteApoderados)
      .innerJoin(apoderados, eq(apoderados.id, estudianteApoderados.apoderadoId))
      .innerJoin(estudiantes, eq(estudiantes.id, estudianteApoderados.estudianteId))
      .innerJoin(personas, eq(personas.id, estudiantes.personaId))
      .innerJoin(matriculas, eq(matriculas.estudianteId, estudiantes.id))
      .where(
        and(
          eq(apoderados.personaId, apoderadoPersonaId),
          isNull(apoderados.eliminadoEn),
          eq(matriculas.seccionId, seccionId),
          inArray(matriculas.estado, ["matriculado", "vigente"]),
        ),
      )
      .orderBy(asc(personas.apellidoPaterno), asc(personas.nombres));
  }

  /** Estudiantes con matrícula activa en el año lectivo vinculados al apoderado. */
  async hijosDelApoderado(
    apoderadoPersonaId: string,
    anioAcademicoId: string,
  ): Promise<
    Array<{
      estudianteId: string;
      personaId: string;
      codigo: string;
      nombreCompleto: string;
      seccionNombre: string;
      gradoNombre: string;
    }>
  > {
    const filas = await this.db
      .select({
        estudianteId: estudiantes.id,
        personaId: personas.id,
        codigo: estudiantes.codigo,
        nombreCompleto: nombreSql(personas),
        seccionNombre: seccionNombreSql,
        gradoNombre: grados.nombre,
      })
      .from(estudianteApoderados)
      .innerJoin(apoderados, eq(apoderados.id, estudianteApoderados.apoderadoId))
      .innerJoin(estudiantes, eq(estudiantes.id, estudianteApoderados.estudianteId))
      .innerJoin(personas, eq(personas.id, estudiantes.personaId))
      .innerJoin(matriculas, eq(matriculas.estudianteId, estudiantes.id))
      .innerJoin(secciones, eq(secciones.id, matriculas.seccionId))
      .innerJoin(grados, eq(grados.id, secciones.gradoId))
      .where(
        and(
          eq(apoderados.personaId, apoderadoPersonaId),
          isNull(apoderados.eliminadoEn),
          eq(matriculas.anioAcademicoId, anioAcademicoId),
          inArray(matriculas.estado, ["matriculado", "vigente"]),
        ),
      )
      .orderBy(asc(grados.numero), asc(personas.apellidoPaterno), asc(personas.nombres));

    const vistos = new Set<string>();
    return filas.filter((fila) => {
      if (vistos.has(fila.estudianteId)) return false;
      vistos.add(fila.estudianteId);
      return true;
    });
  }

  /** Estudiantes con matrícula activa en la sección, alertas pedagógicas/médicas y apoderados. */
  async estudiantesDeSeccion(seccionId: string): Promise<
    Array<{
      estudianteId: string;
      matriculaId: string;
      codigo: string;
      numeroDocumento: string;
      nombreCompleto: string;
      fechaNacimiento: string | null;
      fotoUrl: string | null;
      correo: string | null;
      celular: string | null;
      estadoMatricula: string;
      tieneDiscapacidad: boolean;
      detalleDiscapacidad: string | null;
      alergias: string | null;
      condicionesMedicas: string | null;
      grupoSanguineo: string | null;
      apoderadoPrincipal: {
        nombreCompleto: string;
        parentesco: string;
        telefono: string | null;
        celular: string | null;
        esPrincipal: boolean;
        contactoEmergencia: boolean;
      } | null;
      apoderados: Array<{
        nombreCompleto: string;
        parentesco: string;
        telefono: string | null;
        celular: string | null;
        esPrincipal: boolean;
        contactoEmergencia: boolean;
      }>;
    }>
  > {
    const filas = await this.db
      .select({
        estudianteId: estudiantes.id,
        matriculaId: matriculas.id,
        codigo: estudiantes.codigo,
        numeroDocumento: personas.numeroDocumento,
        nombreCompleto: nombreSql(personas),
        fechaNacimiento: personas.fechaNacimiento,
        fotoUrl: personas.fotoUrl,
        correo: personas.correo,
        celular: personas.celular,
        estadoMatricula: matriculas.estado,
        tieneDiscapacidad: estudiantes.tieneDiscapacidad,
        detalleDiscapacidad: estudiantes.detalleDiscapacidad,
        alergias: estudiantes.alergias,
        condicionesMedicas: estudiantes.condicionesMedicas,
        grupoSanguineo: estudiantes.grupoSanguineo,
      })
      .from(matriculas)
      .innerJoin(estudiantes, eq(estudiantes.id, matriculas.estudianteId))
      .innerJoin(personas, eq(personas.id, estudiantes.personaId))
      .where(
        and(
          eq(matriculas.seccionId, seccionId),
          inArray(matriculas.estado, ["matriculado", "vigente"]),
          isNull(estudiantes.eliminadoEn),
          isNull(personas.eliminadoEn),
        ),
      )
      .orderBy(asc(personas.apellidoPaterno), asc(personas.apellidoMaterno), asc(personas.nombres));

    if (filas.length === 0) return [];

    const estudianteIds = filas.map((f) => f.estudianteId);
    const apoderadosFilas = await this.db
      .select({
        estudianteId: estudianteApoderados.estudianteId,
        esPrincipal: estudianteApoderados.esPrincipal,
        contactoEmergencia: estudianteApoderados.contactoEmergencia,
        parentesco: estudianteApoderados.parentesco,
        nombreCompleto: nombreSql(personas),
        telefono: personas.telefono,
        celular: personas.celular,
      })
      .from(estudianteApoderados)
      .innerJoin(apoderados, eq(apoderados.id, estudianteApoderados.apoderadoId))
      .innerJoin(personas, eq(personas.id, apoderados.personaId))
      .where(
        and(
          inArray(estudianteApoderados.estudianteId, estudianteIds),
          isNull(apoderados.eliminadoEn),
          isNull(personas.eliminadoEn),
        ),
      )
      .orderBy(desc(estudianteApoderados.esPrincipal), asc(estudianteApoderados.creadoEn));

    const mapaApoderados = new Map<
      string,
      Array<{
        nombreCompleto: string;
        parentesco: string;
        telefono: string | null;
        celular: string | null;
        esPrincipal: boolean;
        contactoEmergencia: boolean;
      }>
    >();
    for (const ap of apoderadosFilas) {
      const lista = mapaApoderados.get(ap.estudianteId) ?? [];
      lista.push({
        nombreCompleto: ap.nombreCompleto,
        parentesco: ap.parentesco,
        telefono: ap.telefono,
        celular: ap.celular,
        esPrincipal: ap.esPrincipal,
        contactoEmergencia: ap.contactoEmergencia,
      });
      mapaApoderados.set(ap.estudianteId, lista);
    }

    return filas.map((fila) => {
      const listaApoderados = mapaApoderados.get(fila.estudianteId) ?? [];
      return {
        ...fila,
        apoderadoPrincipal: listaApoderados[0] ?? null,
        apoderados: listaApoderados,
      };
    });
  }

  async usuariosConRol(nombresRol: readonly string[]): Promise<string[]> {
    const filas = await this.db
      .selectDistinct({ id: usuarios.id })
      .from(usuarios)
      .innerJoin(usuarioRoles, eq(usuarioRoles.usuarioId, usuarios.id))
      .innerJoin(roles, eq(roles.id, usuarioRoles.rolId))
      .where(
        and(
          inArray(roles.nombre, [...nombresRol]),
          eq(usuarioRoles.vigente, true),
          isNull(usuarios.eliminadoEn),
          eq(usuarios.estado, "activo"),
        ),
      );
    return filas.map((fila) => fila.id);
  }

  async usuariosEstudiantesDeSeccion(
    seccionId: string,
    anioAcademicoId: string,
  ): Promise<string[]> {
    const filas = await this.db
      .selectDistinct({ id: usuarios.id })
      .from(matriculas)
      .innerJoin(estudiantes, eq(estudiantes.id, matriculas.estudianteId))
      .innerJoin(usuarios, eq(usuarios.personaId, estudiantes.personaId))
      .where(
        and(
          eq(matriculas.seccionId, seccionId),
          eq(matriculas.anioAcademicoId, anioAcademicoId),
          eq(matriculas.estado, "matriculado"),
          isNull(usuarios.eliminadoEn),
        ),
      );
    return filas.map((fila) => fila.id);
  }

  /** Usuarios de la sección que hoy pueden entrar al aula (los retirados quedan fuera). */
  async usuariosConMatriculaActiva(seccionId: string): Promise<string[]> {
    const filas = await this.db
      .selectDistinct({ id: usuarios.id })
      .from(matriculas)
      .innerJoin(estudiantes, eq(estudiantes.id, matriculas.estudianteId))
      .innerJoin(usuarios, eq(usuarios.personaId, estudiantes.personaId))
      .where(
        and(
          eq(matriculas.seccionId, seccionId),
          inArray(matriculas.estado, ["matriculado", "vigente"]),
          isNull(usuarios.eliminadoEn),
        ),
      );
    return filas.map((fila) => fila.id);
  }

  async obtenerAnioPorCursoSeccion(
    cursoSeccionId: string,
  ): Promise<{ id: string; anio: number; estado: string } | null> {
    const [fila] = await this.db
      .select({
        id: aniosAcademicos.id,
        anio: aniosAcademicos.anio,
        estado: aniosAcademicos.estado,
      })
      .from(cursosSeccion)
      .innerJoin(secciones, eq(secciones.id, cursosSeccion.seccionId))
      .innerJoin(aniosAcademicos, eq(aniosAcademicos.id, secciones.anioAcademicoId))
      .where(eq(cursosSeccion.id, cursoSeccionId))
      .limit(1);
    return fila ?? null;
  }

  async obtenerDocenteUsuarioId(cursoSeccionId: string): Promise<string | null> {
    const [fila] = await this.db
      .select({ usuarioId: usuarios.id })
      .from(cursosSeccion)
      .innerJoin(docentes, eq(docentes.id, cursosSeccion.docenteId))
      .innerJoin(usuarios, eq(usuarios.personaId, docentes.personaId))
      .where(eq(cursosSeccion.id, cursoSeccionId))
      .limit(1);
    return fila?.usuarioId ?? null;
  }

  async obtenerMatriculaActivaEstudiante(
    personaId: string,
    seccionId: string,
  ): Promise<{ id: string; estudianteId: string } | null> {
    const [fila] = await this.db
      .select({ id: matriculas.id, estudianteId: estudiantes.id })
      .from(matriculas)
      .innerJoin(estudiantes, eq(estudiantes.id, matriculas.estudianteId))
      .where(
        and(
          eq(estudiantes.personaId, personaId),
          eq(matriculas.seccionId, seccionId),
          inArray(matriculas.estado, ["matriculado", "vigente"]),
        ),
      )
      .limit(1);
    return fila ?? null;
  }
}
