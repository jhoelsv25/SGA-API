"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AccesosRepository", {
    enumerable: true,
    get: function() {
        return AccesosRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
const _bloqueopinutil = require("../utils/bloqueo-pin.util");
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
const MAXIMO_RESULTADOS = 20;
const columnasPersona = {
    personaId: _schema.personas.id,
    documento: _schema.personas.numeroDocumento,
    nombreCompleto: (0, _drizzleorm.sql)`concat_ws(' ', ${_schema.personas.apellidoPaterno}, ${_schema.personas.apellidoMaterno}) || ', ' || ${_schema.personas.nombres}`,
    codigoBiometrico: _schema.personas.codigoBiometrico
};
/** Minúsculas y sin tildes en la base, sin depender de la extensión `unaccent`. */ const sinTildes = (texto)=>(0, _drizzleorm.sql)`translate(lower(${texto}), 'áéíóúü', 'aeiouu')`;
let AccesosRepository = class AccesosRepository {
    /** Cada palabra debe aparecer en el documento o en el nombre, en cualquier orden. */ buscar(palabras) {
        const texto = sinTildes((0, _drizzleorm.sql)`concat_ws(' ', ${_schema.personas.numeroDocumento}, ${_schema.personas.nombres}, ${_schema.personas.apellidoPaterno}, ${_schema.personas.apellidoMaterno})`);
        return this.db.select(columnasPersona).from(_schema.personas).where((0, _drizzleorm.and)((0, _drizzleorm.isNull)(_schema.personas.eliminadoEn), ...palabras.map((p)=>(0, _drizzleorm.sql)`strpos(${texto}, ${p}) > 0`))).orderBy((0, _drizzleorm.asc)(_schema.personas.apellidoPaterno), (0, _drizzleorm.asc)(_schema.personas.apellidoMaterno), (0, _drizzleorm.asc)(_schema.personas.nombres)).limit(MAXIMO_RESULTADOS);
    }
    async persona(personaId) {
        const [fila] = await this.db.select(columnasPersona).from(_schema.personas).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.personas.id, personaId), (0, _drizzleorm.isNull)(_schema.personas.eliminadoEn))).limit(1);
        return fila ?? null;
    }
    /** Fichas de docente, estudiante y apoderado de las personas indicadas. */ async fichas(ids) {
        if (ids.length === 0) return [];
        const listas = await Promise.all([
            [
                "Docente",
                _schema.docentes
            ],
            [
                "Estudiante",
                _schema.estudiantes
            ],
            [
                "Apoderado",
                _schema.apoderados
            ]
        ].map(async ([grupo, tabla])=>{
            const filas = await this.db.select({
                personaId: tabla.personaId
            }).from(tabla).where((0, _drizzleorm.and)((0, _drizzleorm.inArray)(tabla.personaId, ids), (0, _drizzleorm.isNull)(tabla.eliminadoEn)));
            return filas.map((f)=>({
                    personaId: f.personaId,
                    grupo
                }));
        }));
        return listas.flat();
    }
    /** Cuentas web con todos sus roles vigentes (el principal y los adicionales). */ async cuentas(ids) {
        if (ids.length === 0) return [];
        const cuentas = await this.db.select({
            id: _schema.usuarios.id,
            personaId: _schema.usuarios.personaId,
            nombreUsuario: _schema.usuarios.nombreUsuario,
            estado: _schema.usuarios.estado,
            rolPrincipal: _schema.roles.nombre
        }).from(_schema.usuarios).innerJoin(_schema.roles, (0, _drizzleorm.eq)(_schema.roles.id, _schema.usuarios.rolId)).where((0, _drizzleorm.and)((0, _drizzleorm.inArray)(_schema.usuarios.personaId, ids), (0, _drizzleorm.isNull)(_schema.usuarios.eliminadoEn)));
        if (cuentas.length === 0) return [];
        const adicionales = await this.db.select({
            usuarioId: _schema.usuarioRoles.usuarioId,
            nombre: _schema.roles.nombre
        }).from(_schema.usuarioRoles).innerJoin(_schema.roles, (0, _drizzleorm.eq)(_schema.roles.id, _schema.usuarioRoles.rolId)).where((0, _drizzleorm.and)((0, _drizzleorm.inArray)(_schema.usuarioRoles.usuarioId, cuentas.map((c)=>c.id)), (0, _drizzleorm.eq)(_schema.usuarioRoles.vigente, true)));
        return cuentas.map(({ rolPrincipal, ...c })=>({
                ...c,
                roles: [
                    ...new Set([
                        rolPrincipal,
                        ...adicionales.filter((a)=>a.usuarioId === c.id).map((a)=>a.nombre)
                    ])
                ]
            }));
    }
    async credencialActiva(personaId) {
        const [fila] = await this.db.select({
            codigo: _schema.credenciales.codigo,
            pinHash: _schema.credenciales.pinHash,
            emitidaEn: _schema.credenciales.emitidaEn,
            segundosBloqueo: _bloqueopinutil.segundosDeBloqueoSql,
            codigoMarcado: _schema.clavesMarcado.codigo
        }).from(_schema.credenciales).leftJoin(_schema.clavesMarcado, (0, _drizzleorm.eq)(_schema.clavesMarcado.personaId, _schema.credenciales.personaId)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.credenciales.personaId, personaId), (0, _drizzleorm.eq)(_schema.credenciales.activa, true))).limit(1);
        return fila ? {
            codigo: fila.codigo,
            tienePin: Boolean(fila.pinHash),
            emitidaEn: fila.emitidaEn,
            segundosBloqueo: fila.segundosBloqueo,
            codigoMarcado: fila.codigoMarcado
        } : null;
    }
    constructor(db){
        this.db = db;
    }
};
AccesosRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], AccesosRepository);

//# sourceMappingURL=accesos.repository.js.map