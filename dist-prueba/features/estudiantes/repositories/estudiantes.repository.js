"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "EstudiantesRepository", {
    enumerable: true,
    get: function() {
        return EstudiantesRepository;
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
let EstudiantesRepository = class EstudiantesRepository {
    async findById(id) {
        const payload = {
            id,
            limit: 1
        };
        const result = await this.db.execute((0, _drizzleorm.sql)`
      SELECT fn_consultar_estudiantes(${JSON.stringify(payload)}::jsonb) AS resultado
    `);
        const data = result.rows?.[0]?.resultado?.data ?? [];
        return data[0] ?? null;
    }
    async findByCodigo(codigo) {
        const payload = {
            codigo: codigo.trim(),
            limit: 1
        };
        const result = await this.db.execute((0, _drizzleorm.sql)`
      SELECT fn_consultar_estudiantes(${JSON.stringify(payload)}::jsonb) AS resultado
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
      SELECT fn_consultar_estudiantes(${JSON.stringify(payload)}::jsonb) AS resultado
    `);
        const data = result.rows?.[0]?.resultado?.data ?? [];
        return data[0] ?? null;
    }
    async findAll(query) {
        const limit = query?.limit && query.limit > 0 ? query.limit : 10;
        const decodedCursor = (0, _utils.decodeCursor)(query?.cursor);
        const payload = {
            search: query?.search?.trim() || null,
            estado: query?.estado || null,
            cursorPaterno: decodedCursor?.apellidoPaterno ?? null,
            cursorMaterno: decodedCursor?.apellidoMaterno ?? null,
            cursorNombres: decodedCursor?.nombres ?? null,
            cursorId: decodedCursor?.id ?? null,
            limit
        };
        const result = await this.db.execute((0, _drizzleorm.sql)`
      SELECT fn_consultar_estudiantes(${JSON.stringify(payload)}::jsonb) AS resultado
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
            // 2. Ficha de Estudiante
            const estadoInicial = data.dto.estado ?? "activo";
            const esActivo = estadoInicial === "activo";
            const [nuevoEstudiante] = await tx.insert(_schema.estudiantes).values({
                personaId,
                codigo: data.dto.codigo.trim(),
                fechaIngreso: data.dto.fechaIngreso,
                lenguaMaterna: data.dto.lenguaMaterna?.trim() || null,
                religion: data.dto.religion?.trim() || null,
                tieneDiscapacidad: data.dto.tieneDiscapacidad ?? false,
                detalleDiscapacidad: data.dto.tieneDiscapacidad ? data.dto.detalleDiscapacidad?.trim() || null : null,
                grupoSanguineo: data.dto.grupoSanguineo?.trim() || null,
                alergias: data.dto.alergias?.trim() || null,
                condicionesMedicas: data.dto.condicionesMedicas?.trim() || null,
                seguroSalud: data.dto.seguroSalud?.trim() || null,
                estado: estadoInicial
            }).returning({
                id: _schema.estudiantes.id
            });
            // 3. Cargo: Estudiante (solo si no tiene cargo vigente)
            const [cargoActual] = await tx.select({
                id: _schema.personaCargos.id,
                cargoId: _schema.personaCargos.cargoId,
                nombre: _schema.cargos.nombre
            }).from(_schema.personaCargos).innerJoin(_schema.cargos, (0, _drizzleorm.eq)(_schema.personaCargos.cargoId, _schema.cargos.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.personaCargos.personaId, personaId), (0, _drizzleorm.eq)(_schema.personaCargos.vigente, true))).limit(1);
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
            // Usuario = Código SIAGIE, Rol = Estudiante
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
                    nombreUsuario: data.dto.codigo.trim(),
                    contrasenaHash: data.contrasenaHash,
                    debeCambiarContrasena: true,
                    estado: esActivo ? "activo" : "inactivo"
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
            // 5. Credencial de Marcación (solo para estudiantes activos; los históricos no requieren carné)
            if (esActivo) {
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
            }
            // Consultar el estudiante creado mediante fn_consultar_estudiantes
            const payload = {
                id: nuevoEstudiante.id,
                limit: 1
            };
            const res = await tx.execute((0, _drizzleorm.sql)`
        SELECT fn_consultar_estudiantes(${JSON.stringify(payload)}::jsonb) AS resultado
      `);
            const estudianteDto = res.rows?.[0]?.resultado?.data?.[0];
            if (!estudianteDto) {
                throw new Error("No se pudo recuperar el estudiante recién creado.");
            }
            return {
                estudiante: estudianteDto,
                tempPassword: data.tempPassword ?? null,
                credencial: {
                    codigo: data.codigoCredencial,
                    pin: data.pinPlano
                }
            };
        });
    }
    async update(id, dto) {
        const payload = {
            id
        };
        if (dto.fechaIngreso !== undefined) payload.fechaIngreso = dto.fechaIngreso;
        if (dto.lenguaMaterna !== undefined) payload.lenguaMaterna = dto.lenguaMaterna.trim() || null;
        if (dto.religion !== undefined) payload.religion = dto.religion.trim() || null;
        if (dto.tieneDiscapacidad !== undefined) payload.tieneDiscapacidad = dto.tieneDiscapacidad;
        if (dto.detalleDiscapacidad !== undefined) {
            payload.detalleDiscapacidad = dto.detalleDiscapacidad.trim() || null;
        }
        if (dto.grupoSanguineo !== undefined) payload.grupoSanguineo = dto.grupoSanguineo.trim() || null;
        if (dto.alergias !== undefined) payload.alergias = dto.alergias.trim() || null;
        if (dto.condicionesMedicas !== undefined) {
            payload.condicionesMedicas = dto.condicionesMedicas.trim() || null;
        }
        if (dto.seguroSalud !== undefined) payload.seguroSalud = dto.seguroSalud.trim() || null;
        if (dto.estado !== undefined) payload.estado = dto.estado;
        const result = await this.db.execute((0, _drizzleorm.sql)`
      SELECT fn_actualizar_estudiante(${JSON.stringify(payload)}::jsonb) AS resultado
    `);
        return result.rows?.[0]?.resultado ?? null;
    }
    async delete(id, _actorId) {
        const result = await this.db.update(_schema.estudiantes).set({
            eliminadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.estudiantes.id, id), (0, _drizzleorm.isNull)(_schema.estudiantes.eliminadoEn))).returning({
            id: _schema.estudiantes.id
        });
        return result.length > 0;
    }
    /** Matrículas vigentes (estado 'matriculado') del estudiante, en cualquier año. */ async contarMatriculasActivas(estudianteId) {
        const result = await this.db.execute((0, _drizzleorm.sql)`
      SELECT COUNT(*)::int AS total
      FROM matriculas
      WHERE estudiante_id = ${estudianteId} AND estado = 'matriculado'
    `);
        return Number(result.rows?.[0]?.total ?? 0);
    }
    /** Cambia el estado de la ficha (baja lógica 'retirado' o reactivación 'activo'). */ async cambiarEstado(id, estado) {
        const [fila] = await this.db.update(_schema.estudiantes).set({
            estado,
            actualizadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.estudiantes.id, id), (0, _drizzleorm.isNull)(_schema.estudiantes.eliminadoEn))).returning({
            id: _schema.estudiantes.id
        });
        return fila ? this.findById(id) : null;
    }
    async obtenerResumen(query) {
        const condiciones = [
            (0, _drizzleorm.isNull)(_schema.estudiantes.eliminadoEn)
        ];
        if (query?.search && query.search.trim().length > 0) {
            const patron = `%${query.search.trim()}%`;
            condiciones.push((0, _drizzleorm.sql)`(
          ${_schema.personas.nombres} ILIKE ${patron}
          OR ${_schema.personas.apellidoPaterno} ILIKE ${patron}
          OR ${_schema.personas.apellidoMaterno} ILIKE ${patron}
          OR fn_nombre_coincide(${_schema.personas.apellidoPaterno}, ${_schema.personas.apellidoMaterno}, ${_schema.personas.nombres}, ${query.search})
          OR ${_schema.personas.numeroDocumento} ILIKE ${patron}
          OR ${_schema.estudiantes.codigo} ILIKE ${patron}
        )`);
        }
        const [row] = await this.db.select({
            total: (0, _drizzleorm.sql)`COUNT(*)::int`,
            activos: (0, _drizzleorm.sql)`COUNT(*) FILTER (WHERE ${_schema.estudiantes.estado} = 'activo')::int`,
            trasladados: (0, _drizzleorm.sql)`COUNT(*) FILTER (WHERE ${_schema.estudiantes.estado} = 'trasladado')::int`,
            retirados: (0, _drizzleorm.sql)`COUNT(*) FILTER (WHERE ${_schema.estudiantes.estado} = 'retirado')::int`,
            egresados: (0, _drizzleorm.sql)`COUNT(*) FILTER (WHERE ${_schema.estudiantes.estado} = 'egresado')::int`
        }).from(_schema.estudiantes).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.estudiantes.personaId, _schema.personas.id)).where((0, _drizzleorm.and)(...condiciones));
        return {
            total: Number(row?.total ?? 0),
            activos: Number(row?.activos ?? 0),
            trasladados: Number(row?.trasladados ?? 0),
            retirados: Number(row?.retirados ?? 0),
            egresados: Number(row?.egresados ?? 0)
        };
    }
    constructor(db){
        this.db = db;
    }
};
EstudiantesRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], EstudiantesRepository);

//# sourceMappingURL=estudiantes.repository.js.map