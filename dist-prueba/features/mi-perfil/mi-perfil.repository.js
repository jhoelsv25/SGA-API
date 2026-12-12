"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "MiPerfilRepository", {
    enumerable: true,
    get: function() {
        return MiPerfilRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../core/database");
const _schema = require("../../core/database/schema");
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
let MiPerfilRepository = class MiPerfilRepository {
    async persona(personaId) {
        const [fila] = await this.db.select({
            id: _schema.personas.id,
            tipoDocumento: _schema.personas.tipoDocumento,
            numeroDocumento: _schema.personas.numeroDocumento,
            nombres: _schema.personas.nombres,
            apellidoPaterno: _schema.personas.apellidoPaterno,
            apellidoMaterno: _schema.personas.apellidoMaterno,
            fechaNacimiento: _schema.personas.fechaNacimiento,
            sexo: _schema.personas.sexo,
            direccion: _schema.personas.direccion,
            distrito: _schema.personas.distrito,
            telefono: _schema.personas.telefono,
            celular: _schema.personas.celular,
            correo: _schema.personas.correo,
            codigoBiometrico: _schema.personas.codigoBiometrico
        }).from(_schema.personas).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.personas.id, personaId), (0, _drizzleorm.isNull)(_schema.personas.eliminadoEn))).limit(1);
        return fila ?? null;
    }
    async docente(personaId) {
        const [fila] = await this.db.select({
            codigo: _schema.docentes.codigo,
            especialidad: _schema.docentes.especialidad,
            tituloProfesional: _schema.docentes.tituloProfesional,
            tipoContrato: _schema.docentes.tipoContrato,
            jornadaHoras: _schema.docentes.jornadaHoras,
            fechaIngreso: _schema.docentes.fechaIngreso
        }).from(_schema.docentes).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.docentes.personaId, personaId), (0, _drizzleorm.isNull)(_schema.docentes.eliminadoEn))).limit(1);
        return fila ?? null;
    }
    async estudiante(personaId) {
        const [fila] = await this.db.select({
            codigo: _schema.estudiantes.codigo,
            fechaIngreso: _schema.estudiantes.fechaIngreso,
            lenguaMaterna: _schema.estudiantes.lenguaMaterna,
            religion: _schema.estudiantes.religion,
            grupoSanguineo: _schema.estudiantes.grupoSanguineo,
            alergias: _schema.estudiantes.alergias,
            condicionesMedicas: _schema.estudiantes.condicionesMedicas,
            seguroSalud: _schema.estudiantes.seguroSalud,
            tieneDiscapacidad: _schema.estudiantes.tieneDiscapacidad,
            detalleDiscapacidad: _schema.estudiantes.detalleDiscapacidad
        }).from(_schema.estudiantes).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.estudiantes.personaId, personaId), (0, _drizzleorm.isNull)(_schema.estudiantes.eliminadoEn))).limit(1);
        return fila ?? null;
    }
    async apoderado(personaId) {
        const [fila] = await this.db.select({
            ocupacion: _schema.apoderados.ocupacion,
            centroLaboral: _schema.apoderados.centroLaboral,
            telefonoLaboral: _schema.apoderados.telefonoLaboral,
            gradoInstruccion: _schema.apoderados.gradoInstruccion
        }).from(_schema.apoderados).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.apoderados.personaId, personaId), (0, _drizzleorm.isNull)(_schema.apoderados.eliminadoEn))).limit(1);
        return fila ?? null;
    }
    async cuenta(usuarioId) {
        const [fila] = await this.db.select({
            nombreUsuario: _schema.usuarios.nombreUsuario,
            estado: _schema.usuarios.estado,
            ultimoAcceso: _schema.usuarios.ultimoAcceso
        }).from(_schema.usuarios).where((0, _drizzleorm.eq)(_schema.usuarios.id, usuarioId)).limit(1);
        return fila ?? null;
    }
    async correoDeOtra(correo, personaId) {
        const filas = await this.db.select({
            id: _schema.personas.id
        }).from(_schema.personas).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.personas.correo, correo), (0, _drizzleorm.isNull)(_schema.personas.eliminadoEn)));
        return filas.some((f)=>f.id !== personaId);
    }
    async actualizar(seccion, personaId, campos) {
        const ahora = {
            actualizadoEn: new Date().toISOString().slice(0, 19).replace("T", " ")
        };
        switch(seccion){
            case "persona":
                await this.db.update(_schema.personas).set({
                    ...campos,
                    ...ahora
                }).where((0, _drizzleorm.eq)(_schema.personas.id, personaId));
                return;
            case "docente":
                await this.db.update(_schema.docentes).set({
                    ...campos,
                    ...ahora
                }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.docentes.personaId, personaId), (0, _drizzleorm.isNull)(_schema.docentes.eliminadoEn)));
                return;
            case "estudiante":
                await this.db.update(_schema.estudiantes).set({
                    ...campos,
                    ...ahora
                }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.estudiantes.personaId, personaId), (0, _drizzleorm.isNull)(_schema.estudiantes.eliminadoEn)));
                return;
            case "apoderado":
                await this.db.update(_schema.apoderados).set({
                    ...campos,
                    ...ahora
                }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.apoderados.personaId, personaId), (0, _drizzleorm.isNull)(_schema.apoderados.eliminadoEn)));
        }
    }
    constructor(db){
        this.db = db;
    }
};
MiPerfilRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], MiPerfilRepository);

//# sourceMappingURL=mi-perfil.repository.js.map