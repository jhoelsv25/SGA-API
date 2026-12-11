-- Archivos adjuntos de instrucciones/material de apoyo en tareas y evaluaciones del Aula Virtual.
ALTER TABLE "tareas"
  ADD COLUMN IF NOT EXISTS "adjuntos" jsonb DEFAULT '[]'::jsonb NOT NULL;
