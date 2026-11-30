import { ForbiddenException } from "@nestjs/common";
import type { AuthenticatedUser } from "../../auth/interfaces/jwt-payload.interface";
import { tienePermiso } from "../../../common/permisos/permisos.registro";
import { CREDENCIAL_MESSAGES } from "../constants";

/**
 * El carné lleva el código con el que se marca: lo ve su dueño o quien lo emite o restablece
 * (Soporte TI solo uno por uno, no las planillas de carnés).
 */
export function exigirAccesoACredencial(
  usuario: Pick<AuthenticatedUser, "personaId" | "role">,
  personaId: string,
): void {
  const esPropia = usuario.personaId === personaId;
  const puedeEmitir =
    tienePermiso("permiso.carnes.imprimir", usuario.role) ||
    tienePermiso("permiso.carnes.reemitir", usuario.role);
  if (!esPropia && !puedeEmitir) {
    throw new ForbiddenException(CREDENCIAL_MESSAGES.SIN_ACCESO);
  }
}
