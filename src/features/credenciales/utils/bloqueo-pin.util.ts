import { HttpException } from "@nestjs/common";
import { sql } from "drizzle-orm";
import { credenciales } from "../../../core/database/schema";

/** Respuesta «bloqueado» (HTTP 423): los kioskos la reconocen y la dicen en voz alta. */
export const ESTADO_PIN_BLOQUEADO = 423;

export const VARIABLES_BLOQUEO_PIN = {
  INTENTOS: "marcacion.intentos_pin_max",
  MINUTOS: "marcacion.minutos_bloqueo_pin",
} as const;

export const BLOQUEO_PIN_POR_DEFECTO = { intentos: 5, minutos: 5 } as const;

/** Segundos que faltan para que la clave vuelva a servir; 0 si no está bloqueada. */
export const segundosDeBloqueoSql = sql<number>`GREATEST(0, CEIL(EXTRACT(EPOCH FROM (${credenciales.bloqueadaHasta} - now()))))::int`;

export function tiempoRestante(segundos: number): string {
  const minutos = Math.floor(segundos / 60);
  const resto = segundos % 60;
  const partes = [
    ...(minutos > 0 ? [`${minutos} ${minutos === 1 ? "minuto" : "minutos"}`] : []),
    ...(resto > 0 || minutos === 0 ? [`${resto} ${resto === 1 ? "segundo" : "segundos"}`] : []),
  ];
  return partes.join(" y ");
}

export function errorPinBloqueado(segundos: number): HttpException {
  return new HttpException(
    `Clave bloqueada por varios intentos fallidos. Vuelva a intentar en ${tiempoRestante(segundos)}, o pida a Soporte TI que la restablezca.`,
    ESTADO_PIN_BLOQUEADO,
  );
}
