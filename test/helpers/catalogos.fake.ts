import { CatalogosService } from "@/features/catalogos/catalogos.service";
import type { DefinicionTabla } from "@/features/catalogos/constants";
import type { CatalogosRepository, ValorTabla } from "@/features/catalogos/repositories";

/** Valores iniciales de las tablas del sistema (migración 0051): código, nombre, suspende. */
const VALORES: Record<string, [string, string, boolean | null][]> = {
  motivo_justificacion: [
    ["descanso_medico", "Descanso médico", null],
    ["permiso_personal", "Permiso personal", null],
    ["comision_de_servicio", "Comisión de servicio", null],
    ["licencia", "Licencia", null],
    ["caso_fortuito_o_fuerza_mayor", "Caso fortuito o fuerza mayor", null],
    ["otro", "Otro", null],
  ],
  motivo_ausencia: [
    ["fuera_del_aula", "Fuera del aula", null],
    ["desayunando", "Desayunando", null],
    ["servicios_higienicos", "Servicios higiénicos", null],
    ["uso_celular", "Uso de celular", null],
    ["otro", "Otro", null],
  ],
  tipo_evento: [
    ["feriado", "Feriado", true],
    ["suspension", "Suspensión", true],
    ["jornada_pedagogica", "Jornada pedagógica", true],
    ["reunion", "Reunión", false],
    ["actividad", "Actividad", false],
    ["examen", "Examen", false],
  ],
  tipo_observacion: [
    ["academica", "Académica", null],
    ["conductual", "Conductual", null],
    ["socioemocional", "Socioemocional", null],
    ["salud", "Salud", null],
    ["familiar", "Familiar", null],
  ],
  gravedad_falta: [
    ["leve", "Leve", null],
    ["grave", "Grave", null],
    ["muy_grave", "Muy grave", null],
  ],
  parentesco: [
    ["madre", "Madre", null],
    ["padre", "Padre", null],
    ["tutor_legal", "Tutor(a) legal", null],
    ["abuela", "Abuela", null],
    ["abuelo", "Abuelo", null],
    ["tia", "Tía", null],
    ["tio", "Tío", null],
    ["hermana", "Hermana mayor", null],
    ["hermano", "Hermano mayor", null],
    ["otro", "Otro parentesco / familiar", null],
  ],
  grado_instruccion: [
    ["sin_estudios", "Sin estudios", null],
    ["primaria", "Primaria completa/incompleta", null],
    ["secundaria", "Secundaria completa/incompleta", null],
    ["tecnica", "Educación técnica", null],
    ["universitaria", "Educación universitaria", null],
    ["posgrado", "Posgrado (maestría / doctorado)", null],
  ],
  condicion_docente: [
    ["nombrado", "Nombrado", null],
    ["contratado", "Contratado", null],
    ["destacado", "Destacado", null],
    ["encargado", "Encargado", null],
    ["practicante", "Practicante", null],
  ],
  instrumento_evaluacion: [
    ["rubrica", "Rúbrica", null],
    ["lista_de_cotejo", "Lista de cotejo", null],
  ],
};

export const valoresDe = (clave: string): ValorTabla[] =>
  (VALORES[clave] ?? []).map(([codigo, nombre, suspendeClases], i) => ({
    id: `${clave}-${codigo}`,
    codigo,
    nombre,
    orden: i + 1,
    vigenteDesde: null,
    vigenteHasta: null,
    activo: true,
    suspendeClases,
  }));

/** El servicio real sobre los valores iniciales, sin base de datos. */
export const catalogosFake = (): CatalogosService =>
  new CatalogosService({
    listar: (tabla: DefinicionTabla) => Promise.resolve(valoresDe(tabla.clave)),
  } as unknown as CatalogosRepository);
