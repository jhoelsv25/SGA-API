"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "DashboardService", {
    enumerable: true,
    get: function() {
        return DashboardService;
    }
});
const _common = require("@nestjs/common");
const _dashboardrepository = require("./repositories/dashboard.repository");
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
/** RF-021: los roles del sistema tienen su panel; un rol adicional no ve datos del colegio. */ const CATEGORIA_POR_ROL = new Map([
    [
        "Administrador",
        "admin"
    ],
    [
        "Soporte TI",
        "admin"
    ],
    [
        "Secretaria",
        "secretaria"
    ],
    [
        "Director",
        "directivo"
    ],
    [
        "Subdirector",
        "directivo"
    ],
    [
        "Docente",
        "docente"
    ],
    [
        "Estudiante",
        "estudiante"
    ],
    [
        "Apoderado",
        "apoderado"
    ]
]);
let DashboardService = class DashboardService {
    categorizarRol(rolNombre) {
        return CATEGORIA_POR_ROL.get(rolNombre) ?? "adicional";
    }
    async getDashboardData(user, filtros) {
        const rolCategoria = this.categorizarRol(user.role);
        const referencia = await this.dashboardRepository.obtenerPeriodoReferencia(filtros.anioAcademicoId, filtros.periodoId);
        if (!referencia) {
            return {
                rolCategoria,
                rolNombre: user.role,
                periodoActual: {
                    anioId: "",
                    anio: new Date().getFullYear(),
                    periodoId: null,
                    periodoNombre: null
                }
            };
        }
        const periodoActual = {
            anioId: referencia.anioId,
            anio: referencia.anio,
            periodoId: referencia.periodoId,
            periodoNombre: referencia.periodoNombre
        };
        if (rolCategoria === "adicional") {
            return {
                rolCategoria,
                rolNombre: user.role,
                periodoActual
            };
        }
        if (rolCategoria === "admin") {
            const dataAdmin = await this.dashboardRepository.obtenerDatosAdmin();
            return {
                rolCategoria,
                rolNombre: user.role,
                periodoActual,
                admin: dataAdmin
            };
        }
        if (rolCategoria === "secretaria") {
            const dataSecretaria = await this.dashboardRepository.obtenerDatosSecretaria(referencia, filtros);
            return {
                rolCategoria,
                rolNombre: user.role,
                periodoActual,
                secretaria: dataSecretaria
            };
        }
        if (rolCategoria === "directivo") {
            const dataDirectivo = await this.dashboardRepository.obtenerDatosDirectivo(referencia, filtros);
            return {
                rolCategoria,
                rolNombre: user.role,
                periodoActual,
                directivo: dataDirectivo
            };
        }
        if (rolCategoria === "docente") {
            const dataDocente = await this.dashboardRepository.obtenerDatosDocente(user.personaId, referencia, filtros);
            return {
                rolCategoria,
                rolNombre: user.role,
                periodoActual,
                docente: dataDocente
            };
        }
        // Estudiante o apoderado
        const dataEstudiante = await this.dashboardRepository.obtenerDatosEstudiante(user.personaId, rolCategoria === "apoderado", referencia, filtros);
        return {
            rolCategoria,
            rolNombre: user.role,
            periodoActual,
            estudiante: dataEstudiante
        };
    }
    constructor(dashboardRepository){
        this.dashboardRepository = dashboardRepository;
        this.logger = new _common.Logger(DashboardService.name);
    }
};
DashboardService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _dashboardrepository.DashboardRepository === "undefined" ? Object : _dashboardrepository.DashboardRepository
    ])
], DashboardService);

//# sourceMappingURL=dashboard.service.js.map