import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import type { NextFunction, Request, Response } from "express";
import { getJwtSecret } from "../features/auth/utils/jwt-secret.util";

const PREFIJO_UPLOADS = "/uploads/";
const PREFIJO_LOGOS = "/uploads/logos/";
const SEGMENTOS_RELATIVOS = new Set([".", ".."]);

function decodificarRuta(ruta: string): string | null {
  try {
    return decodeURIComponent(ruta);
  } catch {
    return null;
  }
}

/** Sin saltos de carpeta: lo que se autoriza es exactamente lo que se va a servir. */
function esRutaDirecta(ruta: string): boolean {
  if (ruta.includes("\\") || ruta.includes("\0")) return false;
  return !ruta.split("/").some((segmento) => SEGMENTOS_RELATIVOS.has(segmento));
}

/**
 * Protege la carpeta `/uploads/` exigiendo JWT válido (por cookie `access_token` o header Bearer),
 * dejando público únicamente `/uploads/logos/`.
 */
export function crearMiddlewareUploads(configService: ConfigService) {
  const jwtService = new JwtService({
    secret: getJwtSecret(configService),
  });

  return (req: Request, res: Response, next: NextFunction): void => {
    const ruta = req.path || "";
    // El servidor de archivos no distingue mayúsculas en el prefijo: `/Uploads/` también llega a la carpeta.
    if (!ruta.toLowerCase().startsWith(PREFIJO_UPLOADS)) {
      next();
      return;
    }

    const decodificada = decodificarRuta(ruta);
    if (decodificada === null || !esRutaDirecta(decodificada)) {
      res.status(400).json({ message: "Ruta de archivo inválida." });
      return;
    }

    res.setHeader("X-Content-Type-Options", "nosniff");

    if (decodificada.startsWith(PREFIJO_LOGOS)) {
      next();
      return;
    }

    const authHeader = req.headers.authorization;
    const tokenBearer = authHeader?.startsWith("Bearer ") ? authHeader.slice(7).trim() : undefined;
    const cookies = req.cookies as Record<string, string | undefined> | undefined;
    const token = tokenBearer || cookies?.access_token;

    if (!token) {
      res.status(401).json({ message: "No autorizado para acceder a este archivo." });
      return;
    }

    try {
      jwtService.verify(token);
      next();
    } catch {
      res.status(401).json({ message: "Sesión inválida o expirada." });
    }
  };
}
