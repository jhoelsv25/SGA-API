"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ApoderadosRepository", {
    enumerable: true,
    get: function() {
        return ApoderadosRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
const _utils = require("../../../common/utils");
function _ts_decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") {
        r = Reflect.decorate(decorators, target, key, desc);
    } else {
        for(var i = decorators.length - 1; i >= 0; i--){
            if (d = decorators[i]) {
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
            }
        }
    }
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function _ts_metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") {
        return Reflect.metadata(metadataKey, metadataValue);
    }
}
function _ts_param(paramIndex, decorator) {
    return function(target, key) {
        decorator(target, key, paramIndex);
    };
}
let ApoderadosRepository = class ApoderadosRepository {
    async findById(id) {
        const payload = {
            id,
            limit: 1
        };
        const result = await this.db.execute((0, _drizzleorm.sql)`
      SELECT fn_consultar_apoderados(${JSON.stringify(payload)}::jsonb) AS resultado
    `);
        const data = result.rows?.[0]?.resultado?.data ?? [];
        return data[0] ?? null;
    }
    async findByPersonaId(personaId) {
        const payload = {
            personaId,
            limit: 1
        };
        const result = await this.db.execute((0, _drizzleorm.sql)`
      SELECT fn_consultar_apoderados(${JSON.stringify(payload)}::jsonb) AS resultado
    `);
        const data = result.rows?.[0]?.resultado?.data ?? [];
        return data[0] ?? null;
    }
    async findByEstudianteId(estudianteId) {
        const payload = {
            estudianteId,
            limit: 50
        };
        const result = await this.db.execute((0, _drizzleorm.sql)`
      SELECT fn_consultar_apoderados(${JSON.stringify(payload)}::jsonb) AS resultado
    `);
        return result.rows?.[0]?.resultado?.data ?? [];
    }
    async findEstudiantesByApoderadoPersonaId(apoderadoPersonaId) {
        const filas = await this.db.select({
            estudianteId: _schema.estudiantes.id,
            personaId: _schema.personas.id,
            apellidoPaterno: _schema.personas.apellidoPaterno,
            apellidoMaterno: _schema.personas.apellidoMaterno,
            nombres: _schema.personas.nombres,
            parentesco: _schema.estudianteApoderados.parentesco,
            seccionId: _schema.secciones.id,
            seccionNombre: _schema.secciones.nombre
        }).from(_schema.estudianteApoderados).innerJoin(_schema.apoderados, (0, _drizzleorm.eq)(_schema.estudianteApoderados.apoderadoId, _schema.apoderados.id)).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.estudianteApoderados.estudianteId, _schema.estudiantes.id)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.estudiantes.personaId, _schema.personas.id)).leftJoin(_schema.matriculas, (0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.estudianteId, _schema.estudiantes.id), (0, _drizzleorm.eq)(_schema.matriculas.estado, "matriculado"))).leftJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.secciones.id, _schema.matriculas.seccionId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.apoderados.personaId, apoderadoPersonaId), (0, _drizzleorm.isNull)(_schema.personas.eliminadoEn))).orderBy((0, _drizzleorm.desc)(_schema.estudianteApoderados.esPrincipal), _schema.personas.apellidoPaterno);
        return filas.map((fila)=>({
                estudianteId: fila.estudianteId,
                personaId: fila.personaId,
                nombreCompleto: `${fila.apellidoPaterno} ${fila.apellidoMaterno} ${fila.nombres}`.trim(),
                parentesco: fila.parentesco,
                seccionId: fila.seccionId ?? null,
                seccionNombre: fila.seccionNombre ?? null
            }));
    }
    async findAll(query) {
        const limit = query?.limit && query.limit > 0 ? query.limit : 10;
        const decodedCursor = (0, _utils.decodeCursor)(query?.cursor);
        const payload = {
            search: query?.search?.trim() || null,
            estudianteId: query?.estudianteId || null,
            gradoInstruccion: query?.gradoInstruccion || null,
            cursorPaterno: decodedCursor?.apellidoPaterno ?? null,
            cursorMaterno: decodedCursor?.apellidoMaterno ?? null,
            cursorNombres: decodedCursor?.nombres ?? null,
            cursorId: decodedCursor?.id ?? null,
            limit
        };
        const result = await this.db.execute((0, _drizzleorm.sql)`
      SELECT fn_consultar_apoderados(${JSON.stringify(payload)}::jsonb) AS resultado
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
    async create(data) {
        return this.db.transaction(async (tx)=>{
            // 1. Persona: reutilizar del padrón o insertar
            let personaId = data.dto.personaId;
            let numeroDocumento;
            if (!personaId) {
                const p = data.dto.nuevaPersona;
                numeroDocumento = p.numeroDocumento.trim();
                const [creada] = await tx.insert(_schema.personas).values({
                    tipoDocumento: p.tipoDocumento,
                    numeroDocumento,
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
            } else {
                const [existente] = await tx.select({
                    numeroDocumento: _schema.personas.numeroDocumento
                }).from(_schema.personas).where((0, _drizzleorm.eq)(_schema.personas.id, personaId)).limit(1);
                numeroDocumento = existente?.numeroDocumento ?? "";
            }
            // 2. Ficha de Apoderado
            const [nuevoApoderado] = await tx.insert(_schema.apoderados).values({
                personaId,
                ocupacion: data.dto.ocupacion?.trim() || null,
                centroLaboral: data.dto.centroLaboral?.trim() || null,
                telefonoLaboral: data.dto.telefonoLaboral?.trim() || null,
                gradoInstruccion: data.dto.gradoInstruccion || null
            }).returning({
                id: _schema.apoderados.id
            });
            // 3. Cargo: Apoderado(a) (solo si no tiene cargo vigente)
            const [cargoActual] = await tx.select({
                id: _schema.personaCargos.id
            }).from(_schema.personaCargos).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.personaCargos.personaId, personaId), (0, _drizzleorm.eq)(_schema.personaCargos.vigente, true))).limit(1);
            if (!cargoActual) {
                await tx.insert(_schema.personaCargos).values({
                    personaId,
                    cargoId: data.cargoId,
                    fechaInicio: (0, _drizzleorm.sql)`CURRENT_DATE`,
                    esPrincipal: true,
                    registradoPorId: data.actorId
                });
            }
            // 4. Cuenta y Rol:
            // Usuario = DNI/Documento, Rol = Apoderado
            const [usuarioExistente] = await tx.select({
                id: _schema.usuarios.id
            }).from(_schema.usuarios).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.usuarios.personaId, personaId), (0, _drizzleorm.isNull)(_schema.usuarios.eliminadoEn))).limit(1);
            let usuarioId;
            if (usuarioExistente) {
                usuarioId = usuarioExistente.id;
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
                const [usuarioCreado] = await tx.insert(_schema.usuarios).values({
                    personaId,
                    rolId: data.rolId,
                    nombreUsuario: numeroDocumento,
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
            // 5. Vínculo familiar inmediato si se proporcionó estudianteId
            let vinculoDto = null;
            if (data.dto.estudianteId && data.dto.parentesco) {
                const vinculoPayload = {
                    estudianteId: data.dto.estudianteId,
                    apoderadoId: nuevoApoderado.id,
                    parentesco: data.dto.parentesco,
                    esPrincipal: data.dto.esPrincipal ?? false,
                    viveConEstudiante: data.dto.viveConEstudiante ?? false,
                    autorizadoRecoger: data.dto.autorizadoRecoger ?? false,
                    contactoEmergencia: data.dto.contactoEmergencia ?? false
                };
                const vinculoRes = await tx.execute((0, _drizzleorm.sql)`
          SELECT fn_vincular_estudiante_apoderado(${JSON.stringify(vinculoPayload)}::jsonb) AS resultado
        `);
                vinculoDto = vinculoRes.rows?.[0]?.resultado ?? null;
            }
            // 6. Consultar la ficha completa creada
            const payload = {
                id: nuevoApoderado.id,
                limit: 1
            };
            const res = await tx.execute((0, _drizzleorm.sql)`
        SELECT fn_consultar_apoderados(${JSON.stringify(payload)}::jsonb) AS resultado
      `);
            const apoderadoDto = res.rows?.[0]?.resultado?.data?.[0];
            if (!apoderadoDto) {
                throw new Error("No se pudo recuperar el apoderado recién creado.");
            }
            return {
                apoderado: apoderadoDto,
                tempPassword: data.tempPassword ?? null,
                vinculo: vinculoDto
            };
        });
    }
    async update(id, dto) {
        const payload = {
            id
        };
        if (dto.ocupacion !== undefined) payload.ocupacion = dto.ocupacion.trim() || null;
        if (dto.centroLaboral !== undefined) payload.centroLaboral = dto.centroLaboral.trim() || null;
        if (dto.telefonoLaboral !== undefined) payload.telefonoLaboral = dto.telefonoLaboral.trim() || null;
        if (dto.gradoInstruccion !== undefined) payload.gradoInstruccion = dto.gradoInstruccion;
        const result = await this.db.execute((0, _drizzleorm.sql)`
      SELECT fn_actualizar_apoderado(${JSON.stringify(payload)}::jsonb) AS resultado
    `);
        return result.rows?.[0]?.resultado ?? null;
    }
    async delete(id, _actorId) {
        const result = await this.db.update(_schema.apoderados).set({
            eliminadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.apoderados.id, id), (0, _drizzleorm.isNull)(_schema.apoderados.eliminadoEn))).returning({
            id: _schema.apoderados.id
        });
        return result.length > 0;
    }
    async vincularEstudiante(dto) {
        const payload = {
            estudianteId: dto.estudianteId,
            apoderadoId: dto.apoderadoId,
            parentesco: dto.parentesco,
            esPrincipal: dto.esPrincipal ?? false,
            viveConEstudiante: dto.viveConEstudiante ?? false,
            autorizadoRecoger: dto.autorizadoRecoger ?? false,
            contactoEmergencia: dto.contactoEmergencia ?? false
        };
        const result = await this.db.execute((0, _drizzleorm.sql)`
      SELECT fn_vincular_estudiante_apoderado(${JSON.stringify(payload)}::jsonb) AS resultado
    `);
        const vinculo = result.rows?.[0]?.resultado;
        if (!vinculo) {
            throw new Error("No se pudo registrar el vínculo familiar.");
        }
        return vinculo;
    }
    async desvincularEstudiante(estudianteId, apoderadoId) {
        const payload = {
            estudianteId,
            apoderadoId
        };
        const result = await this.db.execute((0, _drizzleorm.sql)`
      SELECT fn_desvincular_estudiante_apoderado(${JSON.stringify(payload)}::jsonb) AS resultado
    `);
        return Boolean(result.rows?.[0]?.resultado?.success);
    }
    async getVinculo(estudianteId, apoderadoId) {
        const [row] = await this.db.select().from(_schema.estudianteApoderados).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.estudianteApoderados.estudianteId, estudianteId), (0, _drizzleorm.eq)(_schema.estudianteApoderados.apoderadoId, apoderadoId))).limit(1);
        if (!row) return null;
        return {
            estudianteId: row.estudianteId,
            apoderadoId: row.apoderadoId,
            parentesco: row.parentesco,
            esPrincipal: row.esPrincipal,
            viveConEstudiante: row.viveConEstudiante,
            autorizadoRecoger: row.autorizadoRecoger,
            contactoEmergencia: row.contactoEmergencia,
            creadoEn: row.creadoEn
        };
    }
    async obtenerResumen(query) {
        const condiciones = [
            (0, _drizzleorm.isNull)(_schema.apoderados.eliminadoEn),
            (0, _drizzleorm.isNull)(_schema.personas.eliminadoEn)
        ];
        if (query?.gradoInstruccion) {
            condiciones.push((0, _drizzleorm.eq)(_schema.apoderados.gradoInstruccion, query.gradoInstruccion));
        }
        if (query?.estudianteId) {
            condiciones.push((0, _drizzleorm.sql)`EXISTS (
          SELECT 1 FROM estudiante_apoderados ea
          WHERE ea.apoderado_id = ${_schema.apoderados.id}
            AND ea.estudiante_id = ${query.estudianteId}::uuid
        )`);
        }
        if (query?.search && query.search.trim().length > 0) {
            const patron = `%${query.search.trim()}%`;
            condiciones.push((0, _drizzleorm.sql)`(
          ${_schema.personas.nombres} ILIKE ${patron}
          OR ${_schema.personas.apellidoPaterno} ILIKE ${patron}
          OR ${_schema.personas.apellidoMaterno} ILIKE ${patron}
          OR fn_nombre_coincide(${_schema.personas.apellidoPaterno}, ${_schema.personas.apellidoMaterno}, ${_schema.personas.nombres}, ${query.search})
          OR ${_schema.personas.numeroDocumento} ILIKE ${patron}
          OR ${_schema.personas.celular} ILIKE ${patron}
          OR ${_schema.personas.telefono} ILIKE ${patron}
          OR ${_schema.apoderados.ocupacion} ILIKE ${patron}
        )`);
        }
        const [row] = await this.db.select({
            total: (0, _drizzleorm.sql)`COUNT(*)::int`,
            conEstudiantes: (0, _drizzleorm.sql)`COUNT(*) FILTER (WHERE EXISTS (
          SELECT 1 FROM estudiante_apoderados ea WHERE ea.apoderado_id = ${_schema.apoderados.id}
        ))::int`,
            principales: (0, _drizzleorm.sql)`COUNT(*) FILTER (WHERE EXISTS (
          SELECT 1 FROM estudiante_apoderados ea WHERE ea.apoderado_id = ${_schema.apoderados.id} AND ea.es_principal = true
        ))::int`,
            conCuenta: (0, _drizzleorm.sql)`COUNT(*) FILTER (WHERE EXISTS (
          SELECT 1 FROM usuarios u WHERE u.persona_id = ${_schema.apoderados.personaId} AND u.eliminado_en IS NULL
        ))::int`
        }).from(_schema.apoderados).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.apoderados.personaId, _schema.personas.id)).where((0, _drizzleorm.and)(...condiciones));
        return {
            total: Number(row?.total ?? 0),
            conEstudiantes: Number(row?.conEstudiantes ?? 0),
            principales: Number(row?.principales ?? 0),
            conCuenta: Number(row?.conCuenta ?? 0)
        };
    }
    constructor(db){
        this.db = db;
    }
};
ApoderadosRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], ApoderadosRepository);

//# sourceMappingURL=apoderados.repository.js.map