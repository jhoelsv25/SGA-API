-- Soporte de múltiples archivos y enlaces por material en el Aula Virtual.
ALTER TABLE "materiales"
  ADD COLUMN IF NOT EXISTS "adjuntos" jsonb DEFAULT '[]'::jsonb NOT NULL;
--> statement-breakpoint
UPDATE "materiales"
SET "adjuntos" = jsonb_build_array(
  jsonb_strip_nulls(
    jsonb_build_object(
      'tipo', CASE WHEN "url" ~* '^https?://' THEN 'enlace' ELSE 'archivo' END,
      'url', "url",
      'nombre', "archivo_nombre",
      'tamanoBytes', "archivo_tamano_bytes"
    )
  )
)
WHERE "url" IS NOT NULL
  AND "url" <> ''
  AND jsonb_array_length("adjuntos") = 0;
