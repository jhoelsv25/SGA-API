export interface UsuarioRelojEntrada {
  codigo: string;
  nombre: string;
  privilegio: number;
  habilitado: boolean;
}

export interface ResultadoFotoReloj {
  nuevos: number;
  actualizados: number;
  yaNoEstan: number;
}

export interface PersonaDeUsuarioReloj {
  id: string;
  nombreCompleto: string;
  tipo: "docente" | "administrativo" | "otro";
}

export interface UsuarioRelojFila {
  relojSerie: string;
  codigo: string;
  nombre: string;
  privilegio: number;
  habilitado: boolean;
  enReloj: boolean;
  vistoEn: string;
  persona: PersonaDeUsuarioReloj | null;
}

export interface PersonaConCodigoSinReloj {
  codigo: string;
  persona: PersonaDeUsuarioReloj;
}

export interface PersonaSinCodigoFila {
  personaId: string;
  nombreCompleto: string;
  documento: string;
  tipo: "docente" | "administrativo";
}
