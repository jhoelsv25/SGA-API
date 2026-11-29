import { BadGatewayException, GatewayTimeoutException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";

export function obtenerConfigIa(
  configService: ConfigService,
  claveEspecifica: string,
  claveGeneral: string,
  valorPorDefecto = "",
): string {
  const especifica = configService.get<string>(claveEspecifica, "").trim();
  if (especifica.length > 0) {
    return especifica;
  }
  const general = configService.get<string>(claveGeneral, "").trim();
  return general.length > 0 ? general : valorPorDefecto;
}

/**
 * Convierte errores técnicos de proveedores externos de IA (Gemini, Vercel AI Gateway)
 * en mensajes claros en español para el usuario final, sin exponer detalles ni URLs internas.
 */
export function crearExcepcionAmigableIa(
  detalleTecnico: string,
  statusHttp?: number,
): BadGatewayException | GatewayTimeoutException {
  const texto = detalleTecnico.toLowerCase();

  if (
    statusHttp === 408 ||
    statusHttp === 504 ||
    texto.includes("timeout") ||
    texto.includes("timed out") ||
    texto.includes("aborted")
  ) {
    return new GatewayTimeoutException(
      "El asistente de IA tardó demasiado en responder. Intente nuevamente.",
    );
  }

  if (
    statusHttp === 429 ||
    texto.includes("quota") ||
    texto.includes("rate limit") ||
    texto.includes("resource_exhausted") ||
    texto.includes("too many requests")
  ) {
    return new BadGatewayException(
      "El asistente de IA alcanzó el límite temporal de consultas. Intente nuevamente en unos minutos.",
    );
  }

  if (
    statusHttp === 401 ||
    statusHttp === 403 ||
    texto.includes("api key") ||
    texto.includes("credit card") ||
    texto.includes("billing") ||
    texto.includes("unauthorized") ||
    texto.includes("permission")
  ) {
    return new BadGatewayException(
      "El asistente de IA no está disponible temporalmente. Comuníquese con el área de TI.",
    );
  }

  if (
    statusHttp === 404 ||
    texto.includes("no longer available") ||
    texto.includes("not found") ||
    texto.includes("unsupported model")
  ) {
    return new BadGatewayException(
      "El asistente de IA requiere una actualización de configuración. Comuníquese con el área de TI.",
    );
  }

  return new BadGatewayException(
    "No se pudo generar la respuesta con IA en este momento. Intente nuevamente en unos segundos.",
  );
}
