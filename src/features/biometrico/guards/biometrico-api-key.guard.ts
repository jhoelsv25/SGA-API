import { createHash, timingSafeEqual } from "node:crypto";
import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import type { Request } from "express";

export const HEADER_BIOMETRICO_KEY = "x-biometrico-key";

function sha256(valor: string): Buffer {
  return createHash("sha256").update(valor, "utf8").digest();
}

/**
 * Protege los endpoints `/api/biometrico/agente/*` usados por el programa de escritorio
 * (`SGA-NET-BIOMETRICO`) mediante una clave compartida configurada en `BIOMETRICO_API_KEY`.
 */
@Injectable()
export class BiometricoApiKeyGuard implements CanActivate {
  constructor(private readonly configService: ConfigService) {}

  canActivate(context: ExecutionContext): boolean {
    const claveEsperada = this.configService.get<string>("BIOMETRICO_API_KEY")?.trim();
    if (!claveEsperada) {
      throw new UnauthorizedException("La sincronización biométrica por API no está habilitada.");
    }

    const req = context.switchToHttp().getRequest<Request>();
    const cabecera = req.headers[HEADER_BIOMETRICO_KEY];
    const claveRecibida = (Array.isArray(cabecera) ? cabecera[0] : cabecera)?.trim() ?? "";

    if (!claveRecibida || !timingSafeEqual(sha256(claveRecibida), sha256(claveEsperada))) {
      throw new UnauthorizedException("Clave de agente biométrico inválida.");
    }

    return true;
  }
}
