"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "ClavesMarcadoService", {
    enumerable: true,
    get: function() {
        return ClavesMarcadoService;
    }
});
const _common = require("@nestjs/common");
const _auditservice = require("../../common/services/audit.service");
const _marcacionreglasutil = require("../marcaciones/utils/marcacion-reglas.util");
const _variablessistemaservice = require("../variables-sistema/variables-sistema.service");
const _constants = require("./constants");
const _repositories = require("./repositories");
const _clavemarcadoutil = require("./utils/clave-marcado.util");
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
let ClavesMarcadoService = class ClavesMarcadoService {
    /** Genera la clave de quienes no la tienen. La verificación se muestra solo en esta respuesta. */ async generarFaltantes(actorId, ip) {
        const [pendientes, sinCarne, usados, longitudes] = await Promise.all([
            this.repository.personalSinClave(),
            this.repository.contarPersonalSinCarne(),
            this.repository.codigosUsados(),
            this.longitudes()
        ]);
        if (pendientes.length === 0) return {
            generadas: [],
            sinCarne
        };
        const codigos = (0, _clavemarcadoutil.generarCodigos)(longitudes.codigo, pendientes.length, usados);
        if (!codigos) throw new _common.BadRequestException(_constants.CREDENCIAL_MESSAGES.SIN_CODIGOS_LIBRES);
        const generadas = pendientes.map((persona, i)=>({
                ...persona,
                codigo: codigos[i],
                verificacion: (0, _clavemarcadoutil.generarVerificacion)(longitudes.verificacion)
            }));
        await this.sinRepetir(()=>this.repository.insertar(generadas.map((g)=>({
                    personaId: g.personaId,
                    codigo: g.codigo,
                    verificacionHash: (0, _clavemarcadoutil.hashVerificacion)(g.personaId, g.verificacion),
                    longitudVerificacion: g.verificacion.length,
                    asignadaPorId: actorId
                }))));
        await this.auditService.log({
            usuarioId: actorId,
            accion: "crear",
            tabla: "claves_marcado",
            valorNuevo: {
                generadas: generadas.length,
                personas: generadas.map((g)=>g.personaId)
            },
            direccionIp: ip
        });
        return {
            generadas,
            sinCarne
        };
    }
    /** Cambia o restablece la clave de una persona; lo que no se indique, lo decide el sistema. */ async asignar(personaId, dto, actorId, ip) {
        if (!await this.repository.esPersonal(personaId)) {
            throw new _common.BadRequestException(_constants.CREDENCIAL_MESSAGES.CLAVE_SOLO_PERSONAL);
        }
        const credencial = await this.credencialesRepository.findActivaByPersonaId(personaId);
        if (!credencial) throw new _common.NotFoundException(_constants.CREDENCIAL_MESSAGES.CREDENCIAL_NOT_FOUND);
        const longitudes = await this.longitudes();
        if (dto.codigo && dto.codigo.length !== longitudes.codigo) {
            throw new _common.BadRequestException(`El código debe tener ${longitudes.codigo} cifras, como indica la configuración.`);
        }
        const verificacion = (0, _clavemarcadoutil.normalizarVerificacion)(dto.verificacion ?? (0, _clavemarcadoutil.generarVerificacion)(longitudes.verificacion));
        if (verificacion.length !== longitudes.verificacion) {
            throw new _common.BadRequestException(`La verificación debe tener ${longitudes.verificacion} ${longitudes.verificacion === 1 ? "carácter" : "caracteres"}, como indica la configuración.`);
        }
        const actual = await this.repository.codigoDePersona(personaId);
        const codigo = dto.codigo ?? actual ?? await this.codigoLibre(longitudes.codigo);
        const usados = await this.repository.codigosUsados();
        if (codigo !== actual && usados.has(codigo)) {
            throw new _common.ConflictException(_constants.CREDENCIAL_MESSAGES.CODIGO_EN_USO);
        }
        await this.sinRepetir(()=>this.repository.guardar({
                personaId,
                codigo,
                verificacionHash: (0, _clavemarcadoutil.hashVerificacion)(personaId, verificacion),
                longitudVerificacion: verificacion.length,
                asignadaPorId: actorId
            }));
        // Una clave nueva no debe nacer bloqueada por los intentos hechos con la anterior.
        await this.credencialesRepository.desbloquear(credencial.id);
        await this.auditService.log({
            usuarioId: actorId,
            accion: "actualizar",
            tabla: "claves_marcado",
            registroId: personaId,
            valorAnterior: actual ? {
                codigo: actual
            } : undefined,
            valorNuevo: {
                codigo,
                verificacion: "cambiada"
            },
            direccionIp: ip
        });
        return {
            codigo,
            verificacion
        };
    }
    async codigoLibre(longitud) {
        const codigos = (0, _clavemarcadoutil.generarCodigos)(longitud, 1, await this.repository.codigosUsados());
        if (!codigos) throw new _common.BadRequestException(_constants.CREDENCIAL_MESSAGES.SIN_CODIGOS_LIBRES);
        return codigos[0];
    }
    async longitudes() {
        const leer = async ({ codigo, porDefecto, minimo, maximo })=>{
            const valor = Number(await this.variablesService.getValor(codigo, String(porDefecto)));
            return Number.isInteger(valor) && valor >= minimo && valor <= maximo ? valor : porDefecto;
        };
        const [codigo, verificacion] = await Promise.all([
            leer(_clavemarcadoutil.VARIABLES_CLAVE_MARCADO.LONGITUD_CODIGO),
            leer(_clavemarcadoutil.VARIABLES_CLAVE_MARCADO.LONGITUD_VERIFICACION)
        ]);
        return {
            codigo,
            verificacion
        };
    }
    /** Dos asignaciones a la vez pueden elegir el mismo código; la base lo impide. */ async sinRepetir(guardar) {
        try {
            await guardar();
        } catch (error) {
            if ((0, _marcacionreglasutil.esViolacionUnica)(error)) {
                throw new _common.ConflictException(_constants.CREDENCIAL_MESSAGES.CODIGO_EN_USO);
            }
            throw error;
        }
    }
    constructor(repository, credencialesRepository, variablesService, auditService){
        this.repository = repository;
        this.credencialesRepository = credencialesRepository;
        this.variablesService = variablesService;
        this.auditService = auditService;
    }
};
ClavesMarcadoService = _ts_decorate([
    (0, _common.Injectable)(),
    _ts_metadata("design:type", Function),
    _ts_metadata("design:paramtypes", [
        typeof _repositories.ClavesMarcadoRepository === "undefined" ? Object : _repositories.ClavesMarcadoRepository,
        typeof _repositories.CredencialesRepository === "undefined" ? Object : _repositories.CredencialesRepository,
        typeof _variablessistemaservice.VariablesSistemaService === "undefined" ? Object : _variablessistemaservice.VariablesSistemaService,
        typeof _auditservice.AuditService === "undefined" ? Object : _auditservice.AuditService
    ])
], ClavesMarcadoService);

//# sourceMappingURL=claves-marcado.service.js.map