-- RF-022 V9: usuarios del reloj (solo lectura, sin claves ni huellas) y permiso para verlos
CREATE TABLE IF NOT EXISTS "usuarios_biometrico" (
	"reloj_serie" varchar(100) NOT NULL,
	"codigo_usuario" varchar(50) NOT NULL,
	"nombre" varchar(100) DEFAULT '' NOT NULL,
	"privilegio" smallint DEFAULT 0 NOT NULL,
	"habilitado" boolean DEFAULT true NOT NULL,
	"visto_en" timestamp (6) with time zone DEFAULT now() NOT NULL,
	"en_reloj" boolean DEFAULT true NOT NULL,
	CONSTRAINT "pk_usuarios_biometrico" PRIMARY KEY("reloj_serie","codigo_usuario")
);
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor)
SELECT 'permiso.biometrico.usuarios', 'Ver los usuarios del reloj y cruzarlos con las personas (roles separados por comas)', 'permisos', 'lista', 'Administrador,Soporte TI,Secretaria'
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'permiso.biometrico.usuarios');
