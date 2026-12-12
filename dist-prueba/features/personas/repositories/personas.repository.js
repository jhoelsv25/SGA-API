"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "PersonasRepository", {
    enumerable: true,
    get: function() {
        return PersonasRepository;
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
let PersonasRepository = class PersonasRepository {
    async findAll(query) {
        const limit = query?.limit && query.limit > 0 ? query.limit : 10;
        const decodedCursor = (0, _utils.decodeCursor)(query?.cursor);
        const payload = {
            search: query?.search?.trim() || null,
            tipoDocumento: query?.tipoDocumento || null,
            esProvisional: query?.esProvisional ?? null,
            cursorPaterno: decodedCursor?.apellidoPaterno ?? null,
            cursorMaterno: decodedCursor?.apellidoMaterno ?? null,
            cursorNombres: decodedCursor?.nombres ?? null,
            cursorId: decodedCursor?.id ?? null,
            limit
        };
        const result = await this.db.execute((0, _drizzleorm.sql)`
      SELECT fn_consultar_personas(${JSON.stringify(payload)}::jsonb) AS resultado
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
    async findById(id) {
        const payload = {
            id,
            limit: 1
        };
        const result = await this.db.execute((0, _drizzleorm.sql)`
      SELECT fn_consultar_personas(${JSON.stringify(payload)}::jsonb) AS resultado
    `);
        const data = result.rows?.[0]?.resultado?.data ?? [];
        return data[0] ?? null;
    }
    async findByDocumento(tipoDocumento, numeroDocumento, excludeId) {
        const payload = {
            tipoDocumento,
            numeroDocumento: numeroDocumento.trim(),
            limit: 1
        };
        const result = await this.db.execute((0, _drizzleorm.sql)`
      SELECT fn_consultar_personas(${JSON.stringify(payload)}::jsonb) AS resultado
    `);
        const data = result.rows?.[0]?.resultado?.data ?? [];
        const found = data[0] ?? null;
        if (found && excludeId && found.id === excludeId) {
            return null;
        }
        return found;
    }
    async findByCorreo(correo, excludeId) {
        const conditions = [
            (0, _drizzleorm.ilike)(_schema.personas.correo, correo.trim()),
            (0, _drizzleorm.isNull)(_schema.personas.eliminadoEn)
        ];
        if (excludeId) {
            conditions.push((0, _drizzleorm.sql)`${_schema.personas.id} <> ${excludeId}`);
        }
        const [row] = await this.db.select({
            id: _schema.personas.id
        }).from(_schema.personas).where((0, _drizzleorm.and)(...conditions));
        if (!row) return null;
        return this.findById(row.id);
    }
    async search(queryDto) {
        const term = queryDto.search?.trim();
        if (!term) return [];
        const payload = {
            search: term,
            tipoDocumento: queryDto.tipoDocumento || null,
            limit: queryDto.limit || 10
        };
        const result = await this.db.execute((0, _drizzleorm.sql)`
      SELECT fn_consultar_personas(${JSON.stringify(payload)}::jsonb) AS resultado
    `);
        return result.rows?.[0]?.resultado?.data ?? [];
    }
    async create(dto) {
        const payload = {
            tipoDocumento: dto.tipoDocumento,
            numeroDocumento: dto.numeroDocumento.trim(),
            nombres: dto.nombres.trim(),
            apellidoPaterno: dto.apellidoPaterno.trim(),
            apellidoMaterno: dto.apellidoMaterno?.trim() || null,
            sexo: dto.sexo,
            fechaNacimiento: dto.fechaNacimiento || null,
            direccion: dto.direccion?.trim() || null,
            distrito: dto.distrito?.trim() || null,
            telefono: dto.telefono?.trim() || null,
            celular: dto.celular?.trim() || null,
            correo: dto.correo?.trim() || null,
            fotoUrl: dto.fotoUrl?.trim() || null
        };
        const result = await this.db.execute((0, _drizzleorm.sql)`
      SELECT fn_crear_persona(${JSON.stringify(payload)}::jsonb) AS resultado
    `);
        return result.rows?.[0]?.resultado;
    }
    async update(id, dto) {
        const payload = {
            id
        };
        if (dto.tipoDocumento !== undefined) payload.tipoDocumento = dto.tipoDocumento;
        if (dto.numeroDocumento !== undefined) payload.numeroDocumento = dto.numeroDocumento.trim();
        if (dto.nombres !== undefined) payload.nombres = dto.nombres.trim();
        if (dto.apellidoPaterno !== undefined) payload.apellidoPaterno = dto.apellidoPaterno.trim();
        if (dto.apellidoMaterno !== undefined) payload.apellidoMaterno = dto.apellidoMaterno?.trim() || null;
        if (dto.sexo !== undefined) payload.sexo = dto.sexo;
        if (dto.fechaNacimiento !== undefined) payload.fechaNacimiento = dto.fechaNacimiento || null;
        if (dto.direccion !== undefined) payload.direccion = dto.direccion?.trim() || null;
        if (dto.distrito !== undefined) payload.distrito = dto.distrito?.trim() || null;
        if (dto.telefono !== undefined) payload.telefono = dto.telefono?.trim() || null;
        if (dto.celular !== undefined) payload.celular = dto.celular?.trim() || null;
        if (dto.correo !== undefined) payload.correo = dto.correo?.trim() || null;
        if (dto.fotoUrl !== undefined) payload.fotoUrl = dto.fotoUrl?.trim() || null;
        const result = await this.db.execute((0, _drizzleorm.sql)`
      SELECT fn_actualizar_persona(${JSON.stringify(payload)}::jsonb) AS resultado
    `);
        return result.rows?.[0]?.resultado ?? null;
    }
    async softDelete(id) {
        const [result] = await this.db.update(_schema.personas).set({
            eliminadoEn: (0, _drizzleorm.sql)`CURRENT_TIMESTAMP`
        }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.personas.id, id), (0, _drizzleorm.isNull)(_schema.personas.eliminadoEn))).returning({
            id: _schema.personas.id
        });
        return Boolean(result);
    }
    async hasActiveRelations(id) {
        const persona = await this.findById(id);
        const details = persona?.fichas ?? {
            esDocente: false,
            esEstudiante: false,
            esApoderado: false,
            tieneUsuario: false
        };
        const hasRelations = details.esDocente || details.esEstudiante || details.esApoderado || details.tieneUsuario;
        return {
            hasRelations,
            details
        };
    }
    async findHistorialCritico(personaId) {
        const rows = await this.db.select({
            id: _schema.bitacoraAuditoria.id,
            usuarioId: _schema.bitacoraAuditoria.usuarioId,
            usuarioNombre: _schema.usuarios.nombreUsuario,
            accion: _schema.bitacoraAuditoria.accion,
            tabla: _schema.bitacoraAuditoria.tabla,
            registroId: _schema.bitacoraAuditoria.registroId,
            valorAnterior: _schema.bitacoraAuditoria.valorAnterior,
            valorNuevo: _schema.bitacoraAuditoria.valorNuevo,
            direccionIp: _schema.bitacoraAuditoria.direccionIp,
            registradoEn: _schema.bitacoraAuditoria.registradoEn
        }).from(_schema.bitacoraAuditoria).leftJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.bitacoraAuditoria.usuarioId, _schema.usuarios.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.bitacoraAuditoria.tabla, "personas"), (0, _drizzleorm.eq)(_schema.bitacoraAuditoria.registroId, personaId), (0, _drizzleorm.eq)(_schema.bitacoraAuditoria.accion, "actualizar"))).orderBy((0, _drizzleorm.desc)(_schema.bitacoraAuditoria.registradoEn)).limit(50);
        return rows.map((r)=>{
            const valorAnt = r.valorAnterior && typeof r.valorAnterior === "object" ? r.valorAnterior : {};
            const valorNue = r.valorNuevo && typeof r.valorNuevo === "object" ? r.valorNuevo : {};
            const rawMotivo = valorNue.motivo;
            const motivo = typeof rawMotivo === "string" && rawMotivo.trim().length > 0 ? rawMotivo.trim() : "Corrección registrada";
            const camposModificados = [];
            for (const [key, valNuevo] of Object.entries(valorNue)){
                if (key === "motivo") continue;
                const valAnterior = valorAnt[key];
                if (valNuevo !== valAnterior) {
                    camposModificados.push({
                        campo: key,
                        valorAnterior: valAnterior ?? null,
                        valorNuevo: valNuevo ?? null
                    });
                }
            }
            return {
                id: r.id,
                fechaHora: r.registradoEn ? new Date(r.registradoEn).toISOString() : new Date().toISOString(),
                usuarioNombre: r.usuarioNombre ?? null,
                motivo,
                camposModificados,
                direccionIp: r.direccionIp ?? null
            };
        });
    }
    async findCargoVigente(personaId) {
        const [row] = await this.db.select({
            id: _schema.personaCargos.id,
            cargoId: _schema.personaCargos.cargoId
        }).from(_schema.personaCargos).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.personaCargos.personaId, personaId), (0, _drizzleorm.eq)(_schema.personaCargos.vigente, true))).limit(1);
        return row ?? null;
    }
    async changeCargo(personaId, nuevoCargoId, fechaInicio, actorId) {
        await this.db.transaction(async (tx)=>{
            await tx.update(_schema.personaCargos).set({
                vigente: false,
                // GREATEST evita violar el CHECK fecha_fin >= fecha_inicio cuando el
                // cargo anterior empezó el mismo día (fechaInicio - 1 día quedaría antes).
                fechaFin: (0, _drizzleorm.sql)`GREATEST(${_schema.personaCargos.fechaInicio}, ${fechaInicio}::date - interval '1 day')`
            }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.personaCargos.personaId, personaId), (0, _drizzleorm.eq)(_schema.personaCargos.vigente, true)));
            await tx.insert(_schema.personaCargos).values({
                personaId,
                cargoId: nuevoCargoId,
                fechaInicio,
                esPrincipal: true,
                registradoPorId: actorId
            });
        });
    }
    async obtenerResumen(query) {
        const tipoDoc = query?.tipoDocumento?.trim() || null;
        const search = query?.search?.trim() || null;
        const pattern = search ? `%${search}%` : null;
        const esProvisional = query?.esProvisional ?? null;
        const result = await this.db.execute((0, _drizzleorm.sql)`
      WITH base AS (
        SELECT
          p.id,
          (
            EXISTS (SELECT 1 FROM docentes d WHERE d.persona_id = p.id AND d.eliminado_en IS NULL)
            OR EXISTS (SELECT 1 FROM estudiantes e WHERE e.persona_id = p.id AND e.eliminado_en IS NULL)
            OR EXISTS (SELECT 1 FROM apoderados a WHERE a.persona_id = p.id AND a.eliminado_en IS NULL)
          ) AS tiene_ficha,
          EXISTS (SELECT 1 FROM usuarios u WHERE u.persona_id = p.id AND u.eliminado_en IS NULL) AS tiene_usuario
        FROM personas p
        WHERE p.eliminado_en IS NULL
          AND (${tipoDoc}::text IS NULL OR p.tipo_documento = ${tipoDoc})
          AND (
            ${pattern}::text IS NULL
            OR p.numero_documento ILIKE ${pattern}
            OR p.nombres ILIKE ${pattern}
            OR p.apellido_paterno ILIKE ${pattern}
            OR p.apellido_materno ILIKE ${pattern}
            OR fn_nombre_coincide(p.apellido_paterno, p.apellido_materno, p.nombres, ${search})
          )
      ),
      clasificadas AS (
        SELECT
          tiene_ficha,
          tiene_usuario,
          NOT (tiene_ficha OR tiene_usuario) AS es_provisional
        FROM base
      )
      SELECT
        COUNT(*)::int AS total,
        COUNT(*) FILTER (WHERE tiene_ficha)::int AS con_ficha,
        COUNT(*) FILTER (WHERE tiene_usuario)::int AS con_cuenta,
        COUNT(*) FILTER (WHERE es_provisional)::int AS provisionales
      FROM clasificadas
      WHERE (${esProvisional}::boolean IS NULL OR es_provisional = ${esProvisional})
    `);
        const row = result.rows?.[0];
        return {
            total: Number(row?.total ?? 0),
            conFicha: Number(row?.con_ficha ?? 0),
            conCuenta: Number(row?.con_cuenta ?? 0),
            provisionales: Number(row?.provisionales ?? 0)
        };
    }
    constructor(db){
        this.db = db;
    }
};
PersonasRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], PersonasRepository);

//# sourceMappingURL=personas.repository.js.map