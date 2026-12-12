"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "EquiposAccesoRepository", {
    enumerable: true,
    get: function() {
        return EquiposAccesoRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _pgcore = require("drizzle-orm/pg-core");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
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
const resolutor = (0, _pgcore.alias)(_schema.usuarios, "resolutor");
let EquiposAccesoRepository = class EquiposAccesoRepository {
    seleccion() {
        return this.db.select({
            id: _schema.equiposAcceso.id,
            usuarioId: _schema.equiposAcceso.usuarioId,
            nombreUsuario: _schema.usuarios.nombreUsuario,
            nombre: _schema.equiposAcceso.nombre,
            plataforma: _schema.equiposAcceso.plataforma,
            estado: _schema.equiposAcceso.estado,
            solicitadoEn: _schema.equiposAcceso.solicitadoEn,
            resueltoEn: _schema.equiposAcceso.resueltoEn,
            resueltoPor: resolutor.nombreUsuario,
            motivo: _schema.equiposAcceso.motivo,
            ultimoAcceso: _schema.equiposAcceso.ultimoAcceso,
            vigenteHasta: _schema.equiposAcceso.vigenteHasta,
            ip: _schema.equiposAcceso.ip
        }).from(_schema.equiposAcceso).innerJoin(_schema.usuarios, (0, _drizzleorm.eq)(_schema.usuarios.id, _schema.equiposAcceso.usuarioId)).leftJoin(resolutor, (0, _drizzleorm.eq)(resolutor.id, _schema.equiposAcceso.resueltoPor));
    }
    aDto(fila) {
        return {
            ...fila,
            estado: fila.estado
        };
    }
    async findAll(estado, plataforma) {
        const condiciones = [
            estado === undefined ? undefined : (0, _drizzleorm.eq)(_schema.equiposAcceso.estado, estado),
            plataforma === undefined ? undefined : (0, _drizzleorm.eq)(_schema.equiposAcceso.plataforma, plataforma)
        ].filter((c)=>c !== undefined);
        const consulta = this.seleccion();
        const filtrada = condiciones.length > 0 ? consulta.where((0, _drizzleorm.and)(...condiciones)) : consulta;
        const filas = await filtrada.orderBy((0, _drizzleorm.desc)(_schema.equiposAcceso.solicitadoEn));
        return filas.map((f)=>this.aDto(f));
    }
    async findById(id) {
        const [fila] = await this.seleccion().where((0, _drizzleorm.eq)(_schema.equiposAcceso.id, id)).limit(1);
        return fila ? this.aDto(fila) : null;
    }
    async resolver(id, resolucion) {
        await this.db.update(_schema.equiposAcceso).set({
            estado: resolucion.estado,
            resueltoPor: resolucion.resueltoPor,
            resueltoEn: (0, _drizzleorm.sql)`now()`,
            motivo: resolucion.motivo,
            vigenteHasta: resolucion.vigenteHasta,
            actualizadoEn: (0, _drizzleorm.sql)`now()`
        }).where((0, _drizzleorm.eq)(_schema.equiposAcceso.id, id));
        const actualizado = await this.findById(id);
        if (!actualizado) throw new Error("El equipo de acceso desapareció durante la resolución.");
        return actualizado;
    }
    async findUsuarioPorCuenta(cuenta) {
        // Una cuenta eliminada puede repetir el nombre de una vigente: se prefiere la vigente.
        const [fila] = await this.db.select({
            id: _schema.usuarios.id,
            estado: _schema.usuarios.estado,
            eliminadoEn: _schema.usuarios.eliminadoEn
        }).from(_schema.usuarios).where((0, _drizzleorm.eq)(_schema.usuarios.nombreUsuario, cuenta)).orderBy((0, _drizzleorm.sql)`${_schema.usuarios.eliminadoEn} IS NOT NULL`, (0, _drizzleorm.desc)(_schema.usuarios.creadoEn)).limit(1);
        return fila ? {
            id: fila.id,
            estado: fila.estado,
            eliminado: fila.eliminadoEn !== null
        } : null;
    }
    async findPorUsuarioYHash(usuarioId, equipoHash) {
        const [fila] = await this.db.select({
            id: _schema.equiposAcceso.id,
            estado: _schema.equiposAcceso.estado,
            vigenteHasta: _schema.equiposAcceso.vigenteHasta
        }).from(_schema.equiposAcceso).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.equiposAcceso.usuarioId, usuarioId), (0, _drizzleorm.eq)(_schema.equiposAcceso.equipoHash, equipoHash))).limit(1);
        return fila ? {
            ...fila,
            estado: fila.estado
        } : null;
    }
    async crearSolicitud(datos) {
        const insertadas = await this.db.insert(_schema.equiposAcceso).values({
            usuarioId: datos.usuarioId,
            equipoHash: datos.equipoHash,
            nombre: datos.nombre,
            plataforma: datos.plataforma,
            estado: 1,
            ip: datos.ip ?? null
        }).onConflictDoNothing().returning({
            id: _schema.equiposAcceso.id,
            estado: _schema.equiposAcceso.estado,
            vigenteHasta: _schema.equiposAcceso.vigenteHasta
        });
        if (insertadas.length > 0) {
            return {
                equipo: {
                    ...insertadas[0],
                    estado: insertadas[0].estado
                },
                creada: true
            };
        }
        const existente = await this.findPorUsuarioYHash(datos.usuarioId, datos.equipoHash);
        if (!existente) throw new Error("No se pudo registrar ni leer la solicitud del equipo.");
        return {
            equipo: existente,
            creada: false
        };
    }
    async registrarUltimoAcceso(id) {
        await this.db.update(_schema.equiposAcceso).set({
            ultimoAcceso: (0, _drizzleorm.sql)`now()`
        }).where((0, _drizzleorm.eq)(_schema.equiposAcceso.id, id));
    }
    constructor(db){
        this.db = db;
    }
};
EquiposAccesoRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], EquiposAccesoRepository);

//# sourceMappingURL=equipos-acceso.repository.js.map