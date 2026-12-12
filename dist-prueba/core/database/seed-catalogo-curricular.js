"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "sembrarCatalogoCurricular", {
    enumerable: true,
    get: function() {
        return sembrarCatalogoCurricular;
    }
});
const _seedcatalogocurriculardata = require("./seed-catalogo-curricular.data");
const _seeddesempenoscurricularesdata = require("./seed-desempenos-curriculares.data");
function codigoDe(texto) {
    return texto.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "").slice(0, 60);
}
async function sembrarCatalogoCurricular(pool) {
    for (const [i, a] of _seedcatalogocurriculardata.AREAS_CURRICULARES.entries()){
        await pool.query(`INSERT INTO areas_curriculares (codigo, nombre, orden) VALUES ($1, $2, $3)
       ON CONFLICT (codigo) DO NOTHING`, [
            a.codigo,
            a.nombre,
            i + 1
        ]);
    }
    const competencias = [
        ..._seedcatalogocurriculardata.COMPETENCIAS_SEED.map((c)=>({
                ...c,
                tipo: "area"
            })),
        ..._seedcatalogocurriculardata.COMPETENCIAS_TRANSVERSALES_SEED.map((c)=>({
                ...c,
                area: null,
                tipo: "transversal"
            }))
    ];
    for (const c of competencias){
        await pool.query(`INSERT INTO competencias_curriculares (numero, area_id, tipo, nombre)
       VALUES ($1, (SELECT id FROM areas_curriculares WHERE codigo = $2), $3, $4)
       ON CONFLICT (numero) DO NOTHING`, [
            c.numero,
            c.area,
            c.tipo,
            c.nombre
        ]);
        for (const [i, nombre] of c.capacidades.entries()){
            await pool.query(`INSERT INTO capacidades_curriculares (competencia_id, orden, nombre)
         SELECT id, $2, $3 FROM competencias_curriculares WHERE numero = $1
         ON CONFLICT (competencia_id, orden) DO NOTHING`, [
                c.numero,
                i + 1,
                nombre
            ]);
        }
    }
    for (const [numero, grado, orden, texto] of _seeddesempenoscurricularesdata.DESEMPENOS_CURRICULARES_SEED){
        // «Cuando el estudiante … nivel esperado del ciclo VI…» es la frase de entrada, no un desempeño.
        if (/nivel esperado del ciclo/i.test(texto)) continue;
        await pool.query(`INSERT INTO desempenos_curriculares (competencia_id, grado, orden, texto)
       SELECT id, $2, $3, $4 FROM competencias_curriculares WHERE numero = $1
       ON CONFLICT (competencia_id, grado, orden) DO NOTHING`, [
            numero,
            grado,
            orden,
            texto
        ]);
    }
    for (const [i, e] of _seedcatalogocurriculardata.ENFOQUES_TRANSVERSALES_SEED.entries()){
        await pool.query(`INSERT INTO enfoques_transversales (orden, nombre) VALUES ($1, $2)
       ON CONFLICT (nombre) DO NOTHING`, [
            i + 1,
            e.nombre
        ]);
        for (const [j, valor] of e.valores.entries()){
            await pool.query(`INSERT INTO enfoques_valores (enfoque_id, orden, nombre)
         SELECT id, $2, $3 FROM enfoques_transversales WHERE nombre = $1
         ON CONFLICT (enfoque_id, orden) DO NOTHING`, [
                e.nombre,
                j + 1,
                valor
            ]);
        }
    }
    const opciones = [
        ..._seedcatalogocurriculardata.NIVELES_LOGRO_SEED.map((n)=>({
                tipo: "nivel_logro",
                codigo: n.codigo,
                nombre: n.nombre
            })),
        ..._seedcatalogocurriculardata.INSTRUMENTOS_EVALUACION_SEED.map((n)=>({
                tipo: "instrumento_evaluacion",
                codigo: codigoDe(n),
                nombre: n
            })),
        ..._seedcatalogocurriculardata.MOMENTOS_DIDACTICOS_SEED.map((m)=>({
                tipo: "momento_didactico",
                codigo: m.codigo,
                nombre: m.nombre
            })),
        ..._seedcatalogocurriculardata.TIPOS_MATERIAL_SEED.map((n)=>({
                tipo: "tipo_material",
                codigo: codigoDe(n),
                nombre: n
            })),
        ..._seedcatalogocurriculardata.REFERENCIAS_POR_DEFECTO_SEED.map((n, i)=>({
                tipo: "referencia",
                codigo: `cneb_${i + 1}`,
                nombre: n
            }))
    ];
    for (const [i, o] of opciones.entries()){
        await pool.query(`INSERT INTO catalogo_sesion_opciones (tipo, codigo, nombre, orden) VALUES ($1, $2, $3, $4)
       ON CONFLICT (tipo, codigo) DO NOTHING`, [
            o.tipo,
            o.codigo,
            o.nombre,
            i + 1
        ]);
    }
}

//# sourceMappingURL=seed-catalogo-curricular.js.map