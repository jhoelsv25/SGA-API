ALTER TABLE "libreta_archivos" ADD COLUMN IF NOT EXISTS "contenido" jsonb;
--> statement-breakpoint
ALTER TABLE "libreta_archivos" ALTER COLUMN "archivo_url" DROP NOT NULL;
--> statement-breakpoint
ALTER TABLE "libreta_archivos" DROP CONSTRAINT IF EXISTS "ck_libreta_archivos_origen";
--> statement-breakpoint
ALTER TABLE "libreta_archivos" ADD CONSTRAINT "ck_libreta_archivos_origen"
  CHECK (num_nonnulls(archivo_url, contenido) = 1);
--> statement-breakpoint
ALTER TABLE "libretas" DROP CONSTRAINT IF EXISTS "ck_libretas_subida";
--> statement-breakpoint
ALTER TABLE "libretas" ADD CONSTRAINT "ck_libretas_subida"
  CHECK ((estado = 'pendiente' AND archivo_url IS NULL AND subido_en IS NULL)
    OR (estado <> 'pendiente' AND subido_en IS NOT NULL AND subido_por_id IS NOT NULL));
