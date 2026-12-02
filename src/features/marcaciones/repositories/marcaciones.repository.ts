import { Inject, Injectable } from "@nestjs/common";
import { and, desc, eq, inArray, sql, type SQL, notInArray, isNull, or } from "drizzle-orm";
import {
  CARGOS_ESTUDIANTE_APODERADO,
  esEstudianteSql,
} from "../../../common/utils/es-estudiante.sql";
import dayjs from "dayjs";
import {
  BLOQUEO_PIN_POR_DEFECTO,
  VARIABLES_BLOQUEO_PIN,
  segundosDeBloqueoSql,
} from "../../credenciales/utils/bloqueo-pin.util";
import { decodeCursor, encodeCursor } from "../../../common/utils";
import { Database, DRIZZLE } from "../../../core/database";
import {
  apoderados,
  cargos,
  clavesMarcado,
  credenciales,
  docentes,
  estudianteApoderados,
  estudiantes,
  grados,
  marcaciones,
  matriculas,
  personaCargos,
  personas,
  secciones,
  usuarios,
  variablesSistema,
} from "../../../core/database/schema";
import type {
  OrigenMarcacion,
  ResultadoMarcacion,
  TipoMarcacion,
  TipoPersonaMarcacion,
} from "../constants";
import type {
  GrupoPanelDto,
  MarcacionResponseDto,
  PersonaPendienteDto,
  ReporteMarcacionesQueryDto,
  ReporteMarcacionesResponseDto,
} from "../dto";
import type {
  CambioDeTipo,
  CredencialParaMarcar,
  IMarcacionesRepository,
  MarcacionDelDia,
  NuevaMarcacion,
  PersonaParaMarcar,
} from "../interfaces";

import { clasesDeDocentes, claveClases } from "./clases-docente.query";
import type { BloqueDeClase } from "../utils";

interface CursorReporte {
  fechaHora: string;
  id: string;
}

const nombreCompletoSql = sql<string>`TRIM(${personas.apellidoPaterno} || ' ' || COALESCE(${personas.apellidoMaterno}, '') || ', ' || ${personas.nombres})`;

// Columna calificada a mano: con una sola tabla Drizzle escribe solo "id" dentro de las subconsultas.
const esEstudiante = esEstudianteSql(sql.raw('"personas"."id"'));

const tipoPersonaSql = sql<string>`CASE
  WHEN ${esEstudiante} THEN 'estudiantes'
  WHEN EXISTS (SELECT 1 FROM ${docentes} d WHERE d.persona_id = ${personas.id}) THEN 'docentes'
  ELSE 'administrativos' END`;

const columnasCredencial = {
  id: credenciales.id,
  personaId: credenciales.personaId,
  pinHash: credenciales.pinHash,
  verificacionHash: clavesMarcado.verificacionHash,
  longitudVerificacion: clavesMarcado.longitudVerificacion,
  activa: credenciales.activa,
  venceEn: credenciales.venceEn,
  intentosFallidos: credenciales.intentosFallidos,
  segundosBloqueo: segundosDeBloqueoSql,
};

function siguienteDia(fecha: string): string {
  return dayjs(fecha).add(1, "day").format("YYYY-MM-DD");
}

@Injectable()
export class MarcacionesRepository implements IMarcacionesRepository {
  constructor(@Inject(DRIZZLE) private readonly db: Database) {}

  /** Para las consultas compartidas entre módulos (p. ej. las clases del docente). */
  get conexion(): Database {
    return this.db;
  }

  private seleccion() {
    return {
      id: marcaciones.id,
      personaId: marcaciones.personaId,
      nombreCompleto: nombreCompletoSql,
      fotoUrl: personas.fotoUrl,
      tipoPersona: tipoPersonaSql,
      tipo: marcaciones.tipo,
      fechaHora: marcaciones.fechaHora,
      origen: marcaciones.origen,
      resultado: marcaciones.resultado,
      minutosTardanza: marcaciones.minutosTardanza,
      justificada: marcaciones.justificada,
      motivoJustificacion: marcaciones.motivoJustificacion,
      justificadaEn: marcaciones.justificadaEn,
      observacion: marcaciones.observacion,
      equipoCodigo: marcaciones.equipoCodigo,
      // Nombre actual de esa computadora; los anteriores están en la bitácora
      equipoNombre: sql<string | null>`(SELECT COALESCE(s.nombre, 'Kiosko ' ||
        (SELECT count(*) FROM solicitudes_kiosko x WHERE x.solicitado_en <= s.solicitado_en))
        FROM solicitudes_kiosko s WHERE s.codigo = marcaciones.equipo_codigo)`,
    };
  }

  private mapear(fila: {
    id: string;
    personaId: string;
    nombreCompleto: string;
    fotoUrl: string | null;
    tipoPersona: string;
    tipo: string;
    fechaHora: string;
    origen: string;
    resultado: string;
    minutosTardanza: number;
    justificada: boolean;
    motivoJustificacion: string | null;
    justificadaEn: string | null;
    observacion: string | null;
    equipoCodigo: string | null;
    equipoNombre: string | null;
  }): MarcacionResponseDto {
    return {
      ...fila,
      tipoPersona: fila.tipoPersona as TipoPersonaMarcacion,
      tipo: fila.tipo as TipoMarcacion,
      origen: fila.origen as OrigenMarcacion,
      resultado: fila.resultado as ResultadoMarcacion,
    };
  }

  /** Busca por el código del carné (QR) y, si no existe, por el DNI escrito en el kiosko. */
  async findCredencialPorCodigo(codigo: string): Promise<CredencialParaMarcar | null> {
    const porCodigo = await this.primeraCredencial(eq(credenciales.codigo, codigo));
    if (porCodigo) return porCodigo;

    const [porDocumento] = await this.db
      .select(columnasCredencial)
      .from(credenciales)
      .leftJoin(clavesMarcado, eq(clavesMarcado.personaId, credenciales.personaId))
      .innerJoin(personas, eq(personas.id, credenciales.personaId))
      .where(eq(personas.numeroDocumento, codigo))
      .orderBy(desc(credenciales.activa), desc(credenciales.emitidaEn))
      .limit(1);
    return porDocumento ?? null;
  }

  findCredencialPorClaveMarcado(codigo: string): Promise<CredencialParaMarcar | null> {
    return this.primeraCredencial(eq(clavesMarcado.codigo, codigo));
  }

  findCredencialPorCarne(codigo: string): Promise<CredencialParaMarcar | null> {
    return this.primeraCredencial(eq(credenciales.codigo, codigo));
  }

  /** El lector entrega solo los dígitos del QR (`CR-70123456-482` llega como `70123456482`). */
  findCredencialPorDigitosDelCarne(digitos: string): Promise<CredencialParaMarcar | null> {
    return this.primeraCredencial(
      sql`regexp_replace(${credenciales.codigo}, '\\D', '', 'g') = ${digitos}`,
    );
  }

  findCredencialDePersona(personaId: string): Promise<CredencialParaMarcar | null> {
    return this.primeraCredencial(eq(credenciales.personaId, personaId));
  }

  async findPersonaIdPorDocumento(numeroDocumento: string): Promise<string | null> {
    const [fila] = await this.db
      .select({ id: personas.id })
      .from(personas)
      .where(eq(personas.numeroDocumento, numeroDocumento))
      .limit(1);
    return fila?.id ?? null;
  }

  /** La persona de un estudiante por su DNI o su código de estudiante; el DNI tiene prioridad. */
  async findPersonaDeEstudiante(texto: string): Promise<string | null> {
    const porDocumento = eq(personas.numeroDocumento, texto);
    const [fila] = await this.db
      .select({ personaId: personas.id })
      .from(estudiantes)
      .innerJoin(personas, eq(personas.id, estudiantes.personaId))
      .where(and(isNull(estudiantes.eliminadoEn), or(porDocumento, eq(estudiantes.codigo, texto))))
      .orderBy(desc(sql`${porDocumento}`))
      .limit(1);
    return fila?.personaId ?? null;
  }

  /** La credencial activa más reciente que cumple la condición; la clave de marcado es de la persona. */
  private async primeraCredencial(condicion: SQL): Promise<CredencialParaMarcar | null> {
    const [fila] = await this.db
      .select(columnasCredencial)
      .from(credenciales)
      .leftJoin(clavesMarcado, eq(clavesMarcado.personaId, credenciales.personaId))
      .where(condicion)
      .orderBy(desc(credenciales.activa), desc(credenciales.emitidaEn))
      .limit(1);
    return fila ?? null;
  }

  async registrarPinFallido(credencialId: string): Promise<number> {
    const variables = await this.db
      .select({ codigo: variablesSistema.codigo, valor: variablesSistema.valor })
      .from(variablesSistema)
      .where(
        and(
          inArray(variablesSistema.codigo, Object.values(VARIABLES_BLOQUEO_PIN)),
          eq(variablesSistema.vigente, true),
        ),
      );
    const leer = (codigo: string, porDefecto: number) => {
      const valor = Number(variables.find((v) => v.codigo === codigo)?.valor ?? porDefecto);
      return Number.isInteger(valor) && valor >= 0 ? valor : porDefecto;
    };
    const maximo = leer(VARIABLES_BLOQUEO_PIN.INTENTOS, BLOQUEO_PIN_POR_DEFECTO.intentos);
    const minutos = leer(VARIABLES_BLOQUEO_PIN.MINUTOS, BLOQUEO_PIN_POR_DEFECTO.minutos);

    // En una sola sentencia: dos envíos a la vez no pueden contar como uno. Un bloqueo ya vencido
    // reinicia la cuenta y uno vigente no se alarga.
    const vencido = sql`${credenciales.bloqueadaHasta} <= now()`;
    const nuevos = sql`(CASE WHEN ${vencido} THEN 1 ELSE ${credenciales.intentosFallidos} + 1 END)`;
    const [fila] = await this.db
      .update(credenciales)
      .set({
        intentosFallidos: sql`LEAST(${nuevos}, 32000)`,
        bloqueadaHasta: sql`CASE
          WHEN ${credenciales.bloqueadaHasta} > now() THEN ${credenciales.bloqueadaHasta}
          WHEN ${maximo}::int > 0 AND ${nuevos} >= ${maximo}::int THEN date_trunc('second', now()) + make_interval(mins => ${minutos}::int)
          ELSE NULL END`,
      })
      .where(eq(credenciales.id, credencialId))
      .returning({ segundos: segundosDeBloqueoSql });
    return fila?.segundos ?? 0;
  }

  async limpiarIntentosPin(credencialId: string): Promise<void> {
    await this.db
      .update(credenciales)
      .set({ intentosFallidos: 0, bloqueadaHasta: null })
      .where(eq(credenciales.id, credencialId));
  }

  async findPersonaParaMarcar(personaId: string): Promise<PersonaParaMarcar | null> {
    // Con una sola tabla Drizzle no califica las columnas: las subconsultas usan "personas"."id" explícito.
    const [fila] = await this.db
      .select({
        personaId: personas.id,
        nombres: personas.nombres,
        nombreCompleto: nombreCompletoSql,
        fotoUrl: personas.fotoUrl,
        estudianteId: sql<
          string | null
        >`(SELECT e.id FROM ${estudiantes} e WHERE e.persona_id = "personas"."id" LIMIT 1)`,
        esEstudiante,
        docenteActivo: sql<
          boolean | null
        >`(SELECT (d.estado = 'activo' AND d.eliminado_en IS NULL) FROM ${docentes} d WHERE d.persona_id = "personas"."id" LIMIT 1)`,
        cargoVigente: sql<boolean>`EXISTS (SELECT 1 FROM ${personaCargos} pc WHERE pc.persona_id = "personas"."id" AND pc.vigente)`,
      })
      .from(personas)
      .where(eq(personas.id, personaId))
      .limit(1);
    if (!fila) return null;

    if (fila.estudianteId && fila.esEstudiante) {
      return {
        ...base(fila),
        tipoPersona: "estudiantes",
        estudianteId: fila.estudianteId,
        vigente: true,
      };
    }
    if (fila.docenteActivo !== null) {
      return {
        ...base(fila),
        tipoPersona: "docentes",
        estudianteId: null,
        vigente: fila.docenteActivo,
      };
    }
    if (fila.cargoVigente) {
      return { ...base(fila), tipoPersona: "administrativos", estudianteId: null, vigente: true };
    }
    return { ...base(fila), tipoPersona: null, estudianteId: null, vigente: false };

    function base(f: typeof fila) {
      return {
        personaId: f.personaId,
        nombres: f.nombres,
        nombreCompleto: f.nombreCompleto,
        fotoUrl: f.fotoUrl,
      };
    }
  }

  async tieneMatriculaVigente(estudianteId: string, anioAcademicoId: string): Promise<boolean> {
    const [fila] = await this.db
      .select({ id: matriculas.id })
      .from(matriculas)
      .where(
        and(
          eq(matriculas.estudianteId, estudianteId),
          eq(matriculas.anioAcademicoId, anioAcademicoId),
          eq(matriculas.estado, "matriculado"),
        ),
      )
      .limit(1);
    return Boolean(fila);
  }

  /** Clases de un docente en una fecha, para calcular su entrada y salida esperadas. */
  async clasesDeDocenteEnFecha(personaId: string, fecha: string): Promise<BloqueDeClase[]> {
    const clases = await clasesDeDocentes(this.db, [personaId], [fecha]);
    return clases.get(claveClases(personaId, fecha)) ?? [];
  }

  async marcacionesDePersonaEnFecha(personaId: string, fecha: string): Promise<MarcacionDelDia[]> {
    const filas = await this.db
      .select({
        id: marcaciones.id,
        tipo: marcaciones.tipo,
        fechaHora: marcaciones.fechaHora,
        origen: marcaciones.origen,
      })
      .from(marcaciones)
      .where(
        and(
          eq(marcaciones.personaId, personaId),
          sql`${marcaciones.fechaHora} >= ${`${fecha} 00:00:00`}::timestamp`,
          sql`${marcaciones.fechaHora} < ${`${siguienteDia(fecha)} 00:00:00`}::timestamp`,
        ),
      )
      .orderBy(marcaciones.fechaHora);
    return filas.map((f) => ({
      ...f,
      tipo: f.tipo as TipoMarcacion,
      origen: f.origen as OrigenMarcacion,
    }));
  }

  /**
   * Ejecuta `trabajo` con un bloqueo por persona y día: kiosko, reloj y marcación manual leen y guardan por turnos,
   * así dos envíos a la vez no crean dos entradas. Las escrituras de `trabajo` son atómicas. Dentro solo se usa el
   * repositorio recibido: pedir otra conexión del pool con el bloqueo tomado puede agotarlo.
   */
  async conBloqueoDelDia<T>(
    personaId: string,
    fecha: string,
    trabajo: (repositorio: MarcacionesRepository) => Promise<T>,
  ): Promise<T> {
    return this.db.transaction(async (tx) => {
      const clave = `marcacion:${personaId}:${fecha}`;
      await tx.execute(sql`SELECT pg_advisory_xact_lock(hashtextextended(${clave}, 0))`);
      return trabajo(new MarcacionesRepository(tx));
    });
  }

  async insertar(data: NuevaMarcacion): Promise<MarcacionResponseDto> {
    const [creada] = await this.db
      .insert(marcaciones)
      .values({
        personaId: data.personaId,
        credencialId: data.credencialId,
        turnoId: data.turnoId,
        tipo: data.tipo,
        fechaHora: data.fechaHora,
        origen: data.origen,
        resultado: data.resultado,
        minutosTardanza: data.minutosTardanza,
        observacion: data.observacion ?? null,
        registradaPorId: data.registradaPorId ?? null,
        equipoId: data.equipoId ?? null,
        equipoCodigo: data.equipoCodigo ?? null,
      })
      .returning({ id: marcaciones.id });
    const completa = await this.findById(creada.id);
    if (!completa) throw new Error("La marcación recién creada no se pudo leer.");
    return completa;
  }

  /**
   * La marca nueva toma el lugar de la guardada (salida más tarde o entrada más temprana). La justificación era
   * de la hora anterior, así que se quita; los valores anteriores quedan en la bitácora.
   */
  async reemplazar(id: string, data: NuevaMarcacion): Promise<MarcacionResponseDto> {
    await this.db
      .update(marcaciones)
      .set({
        credencialId: data.credencialId,
        turnoId: data.turnoId,
        fechaHora: data.fechaHora,
        origen: data.origen,
        resultado: data.resultado,
        minutosTardanza: data.minutosTardanza,
        observacion: data.observacion ?? null,
        registradaPorId: data.registradaPorId ?? null,
        equipoId: data.equipoId ?? null,
        equipoCodigo: data.equipoCodigo ?? null,
        justificada: false,
        motivoJustificacion: null,
        justificadaPorId: null,
        justificadaEn: null,
      })
      .where(eq(marcaciones.id, id));
    const completa = await this.findById(id);
    if (!completa) throw new Error("La marcación reemplazada no se pudo leer.");
    return completa;
  }

  async reetiquetar(id: string, cambio: CambioDeTipo): Promise<void> {
    await this.db
      .update(marcaciones)
      .set({
        tipo: cambio.tipo,
        resultado: cambio.resultado,
        minutosTardanza: cambio.minutosTardanza,
        justificada: false,
        motivoJustificacion: null,
        justificadaPorId: null,
        justificadaEn: null,
      })
      .where(eq(marcaciones.id, id));
  }

  async findById(id: string): Promise<MarcacionResponseDto | null> {
    const [fila] = await this.db
      .select(this.seleccion())
      .from(marcaciones)
      .innerJoin(personas, eq(personas.id, marcaciones.personaId))
      .where(eq(marcaciones.id, id))
      .limit(1);
    return fila ? this.mapear(fila) : null;
  }

  async justificar(id: string, motivo: string, usuarioId: string): Promise<MarcacionResponseDto> {
    await this.db
      .update(marcaciones)
      .set({
        justificada: true,
        motivoJustificacion: motivo,
        justificadaPorId: usuarioId,
        justificadaEn: sql`CURRENT_TIMESTAMP`,
      })
      .where(eq(marcaciones.id, id));
    const actualizada = await this.findById(id);
    if (!actualizada) throw new Error("La marcación justificada no se pudo leer.");
    return actualizada;
  }

  /** Marcaciones completas entre dos fechas (incluidas), opcionalmente de una persona. */
  async marcacionesEntre(
    desde: string,
    hasta: string,
    personaId?: string,
  ): Promise<MarcacionResponseDto[]> {
    const filas = await this.db
      .select(this.seleccion())
      .from(marcaciones)
      .innerJoin(personas, eq(personas.id, marcaciones.personaId))
      .where(
        and(
          sql`${marcaciones.fechaHora} >= ${`${desde} 00:00:00`}::timestamp`,
          sql`${marcaciones.fechaHora} < ${`${siguienteDia(hasta)} 00:00:00`}::timestamp`,
          personaId ? eq(marcaciones.personaId, personaId) : undefined,
        ),
      )
      .orderBy(marcaciones.fechaHora);
    return filas.map((f) => this.mapear(f));
  }

  async panelDelDia(
    fecha: string,
    anioAcademicoId: string | null,
  ): Promise<{ estudiantes: GrupoPanelDto; personal: GrupoPanelDto }> {
    const delDia = await this.db
      .select(this.seleccion())
      .from(marcaciones)
      .innerJoin(personas, eq(personas.id, marcaciones.personaId))
      .where(
        and(
          sql`${marcaciones.fechaHora} >= ${`${fecha} 00:00:00`}::timestamp`,
          sql`${marcaciones.fechaHora} < ${`${siguienteDia(fecha)} 00:00:00`}::timestamp`,
        ),
      )
      .orderBy(desc(marcaciones.fechaHora));
    const lista = delDia.map((f) => this.mapear(f));

    const sinEntradaHoy = sql`NOT EXISTS (
      SELECT 1 FROM ${marcaciones} mar
      WHERE mar.persona_id = ${personas.id} AND mar.tipo = 'entrada'
        AND mar.fecha_hora >= ${`${fecha} 00:00:00`}::timestamp
        AND mar.fecha_hora < ${`${siguienteDia(fecha)} 00:00:00`}::timestamp)`;

    const estudiantesFaltan: PersonaPendienteDto[] = anioAcademicoId
      ? await this.db
          .select({
            personaId: personas.id,
            nombreCompleto: nombreCompletoSql,
            detalle: sql<string>`${grados.numero} || '.° ' || ${secciones.nombre}`,
          })
          .from(matriculas)
          .innerJoin(estudiantes, eq(estudiantes.id, matriculas.estudianteId))
          .innerJoin(personas, eq(personas.id, estudiantes.personaId))
          .innerJoin(secciones, eq(secciones.id, matriculas.seccionId))
          .innerJoin(grados, eq(grados.id, secciones.gradoId))
          .where(
            and(
              eq(matriculas.anioAcademicoId, anioAcademicoId),
              eq(matriculas.estado, "matriculado"),
              sinEntradaHoy,
            ),
          )
          .orderBy(personas.apellidoPaterno, personas.apellidoMaterno, personas.nombres)
      : [];

    const docentesFaltan = await this.db
      .select({
        personaId: personas.id,
        nombreCompleto: nombreCompletoSql,
        detalle: sql<string>`'Docente'`,
      })
      .from(docentes)
      .innerJoin(personas, eq(personas.id, docentes.personaId))
      .where(
        and(eq(docentes.estado, "activo"), sql`${docentes.eliminadoEn} IS NULL`, sinEntradaHoy),
      );

    const administrativosFaltan = await this.db
      .select({
        personaId: personas.id,
        nombreCompleto: nombreCompletoSql,
        detalle: cargos.nombre,
      })
      .from(personaCargos)
      .innerJoin(personas, eq(personas.id, personaCargos.personaId))
      .innerJoin(cargos, eq(cargos.id, personaCargos.cargoId))
      .where(
        and(
          eq(personaCargos.vigente, true),
          sql`NOT EXISTS (SELECT 1 FROM ${docentes} d WHERE d.persona_id = ${personas.id})`,
          sql`NOT ${esEstudiante}`,
          // El cargo "Estudiante" o "Apoderado(a)" de un exalumno no lo pone en la lista del personal.
          sql`(${notInArray(cargos.nombre, [...CARGOS_ESTUDIANTE_APODERADO])} OR NOT EXISTS (SELECT 1 FROM ${estudiantes} e WHERE e.persona_id = ${personas.id}))`,
          sinEntradaHoy,
        ),
      );

    const grupo = (
      filtro: (m: MarcacionResponseDto) => boolean,
      faltan: PersonaPendienteDto[],
    ): GrupoPanelDto => {
      const marcaron = lista.filter(filtro);
      return {
        marcaron,
        faltan,
        totalTardanzas: marcaron.filter((m) => m.resultado === "tardanza").length,
      };
    };

    return {
      estudiantes: grupo((m) => m.tipoPersona === "estudiantes", estudiantesFaltan),
      personal: grupo(
        (m) => m.tipoPersona !== "estudiantes",
        [...docentesFaltan, ...administrativosFaltan],
      ),
    };
  }

  async reporte(
    query: ReporteMarcacionesQueryDto,
    limite: number,
  ): Promise<ReporteMarcacionesResponseDto> {
    const condiciones: SQL[] = [
      sql`${marcaciones.fechaHora} >= ${`${query.desde} 00:00:00`}::timestamp`,
      sql`${marcaciones.fechaHora} < ${`${siguienteDia(query.hasta)} 00:00:00`}::timestamp`,
    ];
    if (query.personaId) condiciones.push(eq(marcaciones.personaId, query.personaId));
    if (query.tipoPersona) condiciones.push(sql`${tipoPersonaSql} = ${query.tipoPersona}`);
    if (query.seccionId) {
      condiciones.push(sql`EXISTS (
        SELECT 1 FROM ${matriculas} m JOIN ${estudiantes} e ON e.id = m.estudiante_id
        WHERE e.persona_id = ${marcaciones.personaId} AND m.seccion_id = ${query.seccionId})`);
    }
    const cursor = decodeCursor<CursorReporte>(query.cursor);
    if (cursor) {
      condiciones.push(
        sql`(${marcaciones.fechaHora}, ${marcaciones.id}) < (${cursor.fechaHora}::timestamp, ${cursor.id}::uuid)`,
      );
    }

    const filas = await this.db
      .select(this.seleccion())
      .from(marcaciones)
      .innerJoin(personas, eq(personas.id, marcaciones.personaId))
      .where(and(...condiciones))
      .orderBy(desc(marcaciones.fechaHora), desc(marcaciones.id))
      .limit(limite + 1);

    const hayMas = filas.length > limite;
    const pagina = filas.slice(0, limite).map((f) => this.mapear(f));
    const ultima = pagina[pagina.length - 1];
    return {
      data: pagina,
      nextCursor:
        hayMas && ultima ? encodeCursor({ fechaHora: ultima.fechaHora, id: ultima.id }) : null,
      hasMore: hayMas,
      limit: limite,
    };
  }

  async findApoderadosDePersonaEstudiante(personaId: string): Promise<
    Array<{
      usuarioId: string;
      apoderadoNombre: string;
    }>
  > {
    const rows = await this.db
      .select({
        usuarioId: usuarios.id,
        nombres: personas.nombres,
        apellidoPaterno: personas.apellidoPaterno,
      })
      .from(estudiantes)
      .innerJoin(estudianteApoderados, eq(estudianteApoderados.estudianteId, estudiantes.id))
      .innerJoin(apoderados, eq(apoderados.id, estudianteApoderados.apoderadoId))
      .innerJoin(personas, eq(personas.id, apoderados.personaId))
      .innerJoin(usuarios, eq(usuarios.personaId, apoderados.personaId))
      .where(and(eq(estudiantes.personaId, personaId), eq(usuarios.estado, "activo")));

    return rows.map((r) => ({
      usuarioId: r.usuarioId,
      apoderadoNombre: `${r.nombres} ${r.apellidoPaterno}`.trim(),
    }));
  }
}
