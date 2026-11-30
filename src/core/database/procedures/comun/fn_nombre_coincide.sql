-- Búsqueda por nombre: cada palabra escrita debe estar en el nombre completo, en cualquier orden.
CREATE OR REPLACE FUNCTION fn_nombre_coincide(
    p_paterno TEXT,
    p_materno TEXT,
    p_nombres TEXT,
    p_buscado TEXT
) RETURNS BOOLEAN
LANGUAGE sql IMMUTABLE AS $$
    SELECT COUNT(*) > 0
       AND bool_and(position(lower(palabra) IN lower(concat_ws(' ', p_paterno, p_materno, p_nombres))) > 0)
    FROM regexp_split_to_table(btrim(translate(p_buscado, ',', ' ')), '\s+') AS palabra
    WHERE palabra <> '';
$$;
