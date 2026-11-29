-- RF-011 V7: archivo adjunto en la justificación e historial de resoluciones. Idempotente.
ALTER TABLE "sesiones_clase" ADD COLUMN IF NOT EXISTS "justificacion_archivo_url" varchar(255);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "justificaciones_sesion_historial" (
  "id" uuid DEFAULT gen_random_uuid() PRIMARY KEY NOT NULL,
  "sesion_clase_id" uuid NOT NULL,
  "estado" varchar(15) NOT NULL,
  "motivo_codigo" varchar(30),
  "motivo" varchar(500),
  "documento_url" varchar(255),
  "archivo_url" varchar(255),
  "solicitada_en" timestamp(0),
  "resuelta_por_id" uuid,
  "resuelta_rol" varchar(60),
  "resuelta_en" timestamp(0) DEFAULT CURRENT_TIMESTAMP NOT NULL,
  "comentario" varchar(500),
  CONSTRAINT "ck_justificaciones_historial_estado" CHECK ((estado)::text = ANY ((ARRAY['aprobada'::character varying, 'rechazada'::character varying])::text[])),
  CONSTRAINT "fk_justificaciones_historial_sesion" FOREIGN KEY ("sesion_clase_id") REFERENCES "sesiones_clase"("id") ON DELETE CASCADE,
  CONSTRAINT "fk_justificaciones_historial_usuario" FOREIGN KEY ("resuelta_por_id") REFERENCES "usuarios"("id")
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "ix_justificaciones_sesion_historial_fecha" ON "justificaciones_sesion_historial" ("resuelta_en" DESC);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "ix_justificaciones_sesion_historial_sesion" ON "justificaciones_sesion_historial" ("sesion_clase_id");
--> statement-breakpoint
-- Las resoluciones que ya existían pasan al historial; su rol no quedó guardado.
INSERT INTO "justificaciones_sesion_historial"
  (sesion_clase_id, estado, motivo_codigo, motivo, documento_url, solicitada_en, resuelta_por_id, resuelta_en, comentario)
SELECT s.id, s.justificacion_estado, s.justificacion_motivo_codigo, s.justificacion, s.justificacion_documento_url,
       s.justificacion_solicitada_en, s.justificacion_revisada_por_id, s.justificacion_revisada_en, s.justificacion_comentario
FROM "sesiones_clase" s
WHERE s.justificacion_estado IN ('aprobada', 'rechazada') AND s.justificacion_revisada_en IS NOT NULL
  AND NOT EXISTS (SELECT 1 FROM "justificaciones_sesion_historial" h WHERE h.sesion_clase_id = s.id);
