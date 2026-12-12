CREATE TABLE IF NOT EXISTS "avisos_portal" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "etiqueta" varchar(80) NOT NULL,
  "titulo" varchar(160) NOT NULL,
  "mensaje" varchar(1800) NOT NULL,
  "subtitulo" varchar(120),
  "puntos" jsonb DEFAULT '[]'::jsonb NOT NULL,
  "nota" varchar(500),
  "mostrar_contacto" boolean DEFAULT false NOT NULL,
  "imagen" varchar(180),
  "accion_texto" varchar(80),
  "accion_url" varchar(500),
  "desde" date NOT NULL,
  "hasta" date,
  "activo" boolean DEFAULT false NOT NULL,
  "creado_en" timestamp(0) DEFAULT CURRENT_TIMESTAMP NOT NULL,
  "actualizado_en" timestamp(0) DEFAULT CURRENT_TIMESTAMP NOT NULL,
  CONSTRAINT "ck_avisos_portal_rango" CHECK ("hasta" IS NULL OR "hasta" >= "desde"),
  CONSTRAINT "ck_avisos_portal_accion" CHECK (num_nonnulls("accion_texto", "accion_url") IN (0, 2))
);
--> statement-breakpoint
INSERT INTO "avisos_portal" (
  "etiqueta", "titulo", "mensaje", "subtitulo", "puntos", "nota",
  "mostrar_contacto", "accion_texto", "accion_url", "desde", "activo"
)
SELECT
  'Aviso importante', 'Cierre del año escolar',
  'Se acerca el cierre de las clases. Antes de que termine el año, te invitamos a revisar tu información en la intranet y a resolver cualquier pendiente con tiempo.',
  'Te recomendamos revisar:',
  '[
    "Tus libretas oficiales del SIAGIE, disponibles en PDF para descargar.",
    "Tu asistencia y tardanzas, para presentar a tiempo las justificaciones.",
    "Los comunicados de Dirección y Tutoría sobre el cierre del año.",
    "Los materiales y tareas pendientes del aula virtual."
  ]'::jsonb,
  'Si tienes dudas con tu usuario o contraseña, comunícate con el colegio en el horario de atención.',
  true, 'Ingresar a la intranet', '/login', (CURRENT_TIMESTAMP AT TIME ZONE 'America/Lima')::date, true
WHERE NOT EXISTS (SELECT 1 FROM "avisos_portal");
--> statement-breakpoint
INSERT INTO "variables_sistema" ("codigo", "descripcion", "modulo", "tipo", "valor")
SELECT 'permiso.institucion.avisos_portal', 'Publicar y editar los avisos del portal público (roles separados por comas)',
       'permisos', 'lista', 'Administrador,Director'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.institucion.avisos_portal');
