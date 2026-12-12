"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "DashboardRepository", {
    enumerable: true,
    get: function() {
        return DashboardRepository;
    }
});
const _common = require("@nestjs/common");
const _database = require("../../../core/database");
const _dashboardadminrepository = require("./dashboard-admin.repository");
const _dashboarddirectivorepository = require("./dashboard-directivo.repository");
const _dashboarddocenterepository = require("./dashboard-docente.repository");
const _dashboardestudianterepository = require("./dashboard-estudiante.repository");
const _dashboardreferenciarepository = require("./dashboard-referencia.repository");
const _dashboardsecretariarepository = require("./dashboard-secretaria.repository");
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
let DashboardRepository = class DashboardRepository {
    obtenerPeriodoReferencia(...args) {
        return this.referenciaRepo.obtenerPeriodoReferencia(...args);
    }
    obtenerDatosDirectivo(...args) {
        return this.directivoRepo.obtenerDatosDirectivo(...args);
    }
    obtenerDatosDocente(...args) {
        return this.docenteRepo.obtenerDatosDocente(...args);
    }
    obtenerDatosEstudiante(...args) {
        return this.estudianteRepo.obtenerDatosEstudiante(...args);
    }
    obtenerDatosAdmin() {
        return this.adminRepo.obtenerDatosAdmin();
    }
    obtenerDatosSecretaria(...args) {
        return this.secretariaRepo.obtenerDatosSecretaria(...args);
    }
    constructor(db, referenciaRepo, directivoRepo, docenteRepo, estudianteRepo, adminRepo, secretariaRepo){
        this.referenciaRepo = referenciaRepo ?? new _dashboardreferenciarepository.DashboardReferenciaRepository(db);
        this.directivoRepo = directivoRepo ?? new _dashboarddirectivorepository.DashboardDirectivoRepository(db);
        this.docenteRepo = docenteRepo ?? new _dashboarddocenterepository.DashboardDocenteRepository(db);
        this.estudianteRepo = estudianteRepo ?? new _dashboardestudianterepository.DashboardEstudianteRepository(db);
        this.adminRepo = adminRepo ?? new _dashboardadminrepository.DashboardAdminRepository(db, this.referenciaRepo);
        this.secretariaRepo = secretariaRepo ?? new _dashboardsecretariarepository.DashboardSecretariaRepository(db);
    }
};
DashboardRepository = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(0, (0, _common.Inject)(_database.DRIZZLE)),
    _ts_param(1, (0, _common.Optional)()),
    _ts_param(2, (0, _common.Optional)()),
    _ts_param(3, (0, _common.Optional)()),
    _ts_param(4, (0, _common.Optional)()),
    _ts_param(5, (0, _common.Optional)()),
    _ts_param(6, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _database.Database === "undefined" ? Object : _database.Database,
        typeof _dashboardreferenciarepository.DashboardReferenciaRepository === "undefined" ? Object : _dashboardreferenciarepository.DashboardReferenciaRepository,
        typeof _dashboarddirectivorepository.DashboardDirectivoRepository === "undefined" ? Object : _dashboarddirectivorepository.DashboardDirectivoRepository,
        typeof _dashboarddocenterepository.DashboardDocenteRepository === "undefined" ? Object : _dashboarddocenterepository.DashboardDocenteRepository,
        typeof _dashboardestudianterepository.DashboardEstudianteRepository === "undefined" ? Object : _dashboardestudianterepository.DashboardEstudianteRepository,
        typeof _dashboardadminrepository.DashboardAdminRepository === "undefined" ? Object : _dashboardadminrepository.DashboardAdminRepository,
        typeof _dashboardsecretariarepository.DashboardSecretariaRepository === "undefined" ? Object : _dashboardsecretariarepository.DashboardSecretariaRepository
    ])
], DashboardRepository);

//# sourceMappingURL=dashboard.repository.js.map