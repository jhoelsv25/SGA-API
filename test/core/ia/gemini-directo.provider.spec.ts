import { GatewayTimeoutException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { ProveedorGeminiDirecto } from "@/core/ia/providers/gemini-directo.provider";

function crearConfig(mapa: Record<string, string | number | undefined>): ConfigService {
  return {
    get: jest.fn((clave: string, defecto?: unknown) =>
      mapa[clave] !== undefined ? mapa[clave] : defecto,
    ),
  } as unknown as ConfigService;
}

describe("ProveedorGeminiDirecto", () => {
  afterEach(() => {
    jest.restoreAllMocks();
    jest.clearAllMocks();
  });

  it("debe detectar configuración a partir de GEMINI_API_KEY", () => {
    const sinClave = new ProveedorGeminiDirecto(crearConfig({}));
    expect(sinClave.estaConfigurado()).toBe(false);

    const conClave = new ProveedorGeminiDirecto(crearConfig({ GEMINI_API_KEY: "AIza-test" }));
    expect(conClave.estaConfigurado()).toBe(true);
  });

  it("debe generar JSON estructurado limpiando prefijo google/ y enviando x-goog-api-key", async () => {
    const spyFetch = jest.spyOn(global, "fetch").mockResolvedValue({
      ok: true,
      status: 200,
      json: jest.fn().mockResolvedValue({
        candidates: [{ content: { parts: [{ text: '{"titulo":"Divisibilidad"}' }] } }],
        usageMetadata: { promptTokenCount: 100, candidatesTokenCount: 50, totalTokenCount: 150 },
      }),
    } as unknown as Response);

    const proveedor = new ProveedorGeminiDirecto(
      crearConfig({ GEMINI_API_KEY: "AIza-test", IA_MODELO: "google/gemini-2.5-flash" }),
    );

    const res = await proveedor.generarEstructurado<{ titulo: string }>({
      instruccionSistema: "Eres docente CNEB.",
      prompt: "Genera una sesión.",
      esquemaJson: { type: "object", properties: { titulo: { type: "string" } } },
    });

    const [urlLlamada, opcionesLlamada] = spyFetch.mock.calls[0];
    expect(urlLlamada).toBe(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
    );
    expect(opcionesLlamada?.method).toBe("POST");
    expect((opcionesLlamada?.headers as Record<string, string>)["x-goog-api-key"]).toBe(
      "AIza-test",
    );
    expect(res.datos).toEqual({ titulo: "Divisibilidad" });
    expect(res.modelo).toBe("gemini-2.5-flash");
    expect(res.uso).toEqual({ tokensEntrada: 100, tokensSalida: 50, tokensTotal: 150 });
  });

  it("debe devolver mensajes amigables en español ante cuota, modelo retirado y timeout", async () => {
    const proveedor = new ProveedorGeminiDirecto(crearConfig({ GEMINI_API_KEY: "AIza-test" }));

    jest.spyOn(global, "fetch").mockResolvedValueOnce({
      ok: false,
      status: 429,
      json: jest.fn().mockResolvedValue({ error: { message: "Quota exceeded" } }),
    } as unknown as Response);
    await expect(proveedor.generarTexto({ prompt: "Hola" })).rejects.toThrow(
      "El asistente de IA alcanzó el límite temporal de consultas. Intente nuevamente en unos minutos.",
    );

    jest.spyOn(global, "fetch").mockResolvedValueOnce({
      ok: false,
      status: 404,
      json: jest.fn().mockResolvedValue({
        error: { message: "This model models/gemini-2.0-flash is no longer available." },
      }),
    } as unknown as Response);
    await expect(proveedor.generarTexto({ prompt: "Hola" })).rejects.toThrow(
      "El asistente de IA requiere una actualización de configuración. Comuníquese con el área de TI.",
    );

    const timeoutErr = new Error("Timeout");
    timeoutErr.name = "TimeoutError";
    jest.spyOn(global, "fetch").mockRejectedValueOnce(timeoutErr);
    await expect(proveedor.generarTexto({ prompt: "Hola" })).rejects.toThrow(
      GatewayTimeoutException,
    );
  });
});
