import type { EstadoSolicitudAcceso, TipoSolicitudAcceso } from "../constants";

export interface SolicitudAccesoFila {
  id: string;
  tipo: TipoSolicitudAcceso;
  personaId: string;
  usuarioId: string | null;
  nombreCompleto: string;
  documento: string;
  nombreUsuario: string | null;
  estado: EstadoSolicitudAcceso;
  detalle: Record<string, unknown> | null;
  observacion: string | null;
  atendidoPorId: string | null;
  atendidoPorNombre: string | null;
  atendidoEn: string | null;
  creadoEn: string;
}

export interface CrearSolicitudAccesoInput {
  tipo: TipoSolicitudAcceso;
  personaId: string;
  usuarioId: string | null;
  detalle?: Record<string, unknown> | null;
}
