/** Clave del contexto del pedido con quien actúa en realidad durante una vista simulada (RF-001 V4). */
export const CLAVE_ACTOR_REAL = "actorReal";

export interface ActorReal {
  userId: string;
  username: string;
  role: string;
}
