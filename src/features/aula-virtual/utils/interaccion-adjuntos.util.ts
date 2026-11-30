import { BadRequestException } from "@nestjs/common";
import {
  MAX_ADJUNTOS_PUBLICACION_MURO,
  MAX_ARCHIVOS_PUBLICACION_MURO,
  MENSAJES_AULA_VIRTUAL,
} from "../constants";
import type { AdjuntoPublicacion, PublicacionMuroFila } from "../interfaces";
import { validarFormatoAdjuntoInteraccion, validarTamanoAdjunto } from "./interaccion-reglas.util";
import { esEnlaceValido } from "./material-reglas.util";

export function normalizarArchivosSubidos(
  archivoOArchivos?: Express.Multer.File | Express.Multer.File[],
): Express.Multer.File[] {
  if (!archivoOArchivos) return [];
  return Array.isArray(archivoOArchivos) ? archivoOArchivos.filter(Boolean) : [archivoOArchivos];
}

export function obtenerAdjuntosDePublicacion(pub: PublicacionMuroFila): AdjuntoPublicacion[] {
  if (Array.isArray(pub.adjuntos) && pub.adjuntos.length > 0) {
    return pub.adjuntos;
  }
  if (pub.adjuntoUrl) {
    return [
      {
        tipo: /^https?:\/\//i.test(pub.adjuntoUrl) ? "enlace" : "archivo",
        url: pub.adjuntoUrl,
      },
    ];
  }
  return [];
}

export function parsearEnlacesAdjuntos(enlacesJson?: string, enlaceUnico?: string): string[] {
  const lista: string[] = [];
  if (enlacesJson?.trim()) {
    let parseado: unknown;
    try {
      parseado = JSON.parse(enlacesJson);
    } catch {
      throw new BadRequestException("La lista de enlaces adjuntos no tiene un formato válido.");
    }
    if (!Array.isArray(parseado)) {
      throw new BadRequestException("La lista de enlaces adjuntos debe ser un arreglo.");
    }
    for (const item of parseado) {
      if (typeof item === "string" && item.trim()) {
        lista.push(item.trim());
      }
    }
  }
  if (enlaceUnico?.trim()) {
    lista.push(enlaceUnico.trim());
  }

  const unicos = Array.from(new Set(lista));
  for (const url of unicos) {
    if (!esEnlaceValido(url)) {
      throw new BadRequestException(MENSAJES_AULA_VIRTUAL.ENLACE_INVALIDO);
    }
  }
  return unicos;
}

export function parsearAdjuntosConservados(
  raw: string,
  existentes: AdjuntoPublicacion[],
): AdjuntoPublicacion[] {
  let parseado: unknown;
  try {
    parseado = JSON.parse(raw);
  } catch {
    throw new BadRequestException("Los adjuntos conservados no tienen un formato válido.");
  }
  if (!Array.isArray(parseado)) {
    throw new BadRequestException("Los adjuntos conservados deben ser un arreglo.");
  }

  const mapaExistentes = new Map(existentes.map((a) => [a.url, a]));
  const resultado: AdjuntoPublicacion[] = [];
  const vistos = new Set<string>();

  for (const item of parseado) {
    if (item && typeof item === "object" && "url" in item) {
      const rawUrl = (item as { url?: unknown }).url;
      if (typeof rawUrl !== "string") continue;
      const url = rawUrl.trim();
      const existente = mapaExistentes.get(url);
      if (existente && !vistos.has(url)) {
        vistos.add(url);
        resultado.push(existente);
      }
    }
  }
  return resultado;
}

export function validarLimitesAdjuntosMuro(cantidadArchivos: number, totalAdjuntos: number): void {
  if (cantidadArchivos > MAX_ARCHIVOS_PUBLICACION_MURO) {
    throw new BadRequestException(
      `Solo se pueden subir hasta ${MAX_ARCHIVOS_PUBLICACION_MURO} archivos por publicación.`,
    );
  }
  if (totalAdjuntos > MAX_ADJUNTOS_PUBLICACION_MURO) {
    throw new BadRequestException(
      `Una publicación admite como máximo ${MAX_ADJUNTOS_PUBLICACION_MURO} adjuntos entre archivos y enlaces.`,
    );
  }
}

export function validarArchivoInteraccion(archivo: Express.Multer.File): void {
  const validacionTamano = validarTamanoAdjunto(archivo.size);
  if (!validacionTamano.valido) throw new BadRequestException(validacionTamano.mensaje);
  const validacionFormato = validarFormatoAdjuntoInteraccion(archivo.originalname);
  if (!validacionFormato.valido) throw new BadRequestException(validacionFormato.mensaje);
}
