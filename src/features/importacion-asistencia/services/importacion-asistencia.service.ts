import * as fs from "node:fs";
import * as path from "node:path";
import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { AuditService } from "../../../common/services/audit.service";
import type { AuthenticatedUser } from "../../auth/interfaces/jwt-payload.interface";
import { BiometricoService } from "../../biometrico/biometrico.service";
import { CalendarioService } from "../../calendario/calendario.service";
import { MarcacionesBiometricasRepository } from "../../marcaciones/repositories/marcaciones-biometricas.repository";
import { MarcacionesRepository } from "../../marcaciones/repositories/marcaciones.repository";
import { diaIsoDeFecha, esDiaLaborable, minutosDelDia } from "../../marcaciones/utils";
import { VariablesSistemaService } from "../../variables-sistema/variables-sistema.service";
import {
  CARPETA_IMPORTACIONES_ASISTENCIA,
  IMPORTACION_ARCHIVO_MAX_BYTES,
  MENSAJES_IMPORTACION,
  MENSAJES_IMPORTACION_FLUJO,
  VALORES_POR_DEFECTO_IMPORTACION,
  VARIABLES_IMPORTACION,
} from "../constants/importacion-asistencia.constants";
import type {
  ConfirmarImportacionDto,
  CorregirMarcasDto,
  VincularEmpleadoDto,
} from "../dto/importacion-asistencia.dto";
import type {
  DatosImportacion,
  DetalleImportacion,
  EmpleadoDeImportacion,
  FilaImportacion,
  MarcacionNueva,
  PersonaDeImportacion,
  TurnoPersonal,
} from "../interfaces/importacion-asistencia.interfaces";
import { ImportacionAsistenciaRepository } from "../repositories/importacion-asistencia.repository";
import {
  analizarDia,
  ErrorLecturaExcel,
  leerAsistenciaExcel,
  totalizarTardanzas,
  type LecturaAsistencia,
  type ReferenciaDia,
} from "../utils";

/** Firmas de los dos formatos del Excel: `.xls` (OLE2) y `.xlsx` (ZIP). */
const FIRMA_XLS = [0xd0, 0xcf, 0x11, 0xe0];
const FIRMA_XLSX = [0x50, 0x4b, 0x03, 0x04];

function fechasDelPeriodo(desde: string, hasta: string): string[] {
  const fechas: string[] = [];
  const fin = Date.parse(`${hasta}T00:00:00Z`);
  for (let t = Date.parse(`${desde}T00:00:00Z`); t <= fin; t += 86_400_000) {
    fechas.push(new Date(t).toISOString().slice(0, 10));
  }
  return fechas;
}

function ultimoDiaDelMes(mes: string): string {
  const [anio, numero] = mes.split("-").map(Number);
  return new Date(Date.UTC(anio, numero, 0)).toISOString().slice(0, 10);
}

/**
 * RF-022 V10: la asistencia del personal entra por el Excel mensual del reloj (lo sube Soporte TI).
 * La tardanza se cuenta desde el inicio de la primera sesión del día del docente; el descuento del
 * mes sale de esas tardanzas (cada 3, un día; las que sobran, por minutos).
 */
@Injectable()
export class ImportacionAsistenciaService {
  constructor(
    private readonly repository: ImportacionAsistenciaRepository,
    private readonly marcacionesRepository: MarcacionesRepository,
    private readonly crudas: MarcacionesBiometricasRepository,
    private readonly calendario: CalendarioService,
    private readonly variables: VariablesSistemaService,
    private readonly biometrico: BiometricoService,
    private readonly auditService: AuditService,
  ) {}

  async listar() {
    const filas = await this.repository.recientes();
    return filas.map((f) => ({
      id: f.id,
      codigo: f.codigo,
      mes: f.periodoDesde.slice(0, 7),
      estado: f.estado,
      nombreArchivo: f.nombreArchivo,
      creadaEn: f.creadaEn,
      confirmadaEn: f.confirmadaEn,
      cerradaEn: f.cerradaEn,
    }));
  }

  async cierreDisponible(usuario: AuthenticatedUser): Promise<{ habilitada: boolean }> {
    const roles = await this.rolesQueCierran();
    return { habilitada: !usuario.impersonatedBy && roles.includes(usuario.role) };
  }

  async crear(
    archivo: Express.Multer.File | undefined,
    mes: string,
    usuario: AuthenticatedUser,
    ip?: string,
  ): Promise<DetalleImportacion> {
    if (!archivo?.buffer) throw new BadRequestException(MENSAJES_IMPORTACION_FLUJO.SIN_ARCHIVO);
    const extension = path.extname(archivo.originalname).toLowerCase();
    const firma = extension === ".xls" ? FIRMA_XLS : extension === ".xlsx" ? FIRMA_XLSX : null;
    if (
      !firma ||
      !firma.every((byte, i) => archivo.buffer[i] === byte) ||
      archivo.size >= IMPORTACION_ARCHIVO_MAX_BYTES
    ) {
      throw new BadRequestException(MENSAJES_IMPORTACION_FLUJO.ARCHIVO_INVALIDO);
    }
    const periodoDesde = `${mes}-01`;
    const delMes = await this.repository.delMes(periodoDesde);
    if (delMes.some((f) => f.estado === "cerrada")) {
      throw new ConflictException(MENSAJES_IMPORTACION_FLUJO.MES_CERRADO);
    }

    const nombreHoja = await this.variables.getValor(
      VARIABLES_IMPORTACION.NOMBRE_HOJA,
      VALORES_POR_DEFECTO_IMPORTACION.NOMBRE_HOJA,
    );
    let lectura: LecturaAsistencia;
    try {
      lectura = leerAsistenciaExcel(archivo.buffer, nombreHoja);
    } catch (error) {
      if (error instanceof ErrorLecturaExcel) throw new BadRequestException(error.message);
      throw error;
    }
    if (lectura.periodoDesde.slice(0, 7) !== mes) {
      throw new BadRequestException(
        MENSAJES_IMPORTACION.PERIODO_DISTINTO(
          mes,
          `${lectura.periodoDesde} a ${lectura.periodoHasta}`,
        ),
      );
    }

    const secuencia = String((await this.repository.contarDelMes(periodoDesde)) + 1).padStart(
      3,
      "0",
    );
    const codigo = `ASIST-${mes}-${secuencia}`;
    const archivoUrl = await this.guardarArchivo(archivo, codigo, extension);
    const fila = await this.repository.crear({
      codigo,
      periodoDesde,
      periodoHasta: ultimoDiaDelMes(mes),
      nombreArchivo: archivo.originalname.slice(0, 255),
      archivoUrl,
      hoja: lectura.hoja,
      datos: {
        empleados: lectura.empleados,
        advertencias: lectura.advertencias,
        vinculos: {},
        correcciones: {},
        reconocidos: await this.reconocerCodigos({
          empleados: lectura.empleados,
          advertencias: [],
          vinculos: {},
          correcciones: {},
        }),
      },
      creadaPorId: usuario.id,
    });
    await this.auditService.log({
      usuarioId: usuario.id,
      accion: "crear",
      tabla: "importaciones_asistencia",
      registroId: fila.id,
      valorNuevo: { codigo, mes, empleados: lectura.empleados.length, archivo: fila.nombreArchivo },
      direccionIp: ip,
    });
    return this.construirDetalle(fila);
  }

  async detalle(id: string): Promise<DetalleImportacion> {
    const fila = await this.requerir(id);
    if (fila.estado === "borrador") await this.reconocerLosNuevos(fila);
    return this.construirDetalle(fila);
  }

  /**
   * Un código que se asignó a una persona (en «Accesos y credenciales») después de subir el archivo se
   * reconoce al volver a abrir el borrador, sin tener que importar de nuevo.
   */
  private async reconocerLosNuevos(fila: FilaImportacion): Promise<void> {
    const reconocidos = fila.datos.reconocidos;
    if (!reconocidos) return;
    const pendientes = fila.datos.empleados
      .map((e) => e.codigo)
      .filter((codigo) => !reconocidos[codigo] && !(codigo in fila.datos.vinculos));
    if (pendientes.length === 0) return;
    const nuevos = await Promise.all(
      pendientes.map(async (codigo): Promise<[string, string | null]> => [
        codigo,
        await this.crudas.buscarPersonaId(codigo),
      ]),
    );
    const hallados = nuevos.filter(([, personaId]) => personaId);
    if (hallados.length === 0) return;
    fila.datos.reconocidos = { ...reconocidos, ...Object.fromEntries(hallados) };
    await this.repository.guardarDatos(fila.id, fila.datos);
  }

  async vincular(
    id: string,
    dto: VincularEmpleadoDto,
    usuario: AuthenticatedUser,
    ip?: string,
  ): Promise<DetalleImportacion> {
    const fila = await this.requerirBorrador(id);
    const codigo = dto.codigo.trim();
    if (!fila.datos.empleados.some((e) => e.codigo === codigo)) {
      throw new NotFoundException(MENSAJES_IMPORTACION_FLUJO.EMPLEADO_NO_EXISTE);
    }
    if (dto.personaId === undefined) {
      delete fila.datos.vinculos[codigo];
    } else if (dto.personaId === null) {
      fila.datos.vinculos[codigo] = null;
    } else {
      const persona = await this.marcacionesRepository.findPersonaParaMarcar(dto.personaId);
      if (!persona) throw new NotFoundException(MENSAJES_IMPORTACION_FLUJO.PERSONA_NO_ENCONTRADA);
      if (dto.guardarEnPersona) {
        await this.biometrico.asignarCodigo(dto.personaId, { codigo }, usuario.id, ip);
      }
      fila.datos.vinculos[codigo] = dto.personaId;
    }
    await this.repository.guardarDatos(id, fila.datos);
    return this.construirDetalle(fila);
  }

  /** Ignora de una vez todos los códigos que siguen sin persona (los que no se reconocieron ni se vincularon). */
  async ignorarSinVincular(
    id: string,
    usuario: AuthenticatedUser,
    ip?: string,
  ): Promise<DetalleImportacion> {
    const fila = await this.requerirBorrador(id);
    const { detalle } = await this.analizar(fila);
    const codigos = detalle.empleados.filter((e) => !e.persona && !e.ignorado).map((e) => e.codigo);
    for (const codigo of codigos) fila.datos.vinculos[codigo] = null;
    await this.repository.guardarDatos(id, fila.datos);
    await this.auditService.log({
      usuarioId: usuario.id,
      accion: "actualizar",
      tabla: "importaciones_asistencia",
      registroId: id,
      valorNuevo: { ignorados: codigos },
      direccionIp: ip,
    });
    return this.construirDetalle(fila);
  }

  async corregirMarcas(
    id: string,
    dto: CorregirMarcasDto,
    usuario: AuthenticatedUser,
    ip?: string,
  ) {
    const fila = await this.requerirBorrador(id);
    const codigo = dto.codigo.trim();
    const empleado = fila.datos.empleados.find((e) => e.codigo === codigo);
    if (!empleado) throw new NotFoundException(MENSAJES_IMPORTACION_FLUJO.EMPLEADO_NO_EXISTE);
    if (dto.fecha < fila.periodoDesde || dto.fecha > fila.periodoHasta) {
      throw new BadRequestException(MENSAJES_IMPORTACION_FLUJO.FECHA_FUERA_DEL_PERIODO);
    }
    const anterior =
      fila.datos.correcciones[codigo]?.[dto.fecha] ?? empleado.marcas[dto.fecha] ?? [];
    fila.datos.correcciones[codigo] = {
      ...fila.datos.correcciones[codigo],
      [dto.fecha]: dto.marcas,
    };
    await this.repository.guardarDatos(id, fila.datos);
    await this.auditService.log({
      usuarioId: usuario.id,
      accion: "actualizar",
      tabla: "importaciones_asistencia",
      registroId: id,
      valorAnterior: { codigo, fecha: dto.fecha, marcas: anterior },
      valorNuevo: { codigo, fecha: dto.fecha, marcas: dto.marcas },
      direccionIp: ip,
    });
    return this.construirDetalle(fila);
  }

  async descartar(id: string, usuario: AuthenticatedUser, ip?: string): Promise<void> {
    const fila = await this.requerirBorrador(id);
    await this.repository.descartar(fila.id);
    await this.auditService.log({
      usuarioId: usuario.id,
      accion: "eliminar",
      tabla: "importaciones_asistencia",
      registroId: id,
      valorAnterior: { codigo: fila.codigo, estado: fila.estado },
      direccionIp: ip,
    });
  }

  async confirmar(
    id: string,
    dto: ConfirmarImportacionDto,
    usuario: AuthenticatedUser,
    ip?: string,
  ): Promise<{ mensaje: string; marcaciones: number }> {
    const fila = await this.requerirBorrador(id);
    const delMes = await this.repository.delMes(fila.periodoDesde);
    if (delMes.some((f) => f.estado === "cerrada")) {
      throw new ConflictException(MENSAJES_IMPORTACION_FLUJO.MES_CERRADO);
    }
    const anterior = delMes.find((f) => f.estado === "confirmada" && f.id !== id) ?? null;
    if (anterior && !dto.reemplazar) {
      throw new ConflictException(MENSAJES_IMPORTACION_FLUJO.YA_CONFIRMADA(anterior.codigo));
    }

    const { detalle, turnoDe } = await this.analizar(fila);
    const sinVincular = detalle.empleados.filter(
      (e) => !e.persona && !e.ignorado && e.dias.some((d) => d.marcas.length > 0),
    );
    if (sinVincular.length > 0) {
      throw new BadRequestException(MENSAJES_IMPORTACION_FLUJO.SIN_VINCULAR(sinVincular.length));
    }

    const nuevas: MarcacionNueva[] = [];
    for (const empleado of detalle.empleados) {
      if (!empleado.persona || empleado.ignorado) continue;
      const turnoId = turnoDe(empleado.persona.tipo)?.id ?? null;
      for (const dia of empleado.dias) {
        if (dia.entrada) {
          nuevas.push({
            personaId: empleado.persona.id,
            turnoId,
            tipo: "entrada",
            fecha: dia.fecha,
            fechaHora: `${dia.fecha} ${dia.entrada}:00`,
            resultado: dia.estado === "tardanza" ? "tardanza" : "puntual",
            minutosTardanza: dia.minutosTardanza,
          });
        }
        if (dia.salida) {
          const anticipada =
            dia.estado !== "sin_referencia" &&
            dia.salidaEsperada !== null &&
            minutosDelDia(dia.salida) < minutosDelDia(dia.salidaEsperada);
          nuevas.push({
            personaId: empleado.persona.id,
            turnoId,
            tipo: "salida",
            fecha: dia.fecha,
            fechaHora: `${dia.fecha} ${dia.salida}:00`,
            resultado: anticipada ? "salida_anticipada" : "puntual",
            minutosTardanza: 0,
          });
        }
      }
    }

    const registradas = await this.repository.confirmar({
      importacionId: id,
      reemplazadaId: anterior?.id ?? null,
      nuevas,
      usuarioId: usuario.id,
    });
    await this.auditService.log({
      usuarioId: usuario.id,
      accion: "actualizar",
      tabla: "importaciones_asistencia",
      registroId: id,
      valorAnterior: { estado: "borrador" },
      valorNuevo: {
        estado: "confirmada",
        codigo: fila.codigo,
        marcaciones: registradas,
        ...(anterior ? { reemplaza: anterior.codigo } : {}),
      },
      direccionIp: ip,
    });
    return {
      mensaje: MENSAJES_IMPORTACION_FLUJO.CONFIRMADA(fila.codigo, registradas),
      marcaciones: registradas,
    };
  }

  async cerrar(id: string, usuario: AuthenticatedUser, ip?: string): Promise<{ mensaje: string }> {
    if (!(await this.cierreDisponible(usuario)).habilitada) {
      throw new ForbiddenException(MENSAJES_IMPORTACION_FLUJO.NO_PUEDE_CERRAR);
    }
    const fila = await this.requerir(id);
    if (fila.estado !== "confirmada") {
      throw new BadRequestException(MENSAJES_IMPORTACION_FLUJO.SOLO_CONFIRMADA_SE_CIERRA);
    }
    await this.repository.cerrar(id, usuario.id);
    await this.auditService.log({
      usuarioId: usuario.id,
      accion: "actualizar",
      tabla: "importaciones_asistencia",
      registroId: id,
      valorAnterior: { estado: "confirmada" },
      valorNuevo: { estado: "cerrada", codigo: fila.codigo, rol: usuario.role },
      direccionIp: ip,
    });
    return { mensaje: MENSAJES_IMPORTACION_FLUJO.CERRADA(fila.codigo) };
  }

  // ─── Cálculo ──────────────────────────────────────────────────────────────

  private async construirDetalle(fila: FilaImportacion): Promise<DetalleImportacion> {
    return (await this.analizar(fila)).detalle;
  }

  private async analizar(fila: FilaImportacion) {
    const fechas = fechasDelPeriodo(fila.periodoDesde, fila.periodoHasta);
    const [
      turnos,
      sinClases,
      sinTrabajo,
      tolerancia,
      rebote,
      porDescuento,
      anteriores,
      sinImportacion,
    ] = await Promise.all([
      this.repository.turnosDelPersonal(),
      this.calendario.fechasSinClases(fechas),
      this.calendario.fechasSinTrabajoPersonal(fechas),
      this.entero(
        VARIABLES_IMPORTACION.TOLERANCIA_MIN,
        VALORES_POR_DEFECTO_IMPORTACION.TOLERANCIA_MIN,
      ),
      this.entero("biometrico.minutos_antirrebote", 5),
      this.entero(
        VARIABLES_IMPORTACION.TARDANZAS_PARA_DESCUENTO,
        VALORES_POR_DEFECTO_IMPORTACION.TARDANZAS_PARA_DESCUENTO,
      ),
      this.repository.delMes(fila.periodoDesde),
      this.repository.marcacionesSinImportacion(fila.periodoDesde, fila.periodoHasta),
    ]);
    const turnoDe = (tipo: string): TurnoPersonal | undefined =>
      turnos.find((t) => t.aplicaA === tipo);

    if (!fila.datos.reconocidos) {
      fila.datos.reconocidos = await this.reconocerCodigos(fila.datos);
      await this.repository.guardarDatos(fila.id, fila.datos);
    }
    const reconocidos = fila.datos.reconocidos;
    const personaDe = new Map<string, string | null>(
      fila.datos.empleados.map((e) => [
        e.codigo,
        e.codigo in fila.datos.vinculos
          ? fila.datos.vinculos[e.codigo]
          : (reconocidos[e.codigo] ?? null),
      ]),
    );
    const idsPersonas = [
      ...new Set([...personaDe.values()].filter((p): p is string => Boolean(p))),
    ];
    const infoPersona = new Map<string, PersonaDeImportacion | "no_personal">(
      await Promise.all(
        idsPersonas.map(
          async (personaId): Promise<[string, PersonaDeImportacion | "no_personal"]> => {
            const p = await this.marcacionesRepository.findPersonaParaMarcar(personaId);
            return [
              personaId,
              p &&
              p.vigente &&
              (p.tipoPersona === "docentes" || p.tipoPersona === "administrativos")
                ? { id: personaId, nombre: p.nombreCompleto, tipo: p.tipoPersona }
                : "no_personal",
            ];
          },
        ),
      ),
    );
    const docentes = [...infoPersona.values()].filter(
      (p): p is PersonaDeImportacion => p !== "no_personal" && p.tipo === "docentes",
    );
    const clases = await this.repository.clasesDe(
      docentes.map((d) => d.id),
      fechas,
    );

    const empleados: EmpleadoDeImportacion[] = fila.datos.empleados.map((e) => {
      const personaId = personaDe.get(e.codigo) ?? null;
      const info = personaId ? infoPersona.get(personaId) : undefined;
      const persona = info && info !== "no_personal" ? info : null;
      const ignoradoAposta =
        e.codigo in fila.datos.vinculos && fila.datos.vinculos[e.codigo] === null;
      const noEsPersonal = info === "no_personal";
      const dias = fechas.map((fecha) => {
        const marcas = fila.datos.correcciones[e.codigo]?.[fecha] ?? e.marcas[fecha] ?? [];
        const referencia = this.referenciaDe(
          persona,
          fecha,
          turnoDe,
          clases,
          sinClases,
          sinTrabajo,
        );
        const noLaborable =
          diaIsoDeFecha(fecha) > 5 ||
          (persona?.tipo === "docentes" ? sinClases.has(fecha) : sinTrabajo.has(fecha));
        return { ...analizarDia(fecha, marcas, referencia, tolerancia, rebote), noLaborable };
      });
      return {
        codigo: e.codigo,
        nombreReloj: e.nombre,
        persona,
        ignorado: ignoradoAposta || noEsPersonal,
        motivoIgnorado: ignoradoAposta
          ? "Ignorado en la importación"
          : noEsPersonal
            ? "No es personal vigente (docente o administrativo)"
            : null,
        dias,
        totales: totalizarTardanzas(dias, porDescuento),
      };
    });

    const anterior = anteriores.find((f) => f.estado === "confirmada" && f.id !== fila.id) ?? null;
    const advertencias = [...fila.datos.advertencias];
    if (sinImportacion > 0) {
      advertencias.push(
        `El mes ya tiene ${sinImportacion} marcaciones del reloj que no vienen de una importación; no se tocan y pueden duplicar días.`,
      );
    }
    const detalle: DetalleImportacion = {
      id: fila.id,
      codigo: fila.codigo,
      estado: fila.estado,
      mes: fila.periodoDesde.slice(0, 7),
      periodoDesde: fila.periodoDesde,
      periodoHasta: fila.periodoHasta,
      nombreArchivo: fila.nombreArchivo,
      hoja: fila.hoja,
      tardanzasParaDescuento: porDescuento,
      confirmadaAnterior: anterior
        ? { id: anterior.id, codigo: anterior.codigo, estado: anterior.estado }
        : null,
      empleados,
      fechas: fechas.map((fecha) => ({
        fecha,
        diaSemana: diaIsoDeFecha(fecha),
        noLaborable: diaIsoDeFecha(fecha) > 5 || sinClases.has(fecha) || sinTrabajo.has(fecha),
      })),
      resumen: {
        empleados: empleados.length,
        vinculados: empleados.filter((e) => e.persona && !e.ignorado).length,
        sinVincular: empleados.filter((e) => !e.persona && !e.ignorado).length,
        ignorados: empleados.filter((e) => e.ignorado).length,
        conTardanza: empleados.filter((e) => e.totales.tardanzas > 0).length,
      },
      advertencias,
    };
    return { detalle, turnoDe };
  }

  /** Reconoce cada código del archivo (código biométrico, credencial, docente o documento), en paralelo. */
  private async reconocerCodigos(datos: DatosImportacion): Promise<Record<string, string | null>> {
    const pares = await Promise.all(
      datos.empleados.map(async (e): Promise<[string, string | null]> => [
        e.codigo,
        await this.crudas.buscarPersonaId(e.codigo),
      ]),
    );
    return Object.fromEntries(pares);
  }

  private referenciaDe(
    persona: PersonaDeImportacion | null,
    fecha: string,
    turnoDe: (tipo: string) => TurnoPersonal | undefined,
    clases: Map<string, { horaInicio: string; horaFin: string }[]>,
    sinClases: Set<string>,
    sinTrabajo: Set<string>,
  ): ReferenciaDia {
    const sinReferencia: ReferenciaDia = {
      entradaEsperada: null,
      salidaEsperada: null,
      calculaTardanza: false,
    };
    if (!persona) return sinReferencia;
    if (persona.tipo === "docentes") {
      // Día sin clases (feriado, vacaciones, suspensión): no hay primera sesión con qué medir.
      if (sinClases.has(fecha) || sinTrabajo.has(fecha)) return sinReferencia;
      const delDia = clases.get(`${persona.id}|${fecha}`) ?? [];
      if (delDia.length > 0) {
        return {
          entradaEsperada: delDia
            .map((c) => c.horaInicio)
            .sort((a, b) => minutosDelDia(a) - minutosDelDia(b))[0],
          salidaEsperada: delDia
            .map((c) => c.horaFin)
            .sort((a, b) => minutosDelDia(b) - minutosDelDia(a))[0],
          calculaTardanza: true,
        };
      }
      const turno = turnoDe("docentes");
      return {
        ...sinReferencia,
        entradaEsperada: turno?.horaEntrada ?? null,
        salidaEsperada: turno?.horaSalida ?? null,
      };
    }
    const turno = turnoDe("administrativos");
    if (!turno) return sinReferencia;
    return {
      entradaEsperada: turno.horaEntrada,
      salidaEsperada: turno.horaSalida,
      calculaTardanza:
        esDiaLaborable(fecha, turno.diasLaborables) &&
        !sinTrabajo.has(fecha) &&
        !sinClases.has(fecha),
    };
  }

  // ─── Apoyo ────────────────────────────────────────────────────────────────

  private async requerir(id: string): Promise<FilaImportacion> {
    const fila = await this.repository.buscar(id);
    if (!fila) throw new NotFoundException(MENSAJES_IMPORTACION_FLUJO.NO_EXISTE);
    return fila;
  }

  private async requerirBorrador(id: string): Promise<FilaImportacion> {
    const fila = await this.requerir(id);
    if (fila.estado !== "borrador")
      throw new ConflictException(MENSAJES_IMPORTACION_FLUJO.SOLO_BORRADOR);
    return fila;
  }

  private async entero(codigo: string, porDefecto: number): Promise<number> {
    const valor = Number.parseInt(await this.variables.getValor(codigo, String(porDefecto)), 10);
    return Number.isNaN(valor) || valor < 0 ? porDefecto : valor;
  }

  private async rolesQueCierran(): Promise<string[]> {
    return (await this.variables.getValor(VARIABLES_IMPORTACION.ROLES_CERRAR_MES, ""))
      .split(",")
      .map((rol) => rol.trim())
      .filter(Boolean);
  }

  private async guardarArchivo(archivo: Express.Multer.File, codigo: string, extension: string) {
    const ruta = path.join(
      process.cwd(),
      "uploads",
      CARPETA_IMPORTACIONES_ASISTENCIA,
      `${codigo}${extension}`,
    );
    try {
      await fs.promises.mkdir(path.dirname(ruta), { recursive: true });
      await fs.promises.writeFile(ruta, archivo.buffer);
    } catch {
      return null;
    }
    return `/uploads/${CARPETA_IMPORTACIONES_ASISTENCIA}/${codigo}${extension}`;
  }
}

export type { DatosImportacion };
