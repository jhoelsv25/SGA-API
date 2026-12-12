-- Catálogo de feriados nacionales 2026-2035 (pedido del 2026-12-12). Primera carga para producción:
-- D. Leg. 713 y las leyes 31381, 31530, 31788 y 31822. Jueves y Viernes Santo se calculan desde la Pascua.
-- No se borran: se dan de baja (vigente = false). Para agregar otro feriado en una migración futura,
-- insertarlo en "feriados" y llamar a fn_sincronizar_feriados().
CREATE TABLE IF NOT EXISTS "feriados" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "fecha" date NOT NULL,
  "nombre" varchar(150) NOT NULL,
  "ambito" varchar(20) DEFAULT 'nacional' NOT NULL,
  "norma" varchar(100),
  "vigente" boolean DEFAULT true NOT NULL,
  "motivo_baja" varchar(500),
  "dado_de_baja_en" timestamp(0),
  "dado_de_baja_por_id" uuid,
  "creado_en" timestamp(0) DEFAULT CURRENT_TIMESTAMP NOT NULL,
  "actualizado_en" timestamp(0) DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "ux_feriados_fecha_nombre" ON "feriados" USING btree ("fecha", "nombre");
--> statement-breakpoint
ALTER TABLE "calendario_eventos" ADD COLUMN IF NOT EXISTS "feriado_id" uuid;
--> statement-breakpoint
ALTER TABLE "calendario_eventos" ADD COLUMN IF NOT EXISTS "dado_de_baja_en" timestamp(0);
--> statement-breakpoint
ALTER TABLE "calendario_eventos" ADD COLUMN IF NOT EXISTS "dado_de_baja_por_id" uuid;
--> statement-breakpoint
ALTER TABLE "calendario_eventos" ADD COLUMN IF NOT EXISTS "motivo_baja" varchar(500);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "ux_calendario_eventos_anio_feriado" ON "calendario_eventos" USING btree ("anio_academico_id", "feriado_id") WHERE feriado_id IS NOT NULL;
--> statement-breakpoint
INSERT INTO "feriados" ("fecha", "nombre", "norma") VALUES
  ('2026-01-01', 'Año Nuevo', 'D. Leg. 713'),
  ('2026-04-02', 'Jueves Santo', 'D. Leg. 713'),
  ('2026-04-03', 'Viernes Santo', 'D. Leg. 713'),
  ('2026-05-01', 'Día del Trabajo', 'D. Leg. 713'),
  ('2026-06-07', 'Batalla de Arica y Día de la Bandera', 'Ley 31788'),
  ('2026-06-29', 'San Pedro y San Pablo', 'D. Leg. 713'),
  ('2026-07-23', 'Día de la Fuerza Aérea del Perú', 'Ley 31822'),
  ('2026-07-28', 'Fiestas Patrias', 'D. Leg. 713'),
  ('2026-07-29', 'Fiestas Patrias', 'D. Leg. 713'),
  ('2026-08-06', 'Batalla de Junín', 'Ley 31530'),
  ('2026-08-30', 'Santa Rosa de Lima', 'D. Leg. 713'),
  ('2026-10-08', 'Combate de Angamos', 'D. Leg. 713'),
  ('2026-11-01', 'Día de Todos los Santos', 'D. Leg. 713'),
  ('2026-12-08', 'Inmaculada Concepción', 'D. Leg. 713'),
  ('2026-12-09', 'Batalla de Ayacucho', 'Ley 31381'),
  ('2026-12-25', 'Navidad', 'D. Leg. 713'),
  ('2027-01-01', 'Año Nuevo', 'D. Leg. 713'),
  ('2027-03-25', 'Jueves Santo', 'D. Leg. 713'),
  ('2027-03-26', 'Viernes Santo', 'D. Leg. 713'),
  ('2027-05-01', 'Día del Trabajo', 'D. Leg. 713'),
  ('2027-06-07', 'Batalla de Arica y Día de la Bandera', 'Ley 31788'),
  ('2027-06-29', 'San Pedro y San Pablo', 'D. Leg. 713'),
  ('2027-07-23', 'Día de la Fuerza Aérea del Perú', 'Ley 31822'),
  ('2027-07-28', 'Fiestas Patrias', 'D. Leg. 713'),
  ('2027-07-29', 'Fiestas Patrias', 'D. Leg. 713'),
  ('2027-08-06', 'Batalla de Junín', 'Ley 31530'),
  ('2027-08-30', 'Santa Rosa de Lima', 'D. Leg. 713'),
  ('2027-10-08', 'Combate de Angamos', 'D. Leg. 713'),
  ('2027-11-01', 'Día de Todos los Santos', 'D. Leg. 713'),
  ('2027-12-08', 'Inmaculada Concepción', 'D. Leg. 713'),
  ('2027-12-09', 'Batalla de Ayacucho', 'Ley 31381'),
  ('2027-12-25', 'Navidad', 'D. Leg. 713'),
  ('2028-01-01', 'Año Nuevo', 'D. Leg. 713'),
  ('2028-04-13', 'Jueves Santo', 'D. Leg. 713'),
  ('2028-04-14', 'Viernes Santo', 'D. Leg. 713'),
  ('2028-05-01', 'Día del Trabajo', 'D. Leg. 713'),
  ('2028-06-07', 'Batalla de Arica y Día de la Bandera', 'Ley 31788'),
  ('2028-06-29', 'San Pedro y San Pablo', 'D. Leg. 713'),
  ('2028-07-23', 'Día de la Fuerza Aérea del Perú', 'Ley 31822'),
  ('2028-07-28', 'Fiestas Patrias', 'D. Leg. 713'),
  ('2028-07-29', 'Fiestas Patrias', 'D. Leg. 713'),
  ('2028-08-06', 'Batalla de Junín', 'Ley 31530'),
  ('2028-08-30', 'Santa Rosa de Lima', 'D. Leg. 713'),
  ('2028-10-08', 'Combate de Angamos', 'D. Leg. 713'),
  ('2028-11-01', 'Día de Todos los Santos', 'D. Leg. 713'),
  ('2028-12-08', 'Inmaculada Concepción', 'D. Leg. 713'),
  ('2028-12-09', 'Batalla de Ayacucho', 'Ley 31381'),
  ('2028-12-25', 'Navidad', 'D. Leg. 713'),
  ('2029-01-01', 'Año Nuevo', 'D. Leg. 713'),
  ('2029-03-29', 'Jueves Santo', 'D. Leg. 713'),
  ('2029-03-30', 'Viernes Santo', 'D. Leg. 713'),
  ('2029-05-01', 'Día del Trabajo', 'D. Leg. 713'),
  ('2029-06-07', 'Batalla de Arica y Día de la Bandera', 'Ley 31788'),
  ('2029-06-29', 'San Pedro y San Pablo', 'D. Leg. 713'),
  ('2029-07-23', 'Día de la Fuerza Aérea del Perú', 'Ley 31822'),
  ('2029-07-28', 'Fiestas Patrias', 'D. Leg. 713'),
  ('2029-07-29', 'Fiestas Patrias', 'D. Leg. 713'),
  ('2029-08-06', 'Batalla de Junín', 'Ley 31530'),
  ('2029-08-30', 'Santa Rosa de Lima', 'D. Leg. 713'),
  ('2029-10-08', 'Combate de Angamos', 'D. Leg. 713'),
  ('2029-11-01', 'Día de Todos los Santos', 'D. Leg. 713'),
  ('2029-12-08', 'Inmaculada Concepción', 'D. Leg. 713'),
  ('2029-12-09', 'Batalla de Ayacucho', 'Ley 31381'),
  ('2029-12-25', 'Navidad', 'D. Leg. 713'),
  ('2030-01-01', 'Año Nuevo', 'D. Leg. 713'),
  ('2030-04-18', 'Jueves Santo', 'D. Leg. 713'),
  ('2030-04-19', 'Viernes Santo', 'D. Leg. 713'),
  ('2030-05-01', 'Día del Trabajo', 'D. Leg. 713'),
  ('2030-06-07', 'Batalla de Arica y Día de la Bandera', 'Ley 31788'),
  ('2030-06-29', 'San Pedro y San Pablo', 'D. Leg. 713'),
  ('2030-07-23', 'Día de la Fuerza Aérea del Perú', 'Ley 31822'),
  ('2030-07-28', 'Fiestas Patrias', 'D. Leg. 713'),
  ('2030-07-29', 'Fiestas Patrias', 'D. Leg. 713'),
  ('2030-08-06', 'Batalla de Junín', 'Ley 31530'),
  ('2030-08-30', 'Santa Rosa de Lima', 'D. Leg. 713'),
  ('2030-10-08', 'Combate de Angamos', 'D. Leg. 713'),
  ('2030-11-01', 'Día de Todos los Santos', 'D. Leg. 713'),
  ('2030-12-08', 'Inmaculada Concepción', 'D. Leg. 713'),
  ('2030-12-09', 'Batalla de Ayacucho', 'Ley 31381'),
  ('2030-12-25', 'Navidad', 'D. Leg. 713'),
  ('2031-01-01', 'Año Nuevo', 'D. Leg. 713'),
  ('2031-04-10', 'Jueves Santo', 'D. Leg. 713'),
  ('2031-04-11', 'Viernes Santo', 'D. Leg. 713'),
  ('2031-05-01', 'Día del Trabajo', 'D. Leg. 713'),
  ('2031-06-07', 'Batalla de Arica y Día de la Bandera', 'Ley 31788'),
  ('2031-06-29', 'San Pedro y San Pablo', 'D. Leg. 713'),
  ('2031-07-23', 'Día de la Fuerza Aérea del Perú', 'Ley 31822'),
  ('2031-07-28', 'Fiestas Patrias', 'D. Leg. 713'),
  ('2031-07-29', 'Fiestas Patrias', 'D. Leg. 713'),
  ('2031-08-06', 'Batalla de Junín', 'Ley 31530'),
  ('2031-08-30', 'Santa Rosa de Lima', 'D. Leg. 713'),
  ('2031-10-08', 'Combate de Angamos', 'D. Leg. 713'),
  ('2031-11-01', 'Día de Todos los Santos', 'D. Leg. 713'),
  ('2031-12-08', 'Inmaculada Concepción', 'D. Leg. 713'),
  ('2031-12-09', 'Batalla de Ayacucho', 'Ley 31381'),
  ('2031-12-25', 'Navidad', 'D. Leg. 713'),
  ('2032-01-01', 'Año Nuevo', 'D. Leg. 713'),
  ('2032-03-25', 'Jueves Santo', 'D. Leg. 713'),
  ('2032-03-26', 'Viernes Santo', 'D. Leg. 713'),
  ('2032-05-01', 'Día del Trabajo', 'D. Leg. 713'),
  ('2032-06-07', 'Batalla de Arica y Día de la Bandera', 'Ley 31788'),
  ('2032-06-29', 'San Pedro y San Pablo', 'D. Leg. 713'),
  ('2032-07-23', 'Día de la Fuerza Aérea del Perú', 'Ley 31822'),
  ('2032-07-28', 'Fiestas Patrias', 'D. Leg. 713'),
  ('2032-07-29', 'Fiestas Patrias', 'D. Leg. 713'),
  ('2032-08-06', 'Batalla de Junín', 'Ley 31530'),
  ('2032-08-30', 'Santa Rosa de Lima', 'D. Leg. 713'),
  ('2032-10-08', 'Combate de Angamos', 'D. Leg. 713'),
  ('2032-11-01', 'Día de Todos los Santos', 'D. Leg. 713'),
  ('2032-12-08', 'Inmaculada Concepción', 'D. Leg. 713'),
  ('2032-12-09', 'Batalla de Ayacucho', 'Ley 31381'),
  ('2032-12-25', 'Navidad', 'D. Leg. 713'),
  ('2033-01-01', 'Año Nuevo', 'D. Leg. 713'),
  ('2033-04-14', 'Jueves Santo', 'D. Leg. 713'),
  ('2033-04-15', 'Viernes Santo', 'D. Leg. 713'),
  ('2033-05-01', 'Día del Trabajo', 'D. Leg. 713'),
  ('2033-06-07', 'Batalla de Arica y Día de la Bandera', 'Ley 31788'),
  ('2033-06-29', 'San Pedro y San Pablo', 'D. Leg. 713'),
  ('2033-07-23', 'Día de la Fuerza Aérea del Perú', 'Ley 31822'),
  ('2033-07-28', 'Fiestas Patrias', 'D. Leg. 713'),
  ('2033-07-29', 'Fiestas Patrias', 'D. Leg. 713'),
  ('2033-08-06', 'Batalla de Junín', 'Ley 31530'),
  ('2033-08-30', 'Santa Rosa de Lima', 'D. Leg. 713'),
  ('2033-10-08', 'Combate de Angamos', 'D. Leg. 713'),
  ('2033-11-01', 'Día de Todos los Santos', 'D. Leg. 713'),
  ('2033-12-08', 'Inmaculada Concepción', 'D. Leg. 713'),
  ('2033-12-09', 'Batalla de Ayacucho', 'Ley 31381'),
  ('2033-12-25', 'Navidad', 'D. Leg. 713'),
  ('2034-01-01', 'Año Nuevo', 'D. Leg. 713'),
  ('2034-04-06', 'Jueves Santo', 'D. Leg. 713'),
  ('2034-04-07', 'Viernes Santo', 'D. Leg. 713'),
  ('2034-05-01', 'Día del Trabajo', 'D. Leg. 713'),
  ('2034-06-07', 'Batalla de Arica y Día de la Bandera', 'Ley 31788'),
  ('2034-06-29', 'San Pedro y San Pablo', 'D. Leg. 713'),
  ('2034-07-23', 'Día de la Fuerza Aérea del Perú', 'Ley 31822'),
  ('2034-07-28', 'Fiestas Patrias', 'D. Leg. 713'),
  ('2034-07-29', 'Fiestas Patrias', 'D. Leg. 713'),
  ('2034-08-06', 'Batalla de Junín', 'Ley 31530'),
  ('2034-08-30', 'Santa Rosa de Lima', 'D. Leg. 713'),
  ('2034-10-08', 'Combate de Angamos', 'D. Leg. 713'),
  ('2034-11-01', 'Día de Todos los Santos', 'D. Leg. 713'),
  ('2034-12-08', 'Inmaculada Concepción', 'D. Leg. 713'),
  ('2034-12-09', 'Batalla de Ayacucho', 'Ley 31381'),
  ('2034-12-25', 'Navidad', 'D. Leg. 713'),
  ('2035-01-01', 'Año Nuevo', 'D. Leg. 713'),
  ('2035-03-22', 'Jueves Santo', 'D. Leg. 713'),
  ('2035-03-23', 'Viernes Santo', 'D. Leg. 713'),
  ('2035-05-01', 'Día del Trabajo', 'D. Leg. 713'),
  ('2035-06-07', 'Batalla de Arica y Día de la Bandera', 'Ley 31788'),
  ('2035-06-29', 'San Pedro y San Pablo', 'D. Leg. 713'),
  ('2035-07-23', 'Día de la Fuerza Aérea del Perú', 'Ley 31822'),
  ('2035-07-28', 'Fiestas Patrias', 'D. Leg. 713'),
  ('2035-07-29', 'Fiestas Patrias', 'D. Leg. 713'),
  ('2035-08-06', 'Batalla de Junín', 'Ley 31530'),
  ('2035-08-30', 'Santa Rosa de Lima', 'D. Leg. 713'),
  ('2035-10-08', 'Combate de Angamos', 'D. Leg. 713'),
  ('2035-11-01', 'Día de Todos los Santos', 'D. Leg. 713'),
  ('2035-12-08', 'Inmaculada Concepción', 'D. Leg. 713'),
  ('2035-12-09', 'Batalla de Ayacucho', 'Ley 31381'),
  ('2035-12-25', 'Navidad', 'D. Leg. 713')
ON CONFLICT ("fecha", "nombre") DO NOTHING;
--> statement-breakpoint
-- Copia al calendario de cada año escolar no cerrado los feriados vigentes de ese año que aún no tiene.
-- No repite un feriado que el colegio ya registró a mano el mismo día, ni revive una copia dada de baja.
CREATE OR REPLACE FUNCTION fn_sincronizar_feriados() RETURNS integer
LANGUAGE plpgsql AS $$
DECLARE
  insertados integer;
BEGIN
  INSERT INTO calendario_eventos
    (anio_academico_id, titulo, descripcion, tipo, fecha_inicio, fecha_fin, suspende_clases, personal_labora, feriado_id)
  SELECT a.id, f.nombre, 'Feriado nacional (' || COALESCE(f.norma, 'ley') || ')', 'feriado', f.fecha, f.fecha, true, false, f.id
  FROM feriados f
  JOIN anios_academicos a ON a.anio = EXTRACT(YEAR FROM f.fecha) AND a.estado <> 'cerrado'
  WHERE f.vigente
    AND NOT EXISTS (
      SELECT 1 FROM calendario_eventos e WHERE e.anio_academico_id = a.id AND e.feriado_id = f.id
    )
    AND NOT EXISTS (
      SELECT 1 FROM calendario_eventos e
      WHERE e.anio_academico_id = a.id AND e.tipo = 'feriado' AND e.feriado_id IS NULL
        AND e.dado_de_baja_en IS NULL AND f.fecha BETWEEN e.fecha_inicio AND e.fecha_fin
    );
  GET DIAGNOSTICS insertados = ROW_COUNT;
  RETURN insertados;
END;
$$;
--> statement-breakpoint
SELECT fn_sincronizar_feriados();
