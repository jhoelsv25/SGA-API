import type { ArchivoAsignado, EstadoLibreta } from "../../interfaces";

import type { ContenidoLibreta } from "../../interfaces/contenido-libreta";

export interface PublicacionLista {
  contenido?: ContenidoLibreta;
  item: ArchivoAsignado;
  buffer: Buffer;
  tamanoBytes: number;
  motivo: string | null;
  esReemplazo: boolean;
  estado: EstadoLibreta;
}
