"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "CredencialesRepository", {
    enumerable: true,
    get: function() {
        return CredencialesRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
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
let CredencialesRepository = class CredencialesRepository {
    async findActivaByPersonaId(personaId) {
        const rows = await this.db.select({
            id: _schema.credenciales.id,
            personaId: _schema.credenciales.personaId,
            codigo: _schema.credenciales.codigo,
            pinHash: _schema.credenciales.pinHash,
            activa: _schema.credenciales.activa,
            emitidaEn: _schema.credenciales.emitidaEn,
            venceEn: _schema.credenciales.venceEn,
            anuladaEn: _schema.credenciales.anuladaEn,
            motivoAnulacion: _schema.credenciales.motivoAnulacion
        }).from(_schema.credenciales).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.credenciales.personaId, personaId), (0, _drizzleorm.eq)(_schema.credenciales.activa, true))).limit(1);
        return rows[0] || null;
    }
    async findPersonaForCarne(personaId) {
        const personaRows = await this.db.select({
            id: _schema.personas.id,
            tipoDocumento: _schema.personas.tipoDocumento,
            numeroDocumento: _schema.personas.numeroDocumento,
            nombres: _schema.personas.nombres,
            apellidoPaterno: _schema.personas.apellidoPaterno,
            apellidoMaterno: _schema.personas.apellidoMaterno,
            fotoUrl: _schema.personas.fotoUrl
        }).from(_schema.personas).where((0, _drizzleorm.eq)(_schema.personas.id, personaId)).limit(1);
        if (personaRows.length === 0) return null;
        const p = personaRows[0];
        // Verificar credencial activa
        const cred = await this.findActivaByPersonaId(personaId);
        if (!cred) return null;
        // Verificar si es estudiante
        const estRows = await this.db.select({
            id: _schema.estudiantes.id,
            codigoSiagie: _schema.estudiantes.codigo
        }).from(_schema.estudiantes).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.estudiantes.personaId, personaId), (0, _drizzleorm.eq)(_schema.estudiantes.estado, "activo"))).limit(1);
        let gradoNombre = null;
        let seccionNombre = null;
        if (estRows.length > 0) {
            const matRows = await this.db.select({
                gradoNombre: _schema.grados.nombre,
                seccionNombre: _schema.secciones.nombre
            }).from(_schema.matriculas).innerJoin(_schema.secciones, (0, _drizzleorm.eq)(_schema.matriculas.seccionId, _schema.secciones.id)).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.secciones.gradoId, _schema.grados.id)).innerJoin(_schema.aniosAcademicos, (0, _drizzleorm.eq)(_schema.matriculas.anioAcademicoId, _schema.aniosAcademicos.id)).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.estudianteId, estRows[0].id), (0, _drizzleorm.eq)(_schema.matriculas.estado, "matriculado"))).orderBy((0, _drizzleorm.desc)(_schema.aniosAcademicos.anio)).limit(1);
            if (matRows.length > 0) {
                gradoNombre = matRows[0].gradoNombre;
                seccionNombre = matRows[0].seccionNombre;
            }
        }
        // Verificar si es docente
        const docRows = await this.db.select({
            codigoDocente: _schema.docentes.codigo
        }).from(_schema.docentes).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.docentes.personaId, personaId), (0, _drizzleorm.eq)(_schema.docentes.estado, "activo"))).limit(1);
        const tipoRol = estRows.length > 0 ? "Estudiante" : docRows.length > 0 ? "Docente" : "Personal";
        const codigoInstitucional = estRows.length > 0 ? estRows[0].codigoSiagie : docRows.length > 0 ? docRows[0].codigoDocente : null;
        const nombreCompleto = [
            p.nombres,
            p.apellidoPaterno,
            p.apellidoMaterno
        ].filter(Boolean).join(" ");
        // Obtener datos institucionales oficiales
        const [inst] = await this.db.select({
            nombre: _schema.institucion.nombre,
            codigoModular: _schema.institucion.codigoModular,
            distrito: _schema.institucion.distrito,
            provincia: _schema.institucion.provincia,
            departamento: _schema.institucion.departamento,
            ugel: _schema.institucion.ugel,
            dre: _schema.institucion.dre,
            logoUrl: _schema.institucion.logoUrl
        }).from(_schema.institucion).limit(1);
        return {
            personaId: p.id,
            nombreCompleto,
            tipoDocumento: p.tipoDocumento,
            numeroDocumento: p.numeroDocumento,
            fotoUrl: p.fotoUrl,
            tipoRol,
            codigoCredencial: cred.codigo,
            codigoInstitucional,
            gradoNombre,
            seccionNombre,
            emitidaEn: cred.emitidaEn,
            institucion: {
                nombre: inst?.nombre || "I.E. De Mujeres Nuestra Señora del Carmen",
                codigoModular: inst?.codigoModular || null,
                distrito: inst?.distrito || "Lircay",
                provincia: inst?.provincia || "Angaraes",
                departamento: inst?.departamento || "Huancavelica",
                ugel: inst?.ugel || null,
                dre: inst?.dre || null,
                logoUrl: inst?.logoUrl || null
            }
        };
    }
    async reemitir(params) {
        return this.db.transaction(async (tx)=>{
            // 1. Obtener la credencial activa actual
            const prevRows = await tx.select({
                id: _schema.credenciales.id,
                pinHash: _schema.credenciales.pinHash
            }).from(_schema.credenciales).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.credenciales.personaId, params.personaId), (0, _drizzleorm.eq)(_schema.credenciales.activa, true)));
            const anteriorId = prevRows[0]?.id;
            // 2. Anular la(s) credencial(es) activa(s) previa(s)
            if (prevRows.length > 0) {
                await tx.update(_schema.credenciales).set({
                    activa: false,
                    anuladaEn: new Date().toISOString(),
                    motivoAnulacion: params.motivo
                }).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.credenciales.personaId, params.personaId), (0, _drizzleorm.eq)(_schema.credenciales.activa, true)));
            }
            // 3. Insertar la nueva credencial
            const inserted = await tx.insert(_schema.credenciales).values({
                personaId: params.personaId,
                codigo: params.nuevoCodigo,
                // El carné nuevo conserva el PIN; solo se estrena uno si la persona no tenía.
                pinHash: prevRows[0]?.pinHash ?? params.nuevoPinHash,
                activa: true,
                emitidaEn: new Date().toISOString()
            }).returning({
                id: _schema.credenciales.id,
                personaId: _schema.credenciales.personaId,
                codigo: _schema.credenciales.codigo,
                pinHash: _schema.credenciales.pinHash,
                activa: _schema.credenciales.activa,
                emitidaEn: _schema.credenciales.emitidaEn,
                venceEn: _schema.credenciales.venceEn,
                anuladaEn: _schema.credenciales.anuladaEn,
                motivoAnulacion: _schema.credenciales.motivoAnulacion
            });
            return {
                nuevaCredencial: inserted[0],
                anteriorId,
                pinConservado: Boolean(prevRows[0]?.pinHash)
            };
        });
    }
    async actualizarPin(id, nuevoPinHash) {
        await this.db.update(_schema.credenciales).set({
            pinHash: nuevoPinHash,
            intentosFallidos: 0,
            bloqueadaHasta: null
        }).where((0, _drizzleorm.eq)(_schema.credenciales.id, id));
    }
    async desbloquear(id) {
        await this.db.update(_schema.credenciales).set({
            intentosFallidos: 0,
            bloqueadaHasta: null
        }).where((0, _drizzleorm.eq)(_schema.credenciales.id, id));
    }
    async findSeccionInfo(seccionId) {
        const rows = await this.db.select({
            id: _schema.secciones.id,
            nombre: _schema.secciones.nombre,
            gradoNombre: _schema.grados.nombre
        }).from(_schema.secciones).innerJoin(_schema.grados, (0, _drizzleorm.eq)(_schema.secciones.gradoId, _schema.grados.id)).where((0, _drizzleorm.eq)(_schema.secciones.id, seccionId)).limit(1);
        return rows[0] ?? null;
    }
    async findCarnesPorSeccion(seccionId) {
        const [inst] = await this.db.select({
            nombre: _schema.institucion.nombre,
            codigoModular: _schema.institucion.codigoModular,
            distrito: _schema.institucion.distrito,
            provincia: _schema.institucion.provincia,
            departamento: _schema.institucion.departamento,
            ugel: _schema.institucion.ugel,
            dre: _schema.institucion.dre,
            logoUrl: _schema.institucion.logoUrl
        }).from(_schema.institucion).limit(1);
        const institucionData = {
            nombre: inst?.nombre || "I.E. De Mujeres Nuestra Señora del Carmen",
            codigoModular: inst?.codigoModular || null,
            distrito: inst?.distrito || "Lircay",
            provincia: inst?.provincia || "Angaraes",
            departamento: inst?.departamento || "Huancavelica",
            ugel: inst?.ugel || null,
            dre: inst?.dre || null,
            logoUrl: inst?.logoUrl || null
        };
        const rows = await this.db.select({
            personaId: _schema.personas.id,
            nombres: _schema.personas.nombres,
            apellidoPaterno: _schema.personas.apellidoPaterno,
            apellidoMaterno: _schema.personas.apellidoMaterno,
            tipoDocumento: _schema.personas.tipoDocumento,
            numeroDocumento: _schema.personas.numeroDocumento,
            fotoUrl: _schema.personas.fotoUrl,
            codigoSiagie: _schema.estudiantes.codigo,
            codigoCredencial: _schema.credenciales.codigo,
            emitidaEn: _schema.credenciales.emitidaEn
        }).from(_schema.matriculas).innerJoin(_schema.estudiantes, (0, _drizzleorm.eq)(_schema.matriculas.estudianteId, _schema.estudiantes.id)).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.estudiantes.personaId, _schema.personas.id)).innerJoin(_schema.credenciales, (0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.credenciales.personaId, _schema.personas.id), (0, _drizzleorm.eq)(_schema.credenciales.activa, true))).where((0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.matriculas.seccionId, seccionId), (0, _drizzleorm.eq)(_schema.matriculas.estado, "matriculado"), (0, _drizzleorm.eq)(_schema.estudiantes.estado, "activo"))).orderBy(_schema.personas.apellidoPaterno, _schema.personas.apellidoMaterno, _schema.personas.nombres);
        return rows.map((r)=>({
                personaId: r.personaId,
                nombreCompleto: [
                    r.nombres,
                    r.apellidoPaterno,
                    r.apellidoMaterno
                ].filter(Boolean).join(" "),
                tipoDocumento: r.tipoDocumento,
                numeroDocumento: r.numeroDocumento,
                fotoUrl: r.fotoUrl,
                tipoRol: "Estudiante",
                codigoCredencial: r.codigoCredencial,
                codigoInstitucional: r.codigoSiagie,
                emitidaEn: r.emitidaEn,
                institucion: institucionData
            }));
    }
    async findCarnesDocentes() {
        const [inst] = await this.db.select({
            nombre: _schema.institucion.nombre,
            codigoModular: _schema.institucion.codigoModular,
            distrito: _schema.institucion.distrito,
            provincia: _schema.institucion.provincia,
            departamento: _schema.institucion.departamento,
            ugel: _schema.institucion.ugel,
            dre: _schema.institucion.dre,
            logoUrl: _schema.institucion.logoUrl
        }).from(_schema.institucion).limit(1);
        const institucionData = {
            nombre: inst?.nombre || "I.E. De Mujeres Nuestra Señora del Carmen",
            codigoModular: inst?.codigoModular || null,
            distrito: inst?.distrito || "Lircay",
            provincia: inst?.provincia || "Angaraes",
            departamento: inst?.departamento || "Huancavelica",
            ugel: inst?.ugel || null,
            dre: inst?.dre || null,
            logoUrl: inst?.logoUrl || null
        };
        const rows = await this.db.select({
            personaId: _schema.personas.id,
            nombres: _schema.personas.nombres,
            apellidoPaterno: _schema.personas.apellidoPaterno,
            apellidoMaterno: _schema.personas.apellidoMaterno,
            tipoDocumento: _schema.personas.tipoDocumento,
            numeroDocumento: _schema.personas.numeroDocumento,
            fotoUrl: _schema.personas.fotoUrl,
            codigoDocente: _schema.docentes.codigo,
            codigoCredencial: _schema.credenciales.codigo,
            emitidaEn: _schema.credenciales.emitidaEn
        }).from(_schema.docentes).innerJoin(_schema.personas, (0, _drizzleorm.eq)(_schema.docentes.personaId, _schema.personas.id)).innerJoin(_schema.credenciales, (0, _drizzleorm.and)((0, _drizzleorm.eq)(_schema.credenciales.personaId, _schema.personas.id), (0, _drizzleorm.eq)(_schema.credenciales.activa, true))).where((0, _drizzleorm.eq)(_schema.docentes.estado, "activo")).orderBy(_schema.personas.apellidoPaterno, _schema.personas.apellidoMaterno, _schema.personas.nombres);
        return rows.map((r)=>({
                personaId: r.personaId,
                nombreCompleto: [
                    r.nombres,
                    r.apellidoPaterno,
                    r.apellidoMaterno
                ].filter(Boolean).join(" "),
                tipoDocumento: r.tipoDocumento,
                numeroDocumento: r.numeroDocumento,
                fotoUrl: r.fotoUrl,
                tipoRol: "Docente",
                codigoCredencial: r.codigoCredencial,
                codigoInstitucional: r.codigoDocente,
                emitidaEn: r.emitidaEn,
                institucion: institucionData
            }));
    }
    constructor(db){
        this.db = db;
    }
};
CredencialesRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database
    ])
], CredencialesRepository);

//# sourceMappingURL=credenciales.repository.js.map