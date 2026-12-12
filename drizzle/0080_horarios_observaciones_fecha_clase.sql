-- Fecha calendario exacta de la sesión/bloque horario al que corresponde la nota u observación
ALTER TABLE "horarios_observaciones"
  ADD COLUMN IF NOT EXISTS "fecha_clase" date;
