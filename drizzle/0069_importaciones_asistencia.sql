-- RF-022 V10: importación mensual de la asistencia del personal desde el Excel del reloj
CREATE TABLE IF NOT EXISTS "importaciones_asistencia" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"codigo" varchar(30) NOT NULL,
	"periodo_desde" date NOT NULL,
	"periodo_hasta" date NOT NULL,
	"estado" varchar(15) DEFAULT 'borrador' NOT NULL,
	"nombre_archivo" varchar(255) NOT NULL,
	"archivo_url" varchar(500),
	"hoja" varchar(100) NOT NULL,
	"datos" jsonb NOT NULL,
	"creada_por_id" uuid NOT NULL,
	"creada_en" timestamp(0) DEFAULT CURRENT_TIMESTAMP NOT NULL,
	"confirmada_por_id" uuid,
	"confirmada_en" timestamp(0),
	"cerrada_por_id" uuid,
	"cerrada_en" timestamp(0),
	CONSTRAINT "ck_importaciones_asistencia_estado" CHECK ((estado)::text = ANY ((ARRAY['borrador'::character varying, 'confirmada'::character varying, 'cerrada'::character varying, 'reemplazada'::character varying])::text[])),
	CONSTRAINT "ck_importaciones_asistencia_periodo" CHECK (periodo_hasta >= periodo_desde),
	CONSTRAINT "fk_importaciones_asistencia_creada_por" FOREIGN KEY ("creada_por_id") REFERENCES "usuarios"("id"),
	CONSTRAINT "fk_importaciones_asistencia_confirmada_por" FOREIGN KEY ("confirmada_por_id") REFERENCES "usuarios"("id"),
	CONSTRAINT "fk_importaciones_asistencia_cerrada_por" FOREIGN KEY ("cerrada_por_id") REFERENCES "usuarios"("id")
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "ux_importaciones_asistencia_codigo" ON "importaciones_asistencia" ("codigo");
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "ix_importaciones_asistencia_periodo" ON "importaciones_asistencia" ("periodo_desde", "estado");
--> statement-breakpoint
ALTER TABLE "marcaciones" ADD COLUMN IF NOT EXISTS "importacion_id" uuid;
--> statement-breakpoint
ALTER TABLE "marcaciones" ADD CONSTRAINT "fk_marcaciones_importacion" FOREIGN KEY ("importacion_id") REFERENCES "importaciones_asistencia"("id");
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "ix_marcaciones_importacion" ON "marcaciones" ("importacion_id");
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT v.codigo, v.descripcion, v.modulo, v.tipo, v.valor
FROM (VALUES
  ('asistencia.excel_nombre_hoja', 'Nombre de la hoja del Excel del reloj con la asistencia del personal', 'asistencia', 'texto', 'Attendance Record'),
  ('asistencia.excel_tolerancia_tardanza_min', 'Minutos de tolerancia para la tardanza del personal al importar el Excel del reloj (0: desde el primer minuto)', 'asistencia', 'entero', '0'),
  ('asistencia.roles_cerrar_mes', 'Roles que cierran la asistencia del mes, lo que impide importarla o cambiarla (separados por comas)', 'asistencia', 'lista', 'Director,Administrador'),
  ('biometrico.agente_habilitado', 'Habilita los endpoints del programa del reloj (agente .NET). Apagado: la asistencia del personal se importa desde el Excel', 'biometrico', 'booleano', 'false')
) AS v(codigo, descripcion, modulo, tipo, valor)
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" x WHERE x.codigo = v.codigo);
--> statement-breakpoint
INSERT INTO "menus" (modulo_id, menu_padre_id, nombre, ruta, icono, orden, es_contenedor)
SELECT c.modulo_id, c.id, 'Importar asistencia', '/admin/importar-asistencia', 'FileImportIcon', 6, false
FROM "menus" c JOIN "modulos" m ON m.id = c.modulo_id
WHERE m.codigo = 'asistencia' AND c.es_contenedor AND c.nombre = 'Asistencia'
  AND NOT EXISTS (SELECT 1 FROM "menus" x WHERE x.ruta = '/admin/importar-asistencia');
--> statement-breakpoint
INSERT INTO "rol_menus" (rol_id, menu_id)
SELECT r.id, m.id FROM "roles" r, "menus" m
WHERE r.nombre IN ('Soporte TI', 'Administrador', 'Director') AND m.ruta = '/admin/importar-asistencia'
ON CONFLICT DO NOTHING;
--> statement-breakpoint
-- Se ocultan las pantallas del reloj (se conservan las filas del menú para reactivarlas luego).
DELETE FROM "rol_menus" WHERE menu_id IN (
  SELECT id FROM "menus" WHERE ruta IN ('/admin/marcaciones-pendientes') OR nombre = 'Biométricos'
);
