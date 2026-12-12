"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: Object.getOwnPropertyDescriptor(all, name).get
    });
}
_export(exports, {
    get SELECT_BLOQUE_HORARIO () {
        return SELECT_BLOQUE_HORARIO;
    },
    get mapearFilaABloqueResponse () {
        return mapearFilaABloqueResponse;
    }
});
const _schema = require("../../../core/database/schema");
const _utils = require("../utils");
const SELECT_BLOQUE_HORARIO = {
    id: _schema.horarios.id,
    seccionId: _schema.horarios.seccionId,
    cursoSeccionId: _schema.horarios.cursoSeccionId,
    cursoNombre: _schema.cursos.nombre,
    colorHex: _schema.cursos.colorHex,
    docenteNombres: _schema.personas.nombres,
    docenteApellidoPaterno: _schema.personas.apellidoPaterno,
    docenteApellidoMaterno: _schema.personas.apellidoMaterno,
    diaSemana: _schema.horarios.diaSemana,
    horaInicio: _schema.horarios.horaInicio,
    horaFin: _schema.horarios.horaFin,
    tipoBloque: _schema.horarios.tipoBloque,
    aula: _schema.horarios.aula
};
function mapearFilaABloqueResponse(fila) {
    const docenteNombre = [
        fila.docenteNombres,
        fila.docenteApellidoPaterno,
        fila.docenteApellidoMaterno
    ].filter(Boolean).join(" ");
    return {
        id: fila.id,
        seccionId: fila.seccionId,
        cursoSeccionId: fila.cursoSeccionId,
        cursoNombre: fila.cursoNombre,
        colorHex: fila.colorHex,
        docenteNombre: docenteNombre || null,
        diaSemana: fila.diaSemana,
        horaInicio: (0, _utils.normalizarHora)(fila.horaInicio),
        horaFin: (0, _utils.normalizarHora)(fila.horaFin),
        tipoBloque: fila.tipoBloque,
        aula: fila.aula
    };
}

//# sourceMappingURL=bloque-query.helper.js.map