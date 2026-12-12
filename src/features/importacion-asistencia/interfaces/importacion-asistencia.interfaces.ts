import type { EmpleadoLeido } from "../utils";
import type { DiaAnalizado, TotalesTardanza } from "../utils";
import type { EstadoImportacion } from "../constants/importacion-asistencia.constants";

/** Contenido de `importaciones_asistencia.datos`. */
export interface DatosImportacion {
  empleados: EmpleadoLeido[];
  advertencias: string[];
  /** Código del reloj → persona elegida en la vista previa; `null` = ignorar a ese empleado. */
  vinculos: Record<string, string | null>;
  /** Código del reloj → persona reconocida al leer el archivo (se calcula una vez, no en cada consulta). */
  reconocidos?: Record<string, string | null>;
  /** Código del reloj → fecha → marcas corregidas a mano en la vista previa. */
  correcciones: Record<string, Record<string, string[]>>;
}

export interface FilaImportacion {
  id: string;
  codigo: string;
  periodoDesde: string;
  periodoHasta: string;
  estado: EstadoImportacion;
  nombreArchivo: string;
  archivoUrl: string | null;
  hoja: string;
  datos: DatosImportacion;
  creadaPorId: string;
  creadaEn: string;
  confirmadaEn: string | null;
  cerradaEn: string | null;
}

export interface TurnoPersonal {
  id: string;
  aplicaA: string;
  horaEntrada: string;
  horaSalida: string;
  diasLaborables: string;
}

export interface MarcacionNueva {
  personaId: string;
  turnoId: string | null;
  tipo: "entrada" | "salida";
  fechaHora: string;
  resultado: "puntual" | "tardanza" | "salida_anticipada";
  minutosTardanza: number;
  fecha: string;
}

export interface PersonaDeImportacion {
  id: string;
  nombre: string;
  tipo: "docentes" | "administrativos";
}

export interface DiaDeEmpleado extends DiaAnalizado {
  noLaborable: boolean;
}

export interface EmpleadoDeImportacion {
  codigo: string;
  nombreReloj: string;
  persona: PersonaDeImportacion | null;
  /** Empleado ignorado a propósito, o persona que no es personal (estudiante). */
  ignorado: boolean;
  motivoIgnorado: string | null;
  dias: DiaDeEmpleado[];
  totales: TotalesTardanza;
}

export interface DetalleImportacion {
  id: string;
  codigo: string;
  estado: EstadoImportacion;
  mes: string;
  periodoDesde: string;
  periodoHasta: string;
  nombreArchivo: string;
  hoja: string;
  tardanzasParaDescuento: number;
  confirmadaAnterior: { id: string; codigo: string; estado: EstadoImportacion } | null;
  empleados: EmpleadoDeImportacion[];
  fechas: { fecha: string; diaSemana: number; noLaborable: boolean }[];
  resumen: {
    empleados: number;
    vinculados: number;
    sinVincular: number;
    ignorados: number;
    conTardanza: number;
  };
  advertencias: string[];
}
