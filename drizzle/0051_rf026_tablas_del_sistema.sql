-- RF-026: tablas del sistema (observaciones 10, 21 y 22). Idempotente.
CREATE TABLE IF NOT EXISTS "valores_catalogo" (
  "id" uuid DEFAULT gen_random_uuid() PRIMARY KEY NOT NULL,
  "lista" varchar(40) NOT NULL,
  "codigo" varchar(40) NOT NULL,
  "nombre" varchar(150) NOT NULL,
  "orden" smallint DEFAULT 0 NOT NULL,
  "vigente_desde" date,
  "vigente_hasta" date,
  "activo" boolean DEFAULT true NOT NULL,
  "suspende_clases" boolean,
  "creado_en" timestamp(0) DEFAULT CURRENT_TIMESTAMP NOT NULL,
  "actualizado_en" timestamp(0) DEFAULT CURRENT_TIMESTAMP NOT NULL,
  CONSTRAINT "uq_valores_catalogo_codigo" UNIQUE ("lista", "codigo"),
  CONSTRAINT "ck_valores_catalogo_vigencia" CHECK (vigente_hasta IS NULL OR vigente_desde IS NULL OR vigente_hasta >= vigente_desde)
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "ux_valores_catalogo_nombre" ON "valores_catalogo" ("lista", lower(nombre));
--> statement-breakpoint
INSERT INTO "valores_catalogo" (lista, codigo, nombre, orden, suspende_clases) VALUES
  ('motivo_justificacion', 'descanso_medico', 'Descanso médico', 1, NULL),
  ('motivo_justificacion', 'permiso_personal', 'Permiso personal', 2, NULL),
  ('motivo_justificacion', 'comision_de_servicio', 'Comisión de servicio', 3, NULL),
  ('motivo_justificacion', 'licencia', 'Licencia', 4, NULL),
  ('motivo_justificacion', 'caso_fortuito_o_fuerza_mayor', 'Caso fortuito o fuerza mayor', 5, NULL),
  ('motivo_justificacion', 'otro', 'Otro', 6, NULL),
  ('motivo_ausencia', 'fuera_del_aula', 'Fuera del aula', 1, NULL),
  ('motivo_ausencia', 'desayunando', 'Desayunando', 2, NULL),
  ('motivo_ausencia', 'servicios_higienicos', 'Servicios higiénicos', 3, NULL),
  ('motivo_ausencia', 'uso_celular', 'Uso de celular', 4, NULL),
  ('motivo_ausencia', 'otro', 'Otro', 5, NULL),
  ('tipo_evento', 'feriado', 'Feriado', 1, true),
  ('tipo_evento', 'suspension', 'Suspensión', 2, true),
  ('tipo_evento', 'jornada_pedagogica', 'Jornada pedagógica', 3, true),
  ('tipo_evento', 'reunion', 'Reunión', 4, false),
  ('tipo_evento', 'actividad', 'Actividad', 5, false),
  ('tipo_evento', 'examen', 'Examen', 6, false),
  ('tipo_observacion', 'academica', 'Académica', 1, NULL),
  ('tipo_observacion', 'conductual', 'Conductual', 2, NULL),
  ('tipo_observacion', 'socioemocional', 'Socioemocional', 3, NULL),
  ('tipo_observacion', 'salud', 'Salud', 4, NULL),
  ('tipo_observacion', 'familiar', 'Familiar', 5, NULL),
  ('gravedad_falta', 'leve', 'Leve', 1, NULL),
  ('gravedad_falta', 'grave', 'Grave', 2, NULL),
  ('gravedad_falta', 'muy_grave', 'Muy grave', 3, NULL),
  ('parentesco', 'madre', 'Madre', 1, NULL),
  ('parentesco', 'padre', 'Padre', 2, NULL),
  ('parentesco', 'tutor_legal', 'Tutor(a) legal', 3, NULL),
  ('parentesco', 'abuela', 'Abuela', 4, NULL),
  ('parentesco', 'abuelo', 'Abuelo', 5, NULL),
  ('parentesco', 'tia', 'Tía', 6, NULL),
  ('parentesco', 'tio', 'Tío', 7, NULL),
  ('parentesco', 'hermana', 'Hermana mayor', 8, NULL),
  ('parentesco', 'hermano', 'Hermano mayor', 9, NULL),
  ('parentesco', 'otro', 'Otro parentesco / familiar', 10, NULL),
  ('grado_instruccion', 'sin_estudios', 'Sin estudios', 1, NULL),
  ('grado_instruccion', 'primaria', 'Primaria completa/incompleta', 2, NULL),
  ('grado_instruccion', 'secundaria', 'Secundaria completa/incompleta', 3, NULL),
  ('grado_instruccion', 'tecnica', 'Educación técnica', 4, NULL),
  ('grado_instruccion', 'universitaria', 'Educación universitaria', 5, NULL),
  ('grado_instruccion', 'posgrado', 'Posgrado (maestría / doctorado)', 6, NULL),
  ('condicion_docente', 'nombrado', 'Nombrado', 1, NULL),
  ('condicion_docente', 'contratado', 'Contratado', 2, NULL),
  ('condicion_docente', 'destacado', 'Destacado', 3, NULL),
  ('condicion_docente', 'encargado', 'Encargado', 4, NULL),
  ('condicion_docente', 'practicante', 'Practicante', 5, NULL)
ON CONFLICT DO NOTHING;
--> statement-breakpoint
ALTER TABLE "catalogo_sesion_opciones" ADD COLUMN IF NOT EXISTS "vigente_desde" date;
--> statement-breakpoint
ALTER TABLE "catalogo_sesion_opciones" ADD COLUMN IF NOT EXISTS "vigente_hasta" date;
--> statement-breakpoint
-- Las tablas que admiten valores nuevos ya no pueden limitarse a una lista fija
ALTER TABLE "calendario_eventos" DROP CONSTRAINT IF EXISTS "ck_calendario_eventos_tipo";
--> statement-breakpoint
ALTER TABLE "ausencias_sesion" DROP CONSTRAINT IF EXISTS "ck_ausencias_sesion_motivo";
--> statement-breakpoint
ALTER TABLE "estudiante_apoderados" DROP CONSTRAINT IF EXISTS "ck_estudiante_apoderados_parentesco";
--> statement-breakpoint
ALTER TABLE "apoderados" DROP CONSTRAINT IF EXISTS "ck_apoderados_instruccion";
--> statement-breakpoint
ALTER TABLE "observaciones_estudiante" DROP CONSTRAINT IF EXISTS "ck_observaciones_tipo";
--> statement-breakpoint
INSERT INTO "variables_sistema" (codigo, descripcion, modulo, tipo, valor, unidad, valor_minimo, valor_maximo)
SELECT 'tablas.roles_administran', 'Roles que pueden modificar las tablas del sistema (separados por comas)', 'configuracion', 'lista', 'Administrador,Director', NULL, NULL, NULL
WHERE NOT EXISTS (SELECT 1 FROM "variables_sistema" WHERE codigo = 'tablas.roles_administran');
--> statement-breakpoint
-- En una base nueva no hay módulos todavía y el menú lo crea la carga inicial (seed)
INSERT INTO "menus" (modulo_id, nombre, orden, es_contenedor)
SELECT m.id, 'Tablas del sistema', 3, true FROM "modulos" m
WHERE m.codigo = 'configuracion'
  AND NOT EXISTS (SELECT 1 FROM "menus" x WHERE x.modulo_id = m.id AND x.es_contenedor AND x.nombre = 'Tablas del sistema');
--> statement-breakpoint
INSERT INTO "menus" (modulo_id, menu_padre_id, nombre, ruta, icono, orden, es_contenedor)
SELECT c.modulo_id, c.id, v.nombre, v.ruta, 'ListViewIcon', v.orden, false
FROM "menus" c JOIN "modulos" m ON m.id = c.modulo_id
CROSS JOIN (VALUES
  ('Motivos de justificación', '/admin/tablas/motivos-justificacion', 1),
  ('Motivos de ausencia del aula', '/admin/tablas/motivos-ausencia', 2),
  ('Tipos de evento', '/admin/tablas/tipos-evento', 3),
  ('Tipos de observación', '/admin/tablas/tipos-observacion', 4),
  ('Gravedad de las faltas', '/admin/tablas/gravedad-faltas', 5),
  ('Parentescos', '/admin/tablas/parentescos', 6),
  ('Grados de instrucción', '/admin/tablas/grados-instruccion', 7),
  ('Condición del docente', '/admin/tablas/condicion-docente', 8),
  ('Niveles de logro', '/admin/tablas/niveles-logro', 9),
  ('Instrumentos de evaluación', '/admin/tablas/instrumentos-evaluacion', 10),
  ('Momentos de la sesión', '/admin/tablas/momentos-sesion', 11),
  ('Tipos de material', '/admin/tablas/tipos-material', 12),
  ('Referencias bibliográficas', '/admin/tablas/referencias', 13),
  ('Cargos', '/admin/cargos', 14)
) AS v(nombre, ruta, orden)
WHERE m.codigo = 'configuracion' AND c.es_contenedor AND c.nombre = 'Tablas del sistema'
  AND NOT EXISTS (SELECT 1 FROM "menus" x WHERE x.ruta = v.ruta);
--> statement-breakpoint
INSERT INTO "rol_menus" (rol_id, menu_id)
SELECT r.id, m.id FROM "roles" r, "menus" m
WHERE r.nombre IN ('Administrador', 'Director') AND m.ruta LIKE '/admin/tablas/%'
ON CONFLICT DO NOTHING;
--> statement-breakpoint
-- Los cargos solo los administra el Administrador (RF-002); el menú los reúne en la sección
INSERT INTO "rol_menus" (rol_id, menu_id)
SELECT r.id, m.id FROM "roles" r, "menus" m
WHERE r.nombre = 'Administrador' AND m.ruta = '/admin/cargos'
ON CONFLICT DO NOTHING;
--> statement-breakpoint
-- ============================================================================
-- Función: fn_vincular_estudiante_apoderado
-- Descripción: Crea o actualiza el vínculo familiar entre un estudiante y
--              un apoderado, garantizando unicidad de apoderado principal
--              y consistencia de parentesco (RF-007 V3 Historia de Usuario 4).
-- Parámetro: p_params (JSONB) con:
--   - estudianteId: UUID (obligatorio)
--   - apoderadoId: UUID (obligatorio)
--   - parentesco: string (obligatorio)
--   - esPrincipal: boolean (opcional, default false)
--   - viveConEstudiante: boolean (opcional, default false)
--   - autorizadoRecoger: boolean (opcional, default false)
--   - contactoEmergencia: boolean (opcional, default false)
-- Retorno: JSONB con el vínculo registrado y metadatos de ambas entidades
-- ============================================================================

CREATE OR REPLACE FUNCTION fn_vincular_estudiante_apoderado(p_params JSONB)
RETURNS JSONB
LANGUAGE plpgsql
AS $$
DECLARE
    v_estudiante_id        UUID;
    v_apoderado_id         UUID;
    v_parentesco           VARCHAR(20);
    v_es_principal         BOOLEAN;
    v_vive_con_estudiante  BOOLEAN;
    v_autorizado_recoger   BOOLEAN;
    v_contacto_emergencia  BOOLEAN;
    v_resultado            JSONB;
BEGIN
    v_estudiante_id := NULLIF(p_params->>'estudianteId', '')::UUID;
    v_apoderado_id  := NULLIF(p_params->>'apoderadoId', '')::UUID;
    v_parentesco    := NULLIF(TRIM(p_params->>'parentesco'), '');

    IF v_estudiante_id IS NULL OR v_apoderado_id IS NULL THEN
        RAISE EXCEPTION 'Los identificadores de estudiante y apoderado son obligatorios.'
            USING ERRCODE = '22023';
    END IF;

    IF v_parentesco IS NULL THEN
        RAISE EXCEPTION 'El parentesco con el estudiante es obligatorio.'
            USING ERRCODE = '22023';
    END IF;

    -- 1. Validar que el estudiante exista y no esté eliminado
    IF NOT EXISTS (
        SELECT 1 FROM estudiantes 
        WHERE id = v_estudiante_id AND eliminado_en IS NULL
    ) THEN
        RAISE EXCEPTION 'Estudiante no encontrado.'
            USING ERRCODE = 'P0002';
    END IF;

    -- 2. Validar que el apoderado exista y no esté eliminado
    IF NOT EXISTS (
        SELECT 1 FROM apoderados 
        WHERE id = v_apoderado_id AND eliminado_en IS NULL
    ) THEN
        RAISE EXCEPTION 'Apoderado no encontrado.'
            USING ERRCODE = 'P0002';
    END IF;

    -- 3. Validar parentesco: debe existir en la tabla del sistema (RF-026).
    --    La disponibilidad (activo y vigencia) la comprueba el servicio.
    IF NOT EXISTS (
        SELECT 1 FROM valores_catalogo WHERE lista = 'parentesco' AND codigo = v_parentesco
    ) THEN
        RAISE EXCEPTION 'Parentesco no válido.'
            USING ERRCODE = '22023';
    END IF;

    v_es_principal        := COALESCE((p_params->>'esPrincipal')::BOOLEAN, FALSE);
    v_vive_con_estudiante := COALESCE((p_params->>'viveConEstudiante')::BOOLEAN, FALSE);
    v_autorizado_recoger  := COALESCE((p_params->>'autorizadoRecoger')::BOOLEAN, FALSE);
    v_contacto_emergencia := COALESCE((p_params->>'contactoEmergencia')::BOOLEAN, FALSE);

    -- 4. Si se marca como principal, desactivar cualquier principal previo del estudiante
    IF v_es_principal = TRUE THEN
        UPDATE estudiante_apoderados
        SET es_principal = FALSE
        WHERE estudiante_id = v_estudiante_id 
          AND es_principal = TRUE 
          AND apoderado_id <> v_apoderado_id;
    END IF;

    -- 5. Insertar o actualizar el vínculo
    INSERT INTO estudiante_apoderados (
        estudiante_id,
        apoderado_id,
        parentesco,
        es_principal,
        vive_con_estudiante,
        autorizado_recoger,
        contacto_emergencia
    ) VALUES (
        v_estudiante_id,
        v_apoderado_id,
        v_parentesco,
        v_es_principal,
        v_vive_con_estudiante,
        v_autorizado_recoger,
        v_contacto_emergencia
    )
    ON CONFLICT (estudiante_id, apoderado_id) DO UPDATE SET
        parentesco          = EXCLUDED.parentesco,
        es_principal        = EXCLUDED.es_principal,
        vive_con_estudiante = EXCLUDED.vive_con_estudiante,
        autorizado_recoger  = EXCLUDED.autorizado_recoger,
        contacto_emergencia = EXCLUDED.contacto_emergencia;

    -- 6. Retornar datos del vínculo confirmado
    SELECT jsonb_build_object(
        'estudianteId', ea.estudiante_id,
        'apoderadoId', ea.apoderado_id,
        'parentesco', ea.parentesco,
        'esPrincipal', ea.es_principal,
        'viveConEstudiante', ea.vive_con_estudiante,
        'autorizadoRecoger', ea.autorizado_recoger,
        'contactoEmergencia', ea.contacto_emergencia,
        'creadoEn', ea.creado_en,
        'estudiante', (fn_consultar_estudiantes(jsonb_build_object('id', ea.estudiante_id))->'data')->0,
        'apoderado', (fn_consultar_apoderados(jsonb_build_object('id', ea.apoderado_id))->'data')->0
    ) INTO v_resultado
    FROM estudiante_apoderados ea
    WHERE ea.estudiante_id = v_estudiante_id AND ea.apoderado_id = v_apoderado_id;

    RETURN v_resultado;
END;
$$;
--> statement-breakpoint
-- Catálogo curricular: altas y bajas sin borrar (HU3)
ALTER TABLE "capacidades_curriculares" ADD COLUMN IF NOT EXISTS "activo" boolean DEFAULT true NOT NULL;
--> statement-breakpoint
ALTER TABLE "enfoques_transversales" ADD COLUMN IF NOT EXISTS "activo" boolean DEFAULT true NOT NULL;
--> statement-breakpoint
ALTER TABLE "enfoques_valores" ADD COLUMN IF NOT EXISTS "activo" boolean DEFAULT true NOT NULL;
--> statement-breakpoint
-- La opción del catálogo curricular pasa a la sección «Tablas del sistema» y conserva sus roles
UPDATE "menus" SET modulo_id = c.modulo_id, menu_padre_id = c.id, orden = 15
FROM (
  SELECT x.id, x.modulo_id FROM "menus" x JOIN "modulos" m ON m.id = x.modulo_id
  WHERE m.codigo = 'configuracion' AND x.es_contenedor AND x.nombre = 'Tablas del sistema'
) c
WHERE "menus".ruta = '/admin/catalogo-curricular';
