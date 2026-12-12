import { PayloadTooLargeException } from "@nestjs/common";
import type { Request } from "express";
import type { StorageEngine } from "multer";
import { MAX_BYTES_CARGA } from "../constants";

const bytesPorPeticion = new WeakMap<Request, number>();

export const cargaLibretasEnMemoria: StorageEngine = {
  _handleFile(peticion, archivo, finalizar) {
    let partes: Buffer[] = [];
    let tamano = 0;
    let completado = false;
    archivo.stream.on("data", (parte: Buffer) => {
      if (completado) return;
      const total = (bytesPorPeticion.get(peticion) ?? 0) + parte.length;
      bytesPorPeticion.set(peticion, total);
      if (total > MAX_BYTES_CARGA) {
        completado = true;
        partes = [];
        finalizar(new PayloadTooLargeException("La carga completa puede pesar hasta 32 MB."));
        return;
      }
      partes.push(parte);
      tamano += parte.length;
    });
    archivo.stream.once("error", (error: Error) => {
      if (completado) return;
      completado = true;
      partes = [];
      finalizar(error);
    });
    archivo.stream.once("end", () => {
      if (completado) return;
      completado = true;
      finalizar(null, { buffer: Buffer.concat(partes, tamano), size: tamano });
    });
  },
  _removeFile(_peticion, archivo, finalizar) {
    archivo.buffer = Buffer.alloc(0);
    finalizar(null);
  },
};
