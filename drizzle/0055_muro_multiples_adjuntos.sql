-- Soporte de múltiples archivos y enlaces por publicación en el muro del Aula Virtual.
ALTER TABLE "publicaciones_aula"
  ADD COLUMN IF NOT EXISTS "adjuntos" jsonb DEFAULT '[]'::jsonb NOT NULL;
--> statement-breakpoint
UPDATE "publicaciones_aula"
SET "adjuntos" = jsonb_build_array(
  jsonb_build_object(
    'tipo', CASE WHEN "adjunto_url" ~* '^https?://' THEN 'enlace' ELSE 'archivo' END,
    'url', "adjunto_url"
  )
)
WHERE "adjunto_url" IS NOT NULL
  AND "adjunto_url" <> ''
  AND jsonb_array_length("adjuntos") = 0;
