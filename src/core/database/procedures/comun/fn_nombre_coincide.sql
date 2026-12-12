-- Normaliza texto para búsquedas insensibles a mayúsculas y tildes (sin requerir extensiones).
CREATE OR REPLACE FUNCTION fn_normalizar_busqueda(p_texto TEXT)
RETURNS TEXT
LANGUAGE sql
IMMUTABLE
AS $$
    SELECT translate(
        lower(COALESCE(p_texto, '')),
        'áéíóúàèìòùäëïöüâêîôûãõñç',
        'aeiouaeiouaeiouaeiouaonc'
    );
$$;

-- Búsqueda por nombre: cada palabra escrita debe estar en el nombre completo, en cualquier orden y sin importar tildes.
CREATE OR REPLACE FUNCTION fn_nombre_coincide(
    p_paterno TEXT,
    p_materno TEXT,
    p_nombres TEXT,
    p_buscado TEXT
) RETURNS BOOLEAN
LANGUAGE sql IMMUTABLE AS $$
    SELECT COUNT(*) > 0
       AND bool_and(
           position(
               fn_normalizar_busqueda(palabra)
               IN fn_normalizar_busqueda(concat_ws(' ', p_paterno, p_materno, p_nombres))
           ) > 0
       )
    FROM regexp_split_to_table(btrim(translate(COALESCE(p_buscado, ''), ',', ' ')), '\s+') AS palabra
    WHERE palabra <> '';
$$;
