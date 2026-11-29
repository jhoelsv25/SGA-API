export const PROVEEDOR_IA = Symbol("PROVEEDOR_IA");

export const IA_DEFAULTS = {
  NOMBRE_PROVEEDOR: "gateway",
  NOMBRE_PROVEEDOR_GEMINI: "gemini",
  MODELO_GATEWAY: "mistral/mistral-small-latest",
  MODELO_GEMINI: "gemini-3.8-flash",
  URL_BASE_GEMINI: "https://generativelanguage.googleapis.com/v1beta",
  TIMEOUT_MS: 45_000,
  TEMPERATURA_TEXTO: 0.4,
  TEMPERATURA_ESTRUCTURADA: 0.1,
} as const;
