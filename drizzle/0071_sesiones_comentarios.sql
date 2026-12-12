-- Comentarios del seguimiento de cada sesión de clase y variable con los roles que pueden dejarlos
CREATE TABLE IF NOT EXISTS "sesiones_comentarios" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"sesion_clase_id" uuid NOT NULL REFERENCES "sesiones_clase"("id") ON DELETE CASCADE,
	"usuario_id" uuid NOT NULL REFERENCES "usuarios"("id"),
	"rol" varchar(60) NOT NULL,
	"texto" varchar(2000) NOT NULL,
	"creado_en" timestamp(0) DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "ix_sesiones_comentarios_sesion" ON "sesiones_comentarios" ("sesion_clase_id","creado_en");
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'sesion.roles_comentar_seguimiento', 'Roles que pueden dejar comentarios en el seguimiento de una sesión (separados por comas). El docente de la sesión siempre puede comentar la suya', 'sesiones', 'lista', 'Director,Subdirector,Administrador'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'sesion.roles_comentar_seguimiento');
