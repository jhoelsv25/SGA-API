"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "SesionesContextoHelper", {
    enumerable: true,
    get: function() {
        return SesionesContextoHelper;
    }
});
const _common = require("@nestjs/common");
const _constants = require("../../../core/ia/constants");
const _fichadocenteutil = require("../../../common/utils/ficha-docente.util");
const _aniosservice = require("../../anio-escolar/anios.service");
const _consolidadodocenteservice = require("../../consolidado-docente/services/consolidado-docente.service");
const _variablessistemaservice = require("../../variables-sistema/variables-sistema.service");
const _constants1 = require("../constants");
const _repositories = require("../repositories");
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
let SesionesContextoHelper = class SesionesContextoHelper {
    async requireSesion(sesionId) {
        const sesion = await this.repository.findById(sesionId);
        if (!sesion) {
            throw new _common.NotFoundException(_constants1.MENSAJES_SESION.SESION_NO_ENCONTRADA);
        }
        return sesion;
    }
    async sesionDelDocente(sesionId, docenteId) {
        const sesion = await this.requireSesion(sesionId);
        if (sesion.docenteId !== docenteId) {
            throw new _common.ForbiddenException(_constants1.MENSAJES_SESION.SESION_AJENA);
        }
        await this.exigirBimestreAbierto(sesion.fecha, sesion.docenteId);
        return sesion;
    }
    async exigirBimestreAbierto(fecha, docenteId) {
        if (await this.aniosService.sesionesBloqueadasEn(fecha)) {
            throw new _common.ForbiddenException(_constants1.MENSAJES_SESION.BIMESTRE_CERRADO);
        }
        if (docenteId && this.consolidadoService) {
            await this.consolidadoService.validarModificacionPermitida(docenteId, fecha);
        }
    }
    async docenteDelUsuario(usuario) {
        const docente = await this.repository.docenteDePersona(usuario.personaId);
        if (!docente) {
            throw (0, _fichadocenteutil.sinFichaDocente)();
        }
        return docente.id;
    }
    /**
   * RF-011 V4: la firma es solo en el Kiosko de Sesiones. La firma web queda apagada salvo que
   * `sesion.permitir_firma_web` se active expresamente.
   */ async firmaWebHabilitada() {
        if (!this.variablesService) return true;
        return this.variablesService.isActiva(_constants1.VARIABLES_SESION.PERMITIR_FIRMA_WEB, false);
    }
    /** Interruptor `sesion.ia_habilitada`: apaga la IA de sesiones sin tocar la configuración del servidor. */ async iaActiva() {
        if (!this.variablesService) return true;
        return this.variablesService.isActiva(_constants.VARIABLE_IA_SESIONES, true);
    }
    async rolesContingencia() {
        return this.rolesDeVariable(_constants1.VARIABLE_ROLES_CONTINGENCIA);
    }
    /** Roles que comentan el seguimiento de una sesión (`sesion.roles_comentar_seguimiento`). */ async rolesComentarSeguimiento() {
        return this.rolesDeVariable(_constants1.VARIABLE_ROLES_COMENTAR_SEGUIMIENTO);
    }
    /** Roles que corrigen el tema de una sesión terminada (`sesion.roles_edicion_tema_cerrado`). */ async rolesEdicionTema() {
        return this.rolesDeVariable(_constants1.VARIABLE_ROLES_EDICION_TEMA);
    }
    async rolesDeVariable(codigo) {
        const valores = await this.repository.valoresVariables([
            codigo
        ]);
        return (valores.get(codigo) ?? "").split(",").map((rol)=>rol.trim()).filter(Boolean);
    }
    /** Lee de las variables de sistema; ningún valor de negocio va escrito en el código. */ async configuracion() {
        const codigos = Object.values(_constants1.VARIABLES_SESION);
        const valores = await this.repository.valoresVariables(codigos);
        const entero = (codigo)=>{
            const valor = Number.parseInt(valores.get(codigo) ?? "", 10);
            if (Number.isNaN(valor) || valor < 0) {
                throw new _common.InternalServerErrorException(_constants1.MENSAJES_SESION.VARIABLE_FALTANTE(codigo));
            }
            return valor;
        };
        const booleano = valores.get(_constants1.VARIABLES_SESION.SALIDA_AUTOMATICA);
        if (booleano === undefined) {
            throw new _common.InternalServerErrorException(_constants1.MENSAJES_SESION.VARIABLE_FALTANTE(_constants1.VARIABLES_SESION.SALIDA_AUTOMATICA));
        }
        return {
            minutosAntes: entero(_constants1.VARIABLES_SESION.MINUTOS_ANTES_FIRMA_INGRESO),
            toleranciaIngreso: entero(_constants1.VARIABLES_SESION.TOLERANCIA_INGRESO),
            toleranciaSalida: entero(_constants1.VARIABLES_SESION.TOLERANCIA_SALIDA),
            salidaAutomatica: booleano.trim().toLowerCase() === "true"
        };
    }
    constructor(repository, aniosService, consolidadoService, variablesService){
        this.repository = repository;
        this.aniosService = aniosService;
        this.consolidadoService = consolidadoService;
        this.variablesService = variablesService;
    }
};
SesionesContextoHelper = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_param(2, (0, _common.Optional)()),
    _ts_param(3, (0, _common.Optional)()),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.SesionesClaseRepository === "undefined" ? Object : _repositories.SesionesClaseRepository,
        typeof _aniosservice.AniosAcademicosService === "undefined" ? Object : _aniosservice.AniosAcademicosService,
        typeof _consolidadodocenteservice.ConsolidadoDocenteService === "undefined" ? Object : _consolidadodocenteservice.ConsolidadoDocenteService,
        typeof _variablessistemaservice.VariablesSistemaService === "undefined" ? Object : _variablessistemaservice.VariablesSistemaService
    ])
], SesionesContextoHelper);

//# sourceMappingURL=sesiones-contexto.helper.js.map