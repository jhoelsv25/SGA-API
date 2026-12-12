"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AuditService", {
    enumerable: true,
    get: function() {
        return AuditService;
    }
});
const _common = require("@nestjs/common");
const _utils = require("../../common/utils");
const _auditrepository = require("./repositories/audit.repository");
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
const SENSITIVE_KEYS = new Set([
    "contrasena",
    "contrasenahash",
    "password",
    "passwordhash",
    "token",
    "tokenhash",
    "clave",
    "secret"
]);
function sanitizeRecord(obj) {
    if (!obj || typeof obj !== "object") return null;
    const result = {};
    for (const [key, value] of Object.entries(obj)){
        if (SENSITIVE_KEYS.has(key.toLowerCase())) {
            result[key] = "[PROTEGIDO]";
        } else if (value && typeof value === "object" && !Array.isArray(value)) {
            result[key] = sanitizeRecord(value);
        } else {
            result[key] = value;
        }
    }
    return result;
}
function toIsoTimestamp(value) {
    if (!value) return "";
    if (value instanceof Date) return value.toISOString();
    const trimmed = String(value).trim();
    if (trimmed.endsWith("Z") || trimmed.includes("+") || /-\d{2}:\d{2}$/.test(trimmed)) {
        return new Date(trimmed).toISOString();
    }
    return new Date(`${trimmed.replace(" ", "T")}Z`).toISOString();
}
function computeDifferences(accion, valorAnterior, valorNuevo) {
    const diffs = [];
    const sanitizedPrev = sanitizeRecord(valorAnterior) ?? {};
    const sanitizedNext = sanitizeRecord(valorNuevo) ?? {};
    if (accion === "crear") {
        for (const [campo, val] of Object.entries(sanitizedNext)){
            diffs.push({
                campo,
                valorAnterior: null,
                valorNuevo: val
            });
        }
        return diffs;
    }
    if (accion === "eliminar") {
        for (const [campo, val] of Object.entries(sanitizedPrev)){
            diffs.push({
                campo,
                valorAnterior: val,
                valorNuevo: null
            });
        }
        return diffs;
    }
    const allKeys = new Set([
        ...Object.keys(sanitizedPrev),
        ...Object.keys(sanitizedNext)
    ]);
    for (const campo of allKeys){
        diffs.push({
            campo,
            valorAnterior: sanitizedPrev[campo] ?? null,
            valorNuevo: sanitizedNext[campo] ?? null
        });
    }
    return diffs;
}
function parseDateInput(dateStr) {
    const trimmed = dateStr.trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
        const [year, month, day] = trimmed.split("-").map(Number);
        return new Date(year, month - 1, day);
    }
    return new Date(trimmed);
}
function formatSqlTimestamp(date, isEndOfDay) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const time = isEndOfDay ? "23:59:59" : "00:00:00";
    return `${year}-${month}-${day} ${time}`;
}
let AuditService = class AuditService {
    async findAll(query = {}) {
        const limit = Number(query.limit) > 0 ? Number(query.limit) : 50;
        let startDate;
        let endDate;
        if (!query.fechaInicio && !query.fechaFin) {
            // Por defecto: últimos 7 días
            endDate = new Date();
            startDate = new Date();
            startDate.setDate(endDate.getDate() - 7);
        } else {
            if (query.fechaInicio && !query.fechaFin) {
                startDate = parseDateInput(query.fechaInicio);
                endDate = new Date(startDate);
                endDate.setDate(startDate.getDate() + 7);
            } else if (!query.fechaInicio && query.fechaFin) {
                endDate = parseDateInput(query.fechaFin);
                startDate = new Date(endDate);
                startDate.setDate(endDate.getDate() - 7);
            } else {
                startDate = parseDateInput(query.fechaInicio);
                endDate = parseDateInput(query.fechaFin);
            }
            if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
                throw new _common.BadRequestException("Formato de fecha inválido.");
            }
            // Validar: fecha final no puede ser anterior a la fecha inicial
            if (endDate < startDate) {
                throw new _common.BadRequestException("La fecha final no puede ser anterior a la fecha inicial.");
            }
            // Validar rango máximo de 31 días (comparando días del calendario)
            const startMs = Date.UTC(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
            const endMs = Date.UTC(endDate.getFullYear(), endDate.getMonth(), endDate.getDate());
            const diffDays = Math.round((endMs - startMs) / (1000 * 60 * 60 * 24));
            if (diffDays > 31) {
                throw new _common.BadRequestException("El rango de consulta no puede superar los 31 días.");
            }
        }
        const startDateStr = formatSqlTimestamp(startDate, false);
        const endDateStr = formatSqlTimestamp(endDate, true);
        let cursorFecha = null;
        let cursorId = null;
        if (query.cursor) {
            const decoded = (0, _utils.decodeCursor)(query.cursor);
            if (decoded && decoded.registradoEn && typeof decoded.id === "number") {
                cursorFecha = decoded.registradoEn;
                cursorId = decoded.id;
            }
        }
        const result = await this.auditRepository.findAll({
            startDate: startDateStr,
            endDate: endDateStr,
            usuario: query.usuario,
            accion: query.accion,
            entidad: query.entidad,
            cursorFecha,
            cursorId,
            limit
        });
        const data = result.data.map((record)=>this.mapToItemDto(record));
        return {
            data,
            nextCursor: result.nextCursor,
            hasMore: result.hasMore,
            limit,
            mensaje: data.length === 0 ? "No hay registros de auditoría para los filtros seleccionados." : undefined
        };
    }
    async findById(id) {
        const record = await this.auditRepository.findById(id);
        if (!record) {
            throw new _common.NotFoundException("Registro de auditoría no encontrado.");
        }
        const valorAnterior = sanitizeRecord(record.valorAnterior);
        const valorNuevo = sanitizeRecord(record.valorNuevo);
        const diferencias = computeDifferences(record.accion, valorAnterior, valorNuevo);
        return {
            id: record.id,
            registradoEn: toIsoTimestamp(record.registradoEn),
            usuarioId: record.usuarioId,
            usuario: record.usuarioNombre ?? (record.usuarioId ? "Usuario no encontrado" : "Sistema"),
            accion: record.accion,
            entidad: record.tabla,
            registroId: record.registroId,
            direccionIp: record.direccionIp,
            valorAnterior,
            valorNuevo,
            diferencias
        };
    }
    mapToItemDto(record) {
        return {
            id: record.id,
            registradoEn: toIsoTimestamp(record.registradoEn),
            usuarioId: record.usuarioId,
            usuario: record.usuarioNombre ?? (record.usuarioId ? "Usuario no encontrado" : "Sistema"),
            accion: record.accion,
            entidad: record.tabla,
            registroId: record.registroId,
            direccionIp: record.direccionIp
        };
    }
    constructor(auditRepository){
        this.auditRepository = auditRepository;
    }
};
AuditService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _auditrepository.AuditRepository === "undefined" ? Object : _auditrepository.AuditRepository
    ])
], AuditService);

//# sourceMappingURL=audit.service.js.map