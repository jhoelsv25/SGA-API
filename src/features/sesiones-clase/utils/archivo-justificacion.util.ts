import { randomUUID } from "node:crypto";
import * as fs from "node:fs";
import * as path from "node:path";
import { BadRequestException, InternalServerErrorException } from "@nestjs/common";
import {
  CARPETA_JUSTIFICACIONES,
  JUSTIFICACION_ARCHIVO_MAX_BYTES,
  MENSAJES_SESION,
} from "../constants";

/** Primeros bytes de cada formato permitido: no basta con la extensión ni el tipo que envía el navegador. */
const FORMATOS: { extensiones: string[]; firma: number[] }[] = [
  { extensiones: [".pdf"], firma: [0x25, 0x50, 0x44, 0x46] },
  { extensiones: [".jpg", ".jpeg"], firma: [0xff, 0xd8, 0xff] },
  { extensiones: [".png"], firma: [0x89, 0x50, 0x4e, 0x47] },
  { extensiones: [".doc"], firma: [0xd0, 0xcf, 0x11, 0xe0] },
  { extensiones: [".docx"], firma: [0x50, 0x4b, 0x03, 0x04] },
];

export interface ArchivoJustificacion {
  url: string;
  ruta: string;
  contenido: Buffer;
}

/** Valida el archivo y decide dónde se guardará; no escribe nada todavía. */
export function prepararArchivoJustificacion(archivo: Express.Multer.File): ArchivoJustificacion {
  const extension = path.extname(archivo.originalname).toLowerCase();
  const formato = FORMATOS.find((f) => f.extensiones.includes(extension));
  const coincide = formato?.firma.every((byte, i) => archivo.buffer?.[i] === byte);
  if (!coincide || archivo.size >= JUSTIFICACION_ARCHIVO_MAX_BYTES) {
    throw new BadRequestException(MENSAJES_SESION.JUSTIFICACION_ARCHIVO_INVALIDO);
  }
  const nombre = `${randomUUID()}${extension}`;
  return {
    url: `/uploads/${CARPETA_JUSTIFICACIONES}/${nombre}`,
    ruta: path.join(process.cwd(), "uploads", CARPETA_JUSTIFICACIONES, nombre),
    contenido: archivo.buffer,
  };
}

export async function guardarArchivoJustificacion(archivo: ArchivoJustificacion): Promise<void> {
  try {
    await fs.promises.mkdir(path.dirname(archivo.ruta), { recursive: true });
    await fs.promises.writeFile(archivo.ruta, archivo.contenido);
  } catch {
    throw new InternalServerErrorException(MENSAJES_SESION.JUSTIFICACION_ARCHIVO_NO_GUARDADO);
  }
}

export async function borrarArchivoJustificacion(archivo: ArchivoJustificacion): Promise<void> {
  await fs.promises.rm(archivo.ruta, { force: true });
}
