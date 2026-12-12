"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "buscarAnioEnCurso", {
    enumerable: true,
    get: function() {
        return buscarAnioEnCurso;
    }
});
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../../core/database/schema");
async function buscarAnioEnCurso(db) {
    const [fila] = await db.select({
        id: _schema.aniosAcademicos.id
    }).from(_schema.aniosAcademicos).where((0, _drizzleorm.inArray)(_schema.aniosAcademicos.estado, [
        "en_curso",
        "reabierto"
    ])).orderBy((0, _drizzleorm.sql)`(${_schema.aniosAcademicos.estado} = 'en_curso') DESC`, (0, _drizzleorm.desc)(_schema.aniosAcademicos.anio)).limit(1);
    return fila?.id ?? null;
}

//# sourceMappingURL=anio-en-curso.js.map