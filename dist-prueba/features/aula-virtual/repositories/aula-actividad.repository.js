"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "AulaActividadRepository", {
    enumerable: true,
    get: function() {
        return AulaActividadRepository;
    }
});
const _common = require("@nestjs/common");
const _drizzleorm = require("drizzle-orm");
const _database = require("../../../core/database");
const _schema = require("../../../core/database/schema");
const _aulaaccesorepository = require("./aula-acceso.repository");
const _aulaentregasrepository = require("./aula-entregas.repository");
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
let AulaActividadRepository = class AulaActividadRepository {
    async registrarActividad(datos) {
        await this.db.insert(_schema.actividadAula).values({
            matriculaId: datos.matriculaId,
            materialId: datos.materialId ?? null,
            tareaId: datos.tareaId ?? null,
            accion: datos.accion
        });
    }
    async obtenerRegistrosPorCurso(cursoSeccionId, condicion) {
        const curso = await this.accesoRepo.findCurso(cursoSeccionId);
        if (!curso) return null;
        const [estudiantesSeccion, registros] = await Promise.all([
            this.entregasRepo.listarEstudiantesDeSeccion(curso.seccionId),
            this.db.select({
                matriculaId: _schema.actividadAula.matriculaId,
                accion: _schema.actividadAula.accion,
                registradoEn: (0, _drizzleorm.sql)`${_schema.actividadAula.registradoEn}::text`
            }).from(_schema.actividadAula).where(condicion)
        ]);
        return {
            estudiantesSeccion,
            registros
        };
    }
    async obtenerActividadMaterial(materialId, cursoSeccionId) {
        const datos = await this.obtenerRegistrosPorCurso(cursoSeccionId, (0, _drizzleorm.eq)(_schema.actividadAula.materialId, materialId));
        if (!datos) return [];
        const mapaPorMatricula = new Map();
        for (const r of datos.registros){
            const item = mapaPorMatricula.get(r.matriculaId) ?? {
                visualizo: false,
                visualizoEn: null,
                descargo: false,
                descargoEn: null
            };
            if (r.accion === "visualizo") {
                item.visualizo = true;
                if (!item.visualizoEn || r.registradoEn < item.visualizoEn) {
                    item.visualizoEn = r.registradoEn;
                }
            } else if (r.accion === "descargo") {
                item.descargo = true;
                if (!item.descargoEn || r.registradoEn < item.descargoEn) {
                    item.descargoEn = r.registradoEn;
                }
            }
            mapaPorMatricula.set(r.matriculaId, item);
        }
        return datos.estudiantesSeccion.map((e)=>{
            const act = mapaPorMatricula.get(e.matriculaId) ?? {
                visualizo: false,
                visualizoEn: null,
                descargo: false,
                descargoEn: null
            };
            return {
                matriculaId: e.matriculaId,
                estudianteId: e.estudianteId,
                codigo: e.codigo,
                nombreCompleto: e.nombreCompleto,
                visualizo: act.visualizo,
                visualizoEn: act.visualizoEn,
                descargo: act.descargo,
                descargoEn: act.descargoEn
            };
        });
    }
    async obtenerActividadTarea(tareaId, cursoSeccionId) {
        const datos = await this.obtenerRegistrosPorCurso(cursoSeccionId, (0, _drizzleorm.eq)(_schema.actividadAula.tareaId, tareaId));
        if (!datos) return [];
        const mapaPorMatricula = new Map();
        for (const r of datos.registros){
            const item = mapaPorMatricula.get(r.matriculaId) ?? {
                abrio: false,
                abrioEn: null,
                completo: false,
                completoEn: null
            };
            if (r.accion === "abrio") {
                item.abrio = true;
                if (!item.abrioEn || r.registradoEn < item.abrioEn) {
                    item.abrioEn = r.registradoEn;
                }
            } else if (r.accion === "completo") {
                item.completo = true;
                if (!item.completoEn || r.registradoEn < item.completoEn) {
                    item.completoEn = r.registradoEn;
                }
            }
            mapaPorMatricula.set(r.matriculaId, item);
        }
        return datos.estudiantesSeccion.map((e)=>{
            const act = mapaPorMatricula.get(e.matriculaId) ?? {
                abrio: false,
                abrioEn: null,
                completo: false,
                completoEn: null
            };
            return {
                matriculaId: e.matriculaId,
                estudianteId: e.estudianteId,
                codigo: e.codigo,
                nombreCompleto: e.nombreCompleto,
                abrio: act.abrio,
                abrioEn: act.abrioEn,
                completo: act.completo,
                completoEn: act.completoEn
            };
        });
    }
    constructor(db, accesoRepo, entregasRepo){
        this.db = db;
        this.accesoRepo = accesoRepo;
        this.entregasRepo = entregasRepo;
    }
};
AulaActividadRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database,
        typeof _aulaaccesorepository.AulaAccesoRepository === "undefined" ? Object : _aulaaccesorepository.AulaAccesoRepository,
        typeof _aulaentregasrepository.AulaEntregasRepository === "undefined" ? Object : _aulaentregasrepository.AulaEntregasRepository
    ])
], AulaActividadRepository);

//# sourceMappingURL=aula-actividad.repository.js.map