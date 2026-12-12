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
    get buscarAusenciasVigentesDeSesion () {
        return buscarAusenciasVigentesDeSesion;
    },
    get buscarPorId () {
        return buscarPorId;
    },
    get buscarSesionParaAusencia () {
        return buscarSesionParaAusencia;
    },
    get buscarVersionesDeRaiz () {
        return buscarVersionesDeRaiz;
    },
    get crearAusenciaConFotos () {
        return crearAusenciaConFotos;
    }
});
const _nodecrypto = require("node:crypto");
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../../../core/database/schema");
async function buscarSesionParaAusencia(deps, sesionId) {
    const [fila] = await deps.db.select({
        id: _schema.sesionesClase.id,
        fecha: (0, _drizzleorm.sql)`${_schema.sesionesClase.fecha}::text`,
        horaInicioPlan: _schema.sesionesClase.horaInicioPlan,
        horaFinPlan: _schema.sesionesClase.horaFinPlan,
        horarioHoraInicio: _schema.horarios.horaInicio,
        horarioHoraFin: _schema.horarios.horaFin,
        horaInicioReal: _schema.sesionesClase.horaInicioReal,
        horaFinReal: _schema.sesionesClase.horaFinReal,
        estado: _schema.sesionesClase.estado,
        docenteId: _schema.sesionesClase.docenteId,
        docentePersonaId: _schema.docentes.personaId,
        docenteNombres: _schema.personas.nombres,
        docenteApellidoPaterno: _schema.personas.apellidoPaterno,
        docenteApellidoMaterno: _schema.personas.apellidoMaterno,
        docenteUsuarioId: (0, _drizzleorm.sql)`(
          SELECT u.id FROM usuarios u WHERE u.persona_id = ${_schema.docentes.personaId} LIMIT 1
        )`,
        cursoNombre: _schema.cursos.nombre,
        gradoNumero: _schema.grados.numero,
        seccionNombre: _schema.secciones.nombre,
        anioAcademicoId: _schema.secciones.anioAcademicoId
    }).from(_schema.sesionesClase).innerJoin(_schema.horarios, (0, _drizzleorm.eq)(_schema.sesionesClase.horarioId, _schema.horarios.id)).innerJoin(_schema.cursosSeccion, (0, _drizzleorm.eq)(_schema.horarios.cursoSeccionId, _schema.cursosSeccion.id)).innerJoin(_schema.cursos, (0, _drizzleorm.eq)(_schema.cursosSeccion.cursoId, _schema.cursos.id)).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.horarios.seccionId, _schema.secciones.id)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.secciones.gradoId, _schema.grados.id)).innerJoin(_schema.docentes, (0, _drizzleorm.eq)(_schema.sesionesClase.docenteId, _schema.docentes.id)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.docentes.personaId, _schema.personas.id)).where((0, _drizzleorm.eq)(_schema.sesionesClase.id, sesionId)).limit(1);
    if (!fila) {
        return null;
    }
    const horaInicioCompleta = fila.horaInicioPlan ?? fila.horarioHoraInicio;
    const horaFinCompleta = fila.horaFinPlan ?? fila.horarioHoraFin;
    const horaInicio = horaInicioCompleta ? horaInicioCompleta.slice(0, 5) : "";
    const horaFin = horaFinCompleta ? horaFinCompleta.slice(0, 5) : "";
    const docenteApellidoMaterno = fila.docenteApellidoMaterno ? ` ${fila.docenteApellidoMaterno}` : "";
    const docenteNombre = `${fila.docenteApellidoPaterno}${docenteApellidoMaterno}, ${fila.docenteNombres}`;
    const seccionNombre = `${fila.gradoNumero}.° ${fila.seccionNombre}`;
    return {
        id: fila.id,
        fecha: fila.fecha,
        horaInicio,
        horaFin,
        horaInicioReal: fila.horaInicioReal ? fila.horaInicioReal.slice(0, 5) : null,
        horaFinReal: fila.horaFinReal ? fila.horaFinReal.slice(0, 5) : null,
        estado: fila.estado,
        docenteId: fila.docenteId,
        docenteNombre,
        docentePersonaId: fila.docentePersonaId,
        docenteUsuarioId: fila.docenteUsuarioId ?? "",
        cursoNombre: fila.cursoNombre,
        seccionNombre,
        anioAcademicoId: fila.anioAcademicoId
    };
}
async function buscarAusenciasVigentesDeSesion(deps, sesionId, exceptoId) {
    const condiciones = [
        (0, _drizzleorm.eq)(_schema.ausenciasSesion.sesionClaseId, sesionId),
        (0, _drizzleorm.eq)(_schema.ausenciasSesion.vigente, true)
    ];
    if (exceptoId) {
        condiciones.push((0, _drizzleorm.ne)(_schema.ausenciasSesion.id, exceptoId));
    }
    const filas = await deps.db.select({
        id: _schema.ausenciasSesion.id,
        ausenciaRaizId: _schema.ausenciasSesion.ausenciaRaizId,
        sesionClaseId: _schema.ausenciasSesion.sesionClaseId,
        registradoPorId: _schema.ausenciasSesion.registradoPorId,
        horaDesde: _schema.ausenciasSesion.horaDesde,
        horaHasta: _schema.ausenciasSesion.horaHasta,
        minutos: _schema.ausenciasSesion.minutos,
        motivo: _schema.ausenciasSesion.motivo,
        observacion: _schema.ausenciasSesion.observacion,
        descargo: _schema.ausenciasSesion.descargo,
        descargoEn: _schema.ausenciasSesion.descargoEn,
        version: _schema.ausenciasSesion.version,
        vigente: _schema.ausenciasSesion.vigente,
        motivoCambio: _schema.ausenciasSesion.motivoCambio,
        anulada: _schema.ausenciasSesion.anulada,
        anuladaPorId: _schema.ausenciasSesion.anuladaPorId,
        anuladaEn: _schema.ausenciasSesion.anuladaEn,
        motivoAnulacion: _schema.ausenciasSesion.motivoAnulacion,
        registradoEn: _schema.ausenciasSesion.registradoEn
    }).from(_schema.ausenciasSesion).where((0, _drizzleorm.and)(...condiciones)).orderBy((0, _drizzleorm.asc)(_schema.ausenciasSesion.horaDesde));
    return filas.map((f)=>({
            ...f,
            horaDesde: f.horaDesde.slice(0, 5),
            horaHasta: f.horaHasta.slice(0, 5),
            minutos: f.minutos ?? 0
        }));
}
async function buscarPorId(deps, calls, id) {
    const [fila] = await deps.db.select({
        id: _schema.ausenciasSesion.id,
        ausenciaRaizId: _schema.ausenciasSesion.ausenciaRaizId,
        sesionClaseId: _schema.ausenciasSesion.sesionClaseId,
        registradoPorId: _schema.ausenciasSesion.registradoPorId,
        horaDesde: _schema.ausenciasSesion.horaDesde,
        horaHasta: _schema.ausenciasSesion.horaHasta,
        minutos: _schema.ausenciasSesion.minutos,
        motivo: _schema.ausenciasSesion.motivo,
        observacion: _schema.ausenciasSesion.observacion,
        descargo: _schema.ausenciasSesion.descargo,
        descargoEn: _schema.ausenciasSesion.descargoEn,
        version: _schema.ausenciasSesion.version,
        vigente: _schema.ausenciasSesion.vigente,
        motivoCambio: _schema.ausenciasSesion.motivoCambio,
        anulada: _schema.ausenciasSesion.anulada,
        anuladaPorId: _schema.ausenciasSesion.anuladaPorId,
        anuladaEn: _schema.ausenciasSesion.anuladaEn,
        motivoAnulacion: _schema.ausenciasSesion.motivoAnulacion,
        registradoEn: _schema.ausenciasSesion.registradoEn,
        registradorNombres: _schema.personas.nombres,
        registradorApellidoPaterno: _schema.personas.apellidoPaterno,
        registradorApellidoMaterno: _schema.personas.apellidoMaterno
    }).from(_schema.ausenciasSesion).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.ausenciasSesion.registradoPorId, _schema.usuarios.id)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.usuarios.personaId, _schema.personas.id)).where((0, _drizzleorm.eq)(_schema.ausenciasSesion.id, id)).limit(1);
    if (!fila) {
        return null;
    }
    const sesion = await calls.buscarSesionParaAusencia(fila.sesionClaseId);
    if (!sesion) {
        return null;
    }
    const fotos = await deps.db.select({
        id: _schema.evidenciasAusencia.id,
        ausenciaId: _schema.evidenciasAusencia.ausenciaId,
        archivoUrl: _schema.evidenciasAusencia.archivoUrl,
        tomadaEn: _schema.evidenciasAusencia.tomadaEn,
        orden: _schema.evidenciasAusencia.orden,
        vigente: _schema.evidenciasAusencia.vigente
    }).from(_schema.evidenciasAusencia).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.evidenciasAusencia.ausenciaId, id), (0, _drizzleorm.eq)(_schema.evidenciasAusencia.vigente, true))).orderBy((0, _drizzleorm.asc)(_schema.evidenciasAusencia.orden));
    const registradorMaterno = fila.registradorApellidoMaterno ? ` ${fila.registradorApellidoMaterno}` : "";
    const registradoPorNombre = `${fila.registradorNombres} ${fila.registradorApellidoPaterno}${registradorMaterno}`.trim();
    return {
        id: fila.id,
        ausenciaRaizId: fila.ausenciaRaizId,
        sesionClaseId: fila.sesionClaseId,
        registradoPorId: fila.registradoPorId,
        horaDesde: fila.horaDesde.slice(0, 5),
        horaHasta: fila.horaHasta.slice(0, 5),
        minutos: fila.minutos ?? 0,
        motivo: fila.motivo,
        observacion: fila.observacion,
        descargo: fila.descargo,
        descargoEn: fila.descargoEn,
        version: fila.version,
        vigente: fila.vigente,
        motivoCambio: fila.motivoCambio,
        anulada: fila.anulada,
        anuladaPorId: fila.anuladaPorId,
        anuladaEn: fila.anuladaEn,
        motivoAnulacion: fila.motivoAnulacion,
        registradoEn: fila.registradoEn,
        sesion,
        fotos,
        registradoPorNombre
    };
}
async function buscarVersionesDeRaiz(deps, calls, raizId) {
    const versiones = await deps.db.select({
        id: _schema.ausenciasSesion.id
    }).from(_schema.ausenciasSesion).where((0, _drizzleorm.or)((0, _drizzleorm.eq)(_schema.ausenciasSesion.ausenciaRaizId, raizId), (0, _drizzleorm.eq)(_schema.ausenciasSesion.id, raizId))).orderBy((0, _drizzleorm.desc)(_schema.ausenciasSesion.version));
    const resultados = [];
    for (const v of versiones){
        const detalle = await calls.buscarPorId(v.id);
        if (detalle) {
            resultados.push(detalle);
        }
    }
    return resultados;
}
async function crearAusenciaConFotos(deps, calls, datos, fotos) {
    const nuevoId = (0, _nodecrypto.randomUUID)();
    await deps.db.transaction(async (tx)=>{
        await tx.insert(_schema.ausenciasSesion).values({
            id: nuevoId,
            ausenciaRaizId: nuevoId,
            sesionClaseId: datos.sesionClaseId,
            registradoPorId: datos.registradoPorId,
            horaDesde: datos.horaDesde,
            horaHasta: datos.horaHasta,
            motivo: datos.motivo,
            observacion: datos.observacion ?? null,
            version: 1,
            vigente: true,
            anulada: false
        });
        if (fotos.length > 0) {
            await tx.insert(_schema.evidenciasAusencia).values(fotos.map((f, idx)=>({
                    id: (0, _nodecrypto.randomUUID)(),
                    ausenciaId: nuevoId,
                    archivoUrl: f.archivoUrl,
                    tomadaEn: f.tomadaEn ?? null,
                    orden: f.orden ?? idx + 1,
                    vigente: true
                })));
        }
    });
    const creada = await calls.buscarPorId(nuevoId);
    if (!creada) {
        throw new Error("No se pudo recuperar la ausencia recién creada.");
    }
    return creada;
}

//# sourceMappingURL=buscar-sesion.js.map