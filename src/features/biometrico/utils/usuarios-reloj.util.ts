import {
  MAX_USUARIOS_RELOJ,
  type EstadoUsuarioReloj,
  type SincronizarUsuariosRelojDto,
} from "../dto";
import type { UsuarioRelojEntrada, UsuarioRelojFila } from "../interfaces";
import { puntajeCoincidenciaNombre, UMBRAL_NO_COINCIDE } from "./nombre-coincidencia.util";

const LARGO_CODIGO = 50;
const LARGO_NOMBRE = 100;

/**
 * Deja los usuarios listos para guardar: recorta longitudes, descarta los códigos vacíos y, si un código viene
 * repetido, conserva el último (el que el reloj entregó al final).
 */
export function normalizarUsuariosReloj(
  usuarios: SincronizarUsuariosRelojDto["usuarios"],
): UsuarioRelojEntrada[] {
  const porCodigo = new Map<string, UsuarioRelojEntrada>();
  for (const u of usuarios.slice(0, MAX_USUARIOS_RELOJ)) {
    const codigo = u.codigo.trim().slice(0, LARGO_CODIGO);
    if (codigo === "") continue;
    porCodigo.delete(codigo); // el último pasa al final: así «conserva el último» también en el orden
    porCodigo.set(codigo, {
      codigo,
      nombre: (u.nombre ?? "").trim().slice(0, LARGO_NOMBRE),
      privilegio: u.privilegio ?? 0,
      habilitado: u.habilitado ?? true,
    });
  }
  return [...porCodigo.values()];
}

/** Un solo estado por usuario, en este orden: fuera del reloj, deshabilitado, sin persona, no coincide. */
export function estadoDeUsuarioReloj(
  fila: Pick<UsuarioRelojFila, "enReloj" | "habilitado" | "persona">,
  puntaje: number | null,
): EstadoUsuarioReloj {
  if (!fila.enReloj) return "fuera_del_reloj";
  if (!fila.habilitado) return "deshabilitado";
  if (!fila.persona) return "sin_persona";
  if (puntaje !== null && puntaje < UMBRAL_NO_COINCIDE) return "no_coincide";
  return "coincide";
}

export function puntajeDeUsuarioReloj(fila: Pick<UsuarioRelojFila, "nombre" | "persona">) {
  return fila.persona ? puntajeCoincidenciaNombre(fila.nombre, fila.persona.nombreCompleto) : null;
}
