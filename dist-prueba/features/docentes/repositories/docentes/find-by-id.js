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
    get create () {
        return create;
    },
    get findAll () {
        return findAll;
    },
    get findByCodigo () {
        return findByCodigo;
    },
    get findById () {
        return findById;
    },
    get findByPersonaId () {
        return findByPersonaId;
    },
    get generarSiguienteCodigo () {
        return generarSiguienteCodigo;
    },
    get update () {
        return update;
    }
});
const _drizzleorm = require("drizzle-orm");
const _schema = require("../../../../core/database/schema");
const _utils = require("../../../../common/utils");
const CARGOS_ESTUDIANTE_APODERADO = [
    "Estudiante",
    "Apoderado(a)"
];
async function findById(id, ejecutor) {
    const payload = {
        id,
        limit: 1
    };
    const result = await ejecutor.execute((0, _drizzleorm.sql)`
      SELECT fn_consultar_docentes(${JSON.stringify(payload)}::jsonb) AS resultado
    `);
    const data = result.rows?.[0]?.resultado?.data ?? [];
    return data[0] ?? null;
}
async function findByCodigo(deps, codigo) {
    const payload = {
        codigo: codigo.trim(),
        limit: 1
    };
    const result = await deps.db.execute((0, _drizzleorm.sql)`
      SELECT fn_consultar_docentes(${JSON.stringify(payload)}::jsonb) AS resultado
    `);
    const data = result.rows?.[0]?.resultado?.data ?? [];
    return data[0] ?? null;
}
async function generarSiguienteCodigo(deps, fecha) {
    const fechaLima = new Intl.DateTimeFormat("en-CA", {
        timeZone: "America/Lima",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).format(fecha);
    const prefijo = fechaLima.replace(/-/g, "");
    const patron = `^${prefijo}[0-9]{6}$`;
    const rows = await deps.db.select({
        codigo: _schema.docentes.codigo
    }).from(_schema.docentes).where((0, _drizzleorm.sql)`${_schema.docentes.codigo} ~ ${patron}`);
    let maxCorrelativo = 0;
    for (const r of rows){
        const sufijo = Number(r.codigo.slice(8));
        if (Number.isFinite(sufijo) && sufijo > maxCorrelativo) {
            maxCorrelativo = sufijo;
        }
    }
    return `${prefijo}${String(maxCorrelativo + 1).padStart(6, "0")}`;
}
async function findByPersonaId(deps, personaId) {
    const payload = {
        personaId,
        limit: 1
    };
    const result = await deps.db.execute((0, _drizzleorm.sql)`
      SELECT fn_consultar_docentes(${JSON.stringify(payload)}::jsonb) AS resultado
    `);
    const data = result.rows?.[0]?.resultado?.data ?? [];
    return data[0] ?? null;
}
async function findAll(deps, query) {
    const limit = query?.limit && query.limit > 0 ? query.limit : 10;
    const decodedCursor = (0, _utils.decodeCursor)(query?.cursor);
    const payload = {
        search: query?.search?.trim() || null,
        tipoContrato: query?.tipoContrato || null,
        estado: query?.estado || null,
        cursorPaterno: decodedCursor?.apellidoPaterno ?? null,
        cursorMaterno: decodedCursor?.apellidoMaterno ?? null,
        cursorNombres: decodedCursor?.nombres ?? null,
        cursorId: decodedCursor?.id ?? null,
        limit
    };
    const result = await deps.db.execute((0, _drizzleorm.sql)`
      SELECT fn_consultar_docentes(${JSON.stringify(payload)}::jsonb) AS resultado
    `);
    const jsonResult = result.rows?.[0]?.resultado ?? {};
    const data = jsonResult.data ?? [];
    const hasMore = Boolean(jsonResult.hasMore);
    const nextCursor = hasMore && jsonResult.nextCursorId && jsonResult.nextCursorPaterno != null ? (0, _utils.encodeCursor)({
        apellidoPaterno: jsonResult.nextCursorPaterno,
        apellidoMaterno: jsonResult.nextCursorMaterno ?? "",
        nombres: jsonResult.nextCursorNombres ?? "",
        id: jsonResult.nextCursorId
    }) : null;
    return {
        data,
        nextCursor,
        hasMore,
        limit
    };
}
async function create(deps, calls, data) {
    return deps.db.transaction(async (tx)=>{
        // 1. Persona: reutilizar del padrón o insertar
        let personaId = data.dto.personaId;
        if (!personaId) {
            const p = data.dto.nuevaPersona;
            const [creada] = await tx.insert(_schema.personas).values({
                tipoDocumento: p.tipoDocumento,
                numeroDocumento: p.numeroDocumento.trim(),
                nombres: p.nombres.trim(),
                apellidoPaterno: p.apellidoPaterno.trim(),
                apellidoMaterno: p.apellidoMaterno?.trim() || null,
                sexo: p.sexo,
                fechaNacimiento: p.fechaNacimiento || null,
                direccion: p.direccion?.trim() || null,
                distrito: p.distrito?.trim() || null,
                telefono: p.telefono?.trim() || null,
                celular: p.celular?.trim() || null,
                correo: p.correo?.trim() || null,
                fotoUrl: p.fotoUrl?.trim() || null
            }).returning({
                id: _schema.personas.id
            });
            personaId = creada.id;
        }
        const codigoFinal = data.dto.codigo?.trim() || await calls.generarSiguienteCodigo();
        // 2. Ficha de Docente
        const [nuevoDocente] = await tx.insert(_schema.docentes).values({
            personaId,
            codigo: codigoFinal,
            especialidad: data.dto.especialidad?.trim() || null,
            tituloProfesional: data.dto.tituloProfesional?.trim() || null,
            tipoContrato: data.dto.tipoContrato,
            jornadaHoras: data.dto.jornadaHoras,
            fechaIngreso: data.dto.fechaIngreso,
            estado: "activo",
            firmaUrl: data.dto.firmaUrl?.trim() || null
        }).returning({
            id: _schema.docentes.id
        });
        // 3. Cargo: Docente de aula (o el indicado).
        // Si el cargo vigente es Estudiante o Apoderado(a), se reemplaza por el cargo docente.
        const [cargoActual] = await tx.select({
            id: _schema.personaCargos.id,
            cargoId: _schema.personaCargos.cargoId,
            nombre: _schema.cargos.nombre
        }).from(_schema.personaCargos).innerJoin(_schema.cargos, (0, _drizzleorm.eq)(_schema.personaCargos.cargoId, _schema.cargos.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.personaCargos.personaId, personaId), (0, _drizzleorm.eq)(_schema.personaCargos.vigente, true))).limit(1);
        if (cargoActual && CARGOS_ESTUDIANTE_APODERADO.includes(cargoActual.nombre)) {
            await tx.update(_schema.personaCargos).set({
                vigente: false,
                esPrincipal: false,
                fechaFin: (0, _drizzleorm.sql)`CURRENT_DATE`
            }).where((0, _drizzleorm.eq)(_schema.personaCargos.id, cargoActual.id));
        }
        if (!cargoActual || CARGOS_ESTUDIANTE_APODERADO.includes(cargoActual.nombre)) {
            await tx.insert(_schema.personaCargos).values({
                personaId,
                cargoId: data.cargoId,
                fechaInicio: (0, _drizzleorm.sql)`CURRENT_DATE`,
                esPrincipal: true,
                registradoPorId: data.actorId
            });
        }
        // 4. Cuenta y Rol:
        const [usuarioExistente] = await tx.select({
            id: _schema.usuarios.id
        }).from(_schema.usuarios).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuarios.personaId, personaId), (0, _drizzleorm.isNull)(_schema.usuarios.eliminadoEn))).limit(1);
        let usuarioId;
        if (usuarioExistente) {
            usuarioId = usuarioExistente.id;
            // Asignar el rol Docente si aún no lo tiene
            const [tieneRol] = await tx.select({
                id: _schema.usuarioRoles.id
            }).from(_schema.usuarioRoles).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuarioRoles.usuarioId, usuarioId), (0, _drizzleorm.eq)(_schema.usuarioRoles.rolId, data.rolId), (0, _drizzleorm.eq)(_schema.usuarioRoles.vigente, true))).limit(1);
            if (!tieneRol) {
                await tx.insert(_schema.usuarioRoles).values({
                    usuarioId,
                    rolId: data.rolId,
                    asignadoPorId: data.actorId
                });
            }
        } else {
            // Obtener numeroDocumento para nombreUsuario
            const [personaRow] = await tx.select({
                numeroDocumento: _schema.personas.numeroDocumento
            }).from(_schema.personas).where((0, _drizzleorm.eq)(_schema.personas.id, personaId)).limit(1);
            const [usuarioCreado] = await tx.insert(_schema.usuarios).values({
                personaId,
                rolId: data.rolId,
                nombreUsuario: personaRow.numeroDocumento.trim(),
                contrasenaHash: data.contrasenaHash,
                debeCambiarContrasena: true,
                estado: "activo"
            }).returning({
                id: _schema.usuarios.id
            });
            usuarioId = usuarioCreado.id;
            await tx.insert(_schema.usuarioRoles).values({
                usuarioId,
                rolId: data.rolId,
                asignadoPorId: data.actorId
            });
        }
        // 5. Credencial de Marcación
        const [credencialExistente] = await tx.select({
            id: _schema.credenciales.id
        }).from(_schema.credenciales).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.credenciales.personaId, personaId), (0, _drizzleorm.eq)(_schema.credenciales.activa, true))).limit(1);
        if (!credencialExistente) {
            await tx.insert(_schema.credenciales).values({
                personaId,
                codigo: data.codigoCredencial,
                pinHash: data.pinHash,
                activa: true
            });
        }
        // Buscar el docente recién creado dentro de la misma transacción (aún no confirmada)
        const docenteResponse = await calls.findById(nuevoDocente.id, tx);
        return {
            docente: docenteResponse,
            tempPassword: data.tempPassword || null,
            credencial: {
                codigo: data.codigoCredencial,
                pin: data.pinPlano
            }
        };
    });
}
async function update(deps, calls, id, dto) {
    const values = {};
    if (dto.especialidad !== undefined) values.especialidad = dto.especialidad?.trim() || null;
    if (dto.tituloProfesional !== undefined) values.tituloProfesional = dto.tituloProfesional?.trim() || null;
    if (dto.tipoContrato !== undefined) values.tipoContrato = dto.tipoContrato;
    if (dto.jornadaHoras !== undefined) values.jornadaHoras = dto.jornadaHoras;
    if (dto.fechaIngreso !== undefined) values.fechaIngreso = dto.fechaIngreso;
    if (dto.fechaCese !== undefined) values.fechaCese = dto.fechaCese || null;
    if (dto.estado !== undefined) values.estado = dto.estado;
    if (dto.firmaUrl !== undefined) values.firmaUrl = dto.firmaUrl?.trim() || null;
    values.actualizadoEn = (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`;
    await deps.db.update(_schema.docentes).set(values).where((0, _drizzleorm.eq)(_schema.docentes.id, id));
    return calls.findById(id);
}

//# sourceMappingURL=find-by-id.js.map