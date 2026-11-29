import { BadGatewayException, GatewayTimeoutException, Injectable, Logger } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { IA_DEFAULTS } from "../constants";
import {
  ProveedorIa,
  RespuestaEstructuradaIa,
  RespuestaTextoIa,
  SolicitudEstructuradaIa,
  SolicitudTextoIa,
  UsoTokensIa,
} from "../interfaces";
import { crearExcepcionAmigableIa, obtenerConfigIa } from "../utils";

interface RespuestaApiGemini {
  candidates?: {
    content?: {
      parts?: { text?: string }[];
    };
  }[];
  usageMetadata?: {
    promptTokenCount?: number;
    candidatesTokenCount?: number;
    totalTokenCount?: number;
  };
  error?: {
    message?: string;
    status?: string;
  };
}

function normalizarModeloGemini(modelo: string): string {
  return modelo.trim().replace(/^google\//i, "");
}

function limpiarJsonCrudo(texto: string): string {
  const limpio = texto.trim();
  const bloque = /^```(?:json)?\s*([\s\S]*?)\s*```$/i.exec(limpio);
  return bloque ? bloque[1].trim() : limpio;
}

/**
 * Proveedor directo contra Google Gemini API (AI Studio) usando `fetch` nativo.
 * Permite usar el nivel gratuito de Gemini sin tarjeta de crédito (`GEMINI_API_KEY`).
 */
@Injectable()
export class ProveedorGeminiDirecto implements ProveedorIa {
  readonly nombre = IA_DEFAULTS.NOMBRE_PROVEEDOR_GEMINI;
  private readonly logger = new Logger(ProveedorGeminiDirecto.name);

  private readonly apiKey: string;
  private readonly modeloPorDefecto: string;
  private readonly urlBase: string;
  private readonly timeoutMs: number;

  constructor(private readonly configService: ConfigService) {
    this.apiKey = obtenerConfigIa(this.configService, "GEMINI_API_KEY", "IA_API_KEY");
    this.modeloPorDefecto = normalizarModeloGemini(
      obtenerConfigIa(this.configService, "GEMINI_MODELO", "IA_MODELO", IA_DEFAULTS.MODELO_GEMINI),
    );
    this.urlBase = this.configService
      .get<string>("GEMINI_URL_BASE", IA_DEFAULTS.URL_BASE_GEMINI)
      .trim()
      .replace(/\/+$/, "");
    this.timeoutMs = this.configService.get<number>("IA_TIMEOUT_MS", IA_DEFAULTS.TIMEOUT_MS);
  }

  estaConfigurado(): boolean {
    return this.apiKey.length > 0;
  }

  async generarTexto(solicitud: SolicitudTextoIa): Promise<RespuestaTextoIa> {
    const modelo = normalizarModeloGemini(solicitud.modelo ?? this.modeloPorDefecto);
    const { texto, uso } = await this.invocarGemini(modelo, {
      instruccionSistema: solicitud.instruccionSistema,
      prompt: solicitud.prompt,
      temperatura: solicitud.temperatura ?? IA_DEFAULTS.TEMPERATURA_TEXTO,
      maxTokensSalida: solicitud.maxTokensSalida,
    });

    return {
      texto: texto.trim(),
      modelo,
      proveedor: this.nombre,
      uso,
    };
  }

  async generarEstructurado<T>(
    solicitud: SolicitudEstructuradaIa,
  ): Promise<RespuestaEstructuradaIa<T>> {
    const modelo = normalizarModeloGemini(solicitud.modelo ?? this.modeloPorDefecto);
    const { texto, uso } = await this.invocarGemini(modelo, {
      instruccionSistema: solicitud.instruccionSistema,
      prompt: solicitud.prompt,
      temperatura: solicitud.temperatura ?? IA_DEFAULTS.TEMPERATURA_ESTRUCTURADA,
      maxTokensSalida: solicitud.maxTokensSalida,
      esquemaJson: solicitud.esquemaJson,
      forzarJson: true,
    });

    const textoJson = limpiarJsonCrudo(texto);
    try {
      const datos = JSON.parse(textoJson) as T;
      return {
        datos,
        textoCrudo: texto,
        modelo,
        proveedor: this.nombre,
        uso,
      };
    } catch {
      this.logger.error(`Google Gemini devolvió un JSON inválido (modelo: ${modelo}).`);
      throw new BadGatewayException(
        "La IA generó una respuesta incompleta. Intente nuevamente por favor.",
      );
    }
  }

  private async invocarGemini(
    modelo: string,
    opciones: {
      instruccionSistema?: string;
      prompt: string;
      temperatura: number;
      maxTokensSalida?: number;
      esquemaJson?: Record<string, unknown>;
      forzarJson?: boolean;
    },
  ): Promise<{ texto: string; uso?: UsoTokensIa }> {
    const url = `${this.urlBase}/models/${encodeURIComponent(modelo)}:generateContent`;

    const generationConfig: Record<string, unknown> = {
      temperature: opciones.temperatura,
      ...(opciones.maxTokensSalida ? { maxOutputTokens: opciones.maxTokensSalida } : {}),
      ...(opciones.forzarJson ? { responseMimeType: "application/json" } : {}),
      ...(opciones.forzarJson && opciones.esquemaJson
        ? { responseJsonSchema: opciones.esquemaJson }
        : {}),
    };

    const cuerpo: Record<string, unknown> = {
      contents: [{ role: "user", parts: [{ text: opciones.prompt }] }],
      generationConfig,
      ...(opciones.instruccionSistema
        ? { systemInstruction: { parts: [{ text: opciones.instruccionSistema }] } }
        : {}),
    };

    let respuestaHttp: Response;
    try {
      respuestaHttp = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": this.apiKey,
        },
        body: JSON.stringify(cuerpo),
        signal: AbortSignal.timeout(this.timeoutMs),
      });
    } catch (error) {
      const err = error as Error;
      this.logger.error(`Error de red/timeout en Google Gemini (${modelo}): ${err.message}`);
      if (err.name === "TimeoutError" || err.name === "AbortError") {
        throw new GatewayTimeoutException(
          "El asistente de IA tardó demasiado en responder. Intente nuevamente.",
        );
      }
      throw crearExcepcionAmigableIa(err.message);
    }

    let payload: RespuestaApiGemini;
    try {
      payload = (await respuestaHttp.json()) as RespuestaApiGemini;
    } catch {
      this.logger.error(
        `Google Gemini respondió HTTP ${respuestaHttp.status} sin JSON (modelo: ${modelo}).`,
      );
      throw crearExcepcionAmigableIa(`HTTP ${respuestaHttp.status}`, respuestaHttp.status);
    }

    if (!respuestaHttp.ok) {
      const detalle = payload.error?.message || `HTTP ${respuestaHttp.status}`;
      this.logger.error(
        `Error HTTP ${respuestaHttp.status} de Google Gemini (${modelo}): ${detalle}`,
      );
      throw crearExcepcionAmigableIa(detalle, respuestaHttp.status);
    }

    const texto = (payload.candidates?.[0]?.content?.parts ?? [])
      .map((p) => p.text ?? "")
      .join("")
      .trim();

    if (!texto) {
      this.logger.error(`Google Gemini devolvió respuesta vacía (modelo: ${modelo}).`);
      throw new BadGatewayException(
        "El asistente de IA no devolvió contenido. Intente nuevamente en unos segundos.",
      );
    }

    const uso: UsoTokensIa | undefined = payload.usageMetadata
      ? {
          tokensEntrada: payload.usageMetadata.promptTokenCount ?? 0,
          tokensSalida: payload.usageMetadata.candidatesTokenCount ?? 0,
          tokensTotal: payload.usageMetadata.totalTokenCount ?? 0,
        }
      : undefined;

    return { texto, uso };
  }
}
