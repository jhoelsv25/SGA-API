export interface PalabraLibreta {
  texto: string;
  x: number;
  y: number;
  ancho: number;
  alto: number;
}

export interface PaginaLibreta {
  ancho: number;
  alto: number;
  palabras: PalabraLibreta[];
  graficaPng?: string;
}

export interface ContenidoLibreta {
  codigoEstudiante: string;
  paginas: PaginaLibreta[];
}
