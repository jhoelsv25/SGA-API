-- RF-005 V4: permiso con plazo del Director para modificar un bimestre cerrado.
CREATE TABLE IF NOT EXISTS "autorizaciones_bimestre" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "periodo_id" uuid NOT NULL,
  "motivo" varchar(500) NOT NULL,
  "vigente_hasta" date NOT NULL,
  "otorgada_por_id" uuid NOT NULL,
  "otorgada_en" timestamp(0) DEFAULT CURRENT_TIMESTAMP NOT NULL,
  "revocada_en" timestamp(0),
  "revocada_por_id" uuid,
  CONSTRAINT "fk_autorizaciones_bimestre_periodo" FOREIGN KEY ("periodo_id") REFERENCES "periodos_academicos"("id") ON DELETE cascade,
  CONSTRAINT "fk_autorizaciones_bimestre_otorgada_por" FOREIGN KEY ("otorgada_por_id") REFERENCES "usuarios"("id"),
  CONSTRAINT "fk_autorizaciones_bimestre_revocada_por" FOREIGN KEY ("revocada_por_id") REFERENCES "usuarios"("id")
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "ix_autorizaciones_bimestre_periodo" ON "autorizaciones_bimestre" ("periodo_id", "vigente_hasta");
--> statement-breakpoint
INSERT INTO "menus" (modulo_id, menu_padre_id, nombre, ruta, icono, orden, es_contenedor)
SELECT c.modulo_id, c.id, 'Bimestres cerrados', '/admin/autorizaciones-bimestre', 'SquareLock02Icon', 21, false
FROM "menus" c JOIN "modulos" m ON m.id = c.modulo_id
WHERE m.codigo = 'configuracion' AND c.es_contenedor AND c.nombre = 'Configuración del sistema'
  AND NOT EXISTS (SELECT 1 FROM "menus" x WHERE x.ruta = '/admin/autorizaciones-bimestre');
--> statement-breakpoint
INSERT INTO "rol_menus" (rol_id, menu_id)
SELECT r.id, m.id FROM "roles" r, "menus" m
WHERE r.nombre IN ('Administrador', 'Director') AND m.ruta = '/admin/autorizaciones-bimestre'
ON CONFLICT DO NOTHING;
--> statement-breakpoint
-- RF-010 V8: el Director registra una entrada olvidada.
INSERT INTO "rol_menus" (rol_id, menu_id)
SELECT r.id, m.id FROM "roles" r, "menus" m
WHERE r.nombre = 'Director' AND m.ruta = '/admin/marcacion-manual'
ON CONFLICT DO NOTHING;
